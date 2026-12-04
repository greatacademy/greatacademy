// C1 words of shapes and space: the parts and kinds of shapes, how they turn and face, and the words for where
// things lie in space (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const shapes = vocabularyTopic({
  id: "c1-words-shapes-and-space-1",
  title: t("Shapes and Space, 1", "形状与空间（一）"),
  summary: t(
    "Shapes and their parts: triangle, pentagon, oval and cube; diameter and radius; gradient, contour, rotation and orientation.",
    "形状及其部分：三角形、五边形、椭圆形和立方体；直径和半径；坡度、轮廓、旋转和朝向。",
  ),
  intro: t(
    "Shapes have names. A **triangle** has three sides and a **pentagon** five; an **oval** is shaped like an egg, and a **cube** is a solid with six square faces. The **diameter** of a circle goes right across it, and the **radius** is half of that. A **gradient** is how steep a slope is, a **contour** is an outline, a **rotation** is a turn, and the **orientation** of something is the way it faces.",
    "形状各有名称。**triangle**（三角形）有三条边，**pentagon**（五边形）有五条；**oval**（椭圆形）像鸡蛋，**cube**（立方体）是有六个正方形面的立体。圆的 **diameter**（直径）横穿整个圆，**radius**（半径）是它的一半。**gradient** 是坡的陡度，**contour** 是轮廓，**rotation** 是旋转，**orientation** 是物体的朝向。",
  ),
  prerequisites: ["c1-words-mathematics-2"],
  words: [
    word(
      "triangle triangles",
      "a flat shape with three straight sides and three angles",
      "三角形",
      "A {triangle} has three sides and three corners.|pentagon cube | Cut the sandwich into two {triangles}.|pentagons contours | The angles of a {triangle} always add up to 180 degrees.|pentagon cube",
      "pentagon cube",
    ),
    word(
      "pentagon pentagons",
      "a flat shape with five straight sides",
      "五边形",
      "A {pentagon} has five sides.|triangle cube | Some panels of a football are {pentagons}, and the others have six sides.|radii triangles | Draw a {pentagon} by joining five dots with straight lines.|triangle oval",
      "triangle cube",
    ),
    word(
      "oval ovals",
      "a shape like an egg or a stretched circle",
      "椭圆形；椭圆形的",
      "An egg is roughly an {oval}, not a perfect circle.|cube pentagon | The running track is a long {oval} with curved ends.|cube radius | Sketch an {oval} for the face, then add the eyes.|cube gradient",
      "cube pentagon",
    ),
    word(
      "cube cubes",
      "a solid shape with six equal square sides; a small block of something",
      "立方体；块",
      "A box with six equal square sides is a {cube}.|pentagon oval | Add two ice {cubes} to the lemonade.|radii pentagons | Cut the cheese into small {cubes}.|radii contours",
      "pentagon oval",
    ),
    word(
      "diameter diameters",
      "a straight line from one side of a circle to the other through its center; its length",
      "直径",
      "The {diameter} of the wheel is 60 cm, so its radius is 30 cm.|contour gradient | Measure the {diameter} of the coin straight across its middle.|gradient rotation | The tree trunk was two meters in {diameter}.|contour rotation",
      "radius contour",
    ),
    word(
      "radius radii",
      "the distance from the center of a circle to its edge; an area within that distance of a place",
      "半径；范围",
      "The {radius} of a circle is half its diameter.|gradient contour | There are three schools within a five-kilometer {radius} of our home.|rotation gradient | Draw a circle with a {radius} of 4 cm.|contour rotation",
      "diameter gradient",
    ),
    word(
      "gradient gradients",
      "how steep a slope is; a slow change from one color or amount to another",
      "坡度；梯度；渐变",
      "The road has a steep {gradient}, so cyclists push their bikes.|diameter oval | The sky showed a {gradient} from blue to orange.|rotation diameter | Find the {gradient} of the straight line on the graph.|diameter radius",
      "diameter oval",
    ),
    word(
      "contour contours",
      "the outline of a shape; a line on a map joining places of the same height",
      "轮廓；等高线",
      "The {contours} on the map show how high the hills are.|diameters rotations | She traced the {contour} of the coastline with her finger.|radius gradient | The seat follows the {contours} of your back.|radii rotations",
      "radius gradient",
    ),
    word(
      "rotation rotations",
      "turning around a center; taking turns in a fixed order",
      "旋转；轮换",
      "The Earth's {rotation} gives us day and night.|diameter contour | The players take turns in {rotation}.|orientation gradient | One full {rotation} of the wheel is 360 degrees.|gradient contour",
      "orientation gradient",
    ),
    word(
      "orientation orientations",
      "the direction something faces; a short course that helps newcomers find their way",
      "方向；朝向；入门介绍",
      "Check the {orientation} of the photo: is it upright or sideways?|diameter gradient | New students go to an {orientation} day before school begins.|rotation contour | The house has a south {orientation}, so it gets lots of sun.|radius diameter",
      "rotation gradient",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *triangle* has three sides, a *pentagon* five; an *oval* is egg-shaped and a *cube* is a solid with square sides. The *diameter* goes right across a circle and the *radius* goes halfway.",
        "*triangle* 有三条边，*pentagon* 有五条；*oval* 像鸡蛋，*cube* 是有正方形面的立体。*diameter* 横穿整个圆，*radius* 只到圆心。",
      ),
      meaning: t(
        "A *gradient* is steepness, a *contour* is an outline, a *rotation* is a turn, and *orientation* is the way something faces.",
        "*gradient* 是陡度，*contour* 是轮廓，*rotation* 是旋转，*orientation* 是朝向。",
      ),
      spell: t(
        "The plural of *radius* is *radii*; *diameter* ends in *-meter*; *gradient* ends in *-ient*.",
        "*radius* 的复数是 *radii*；*diameter* 以 *-meter* 结尾；*gradient* 以 *-ient* 结尾。",
      ),
    },
    notes: `
      triangle|three sides;a sandwich cut in two;angles adding to 180|a triangle has three sides; a square has four|triangle 是三角形；square 是正方形|pentagon/pentagons=a pentagon has five sides, not three=pentagon 是五边形;cube=a cube is a solid with six square faces, not a flat three-sided shape=cube 是立方体;contours=contours are outlines, not pieces of a sandwich=contour 是轮廓|cut into triangles · a right triangle|*triangle* is *tri-* for three plus *angle*|*triangle* 是 *tri-*（三）加 *angle*
      pentagon|five sides;panels of a football;five dots|a pentagon has five sides; a hexagon has six|pentagon 是五边形；hexagon 是六边形|triangle/triangles=a triangle has only three sides=triangle 是三角形;cube=a cube is a solid block, not a flat shape with five sides=cube 是立方体;radii=radii are distances from a center, not panels=radius 是半径;oval=an oval has no straight sides=oval 是椭圆形|a regular pentagon · five-sided pentagon|*pentagon* is *penta-* for five|*pentagon* 的 *penta-* 表示五
      oval|an egg;a running track;a face in a sketch|an oval is stretched and rounded; a circle is perfectly round|oval 是椭圆形；circle 是圆形|cube=a cube is a solid with square sides, not a rounded shape=cube 是立方体;pentagon=a pentagon has five straight sides, not curves=pentagon 是五边形;radius=a radius is a distance, not the shape of a track=radius 是半径;gradient=a gradient is a slope, and you can't sketch a face as one=gradient 是坡度|an oval face · a long oval|*oval* comes from Latin *ovum*, an egg|*oval* 来自拉丁语 *ovum*（蛋）
      cube|six square sides;ice in lemonade;cheese in small blocks|a cube is a solid with square faces; a square is flat|cube 是立方体；square 是正方形|pentagon/pentagons=a pentagon is a flat five-sided shape, not a solid block=pentagon 是五边形;oval=an oval is a flat rounded shape, with no square sides=oval 是椭圆形;radii=radii are distances from a center, not pieces of ice or cheese=radius 是半径;contours=contours are outlines, not pieces you cut=contour 是轮廓|ice cubes · cut into cubes|*cube* ends in a silent *e*: KYOOB|*cube* 末尾的 *e* 不发音
      diameter|a wheel of 60 cm;across a coin;a tree trunk|a diameter goes right across a circle; a radius goes from the center to the edge|diameter 是直径；radius 是半径|contour=a contour is the outline of a shape, not a line straight across it=contour 是轮廓;gradient=a gradient is how steep a slope is, not a width=gradient 是坡度;rotation=a rotation is a turn, not a distance across=rotation 是旋转|in diameter · the diameter of|*diameter* ends in *-meter*: dy · AM · ih · ter|*diameter* 以 *-meter* 结尾
      radius|half a diameter;schools near home;a circle of 4 cm|a radius goes from the center to the edge; a diameter goes right across|radius 是半径；diameter 是直径|gradient=a gradient is how steep something is, not a distance from a center=gradient 是坡度;contour=a contour is an outline, not a distance from the center=contour 是轮廓;rotation=a rotation is a turn, and *within a rotation of our home* isn't English=rotation 是旋转|within a radius of · a radius of 4 cm|plural *radii*: RAY · dee · eye|复数 *radii*
      gradient|a steep road;blue to orange;a line on a graph|a gradient is steepness or a slow change; a height is how tall something is|gradient 是坡度、渐变；height 是高度|diameter=a diameter is a width across a circle, not how steep or how colors change=diameter 是直径;oval=an oval is a shape, not steepness=oval 是椭圆形;rotation=a rotation is a turn, not a change of color=rotation 是旋转;radius=a radius belongs to a circle, not to a straight line on a graph=radius 是半径|a steep gradient · the gradient of a line|*gradient* ends in *-ient*: GRAY · dee · unt|*gradient* 以 *-ient* 结尾
      contour|lines on a map;a coastline;a seat and your back|a contour is an outline or a line of equal height; a border is an edge between areas|contour 是轮廓、等高线；border 是边界|diameters=diameters are widths of circles, not lines of height on a map=diameter 是直径;rotations=rotations are turns, not outlines=rotation 是旋转;radius/radii=a radius is a distance from a center, not an outline=radius 是半径;gradient=a gradient is a slope, and you trace an outline, not a steepness=gradient 是坡度|contour lines · the contours of|*contour* ends in *-our*: KON · toor|*contour* 以 *-our* 结尾
      rotation|day and night;players taking turns;360 degrees|rotation is turning around a center; revolution is going around something else|rotation 是自转、旋转；revolution 是公转|diameter=the Earth's diameter is its width, and width doesn't make day and night=diameter 是直径;contour=a contour is an outline, not a turn=contour 是轮廓;orientation=orientation is the way something faces, not taking turns=orientation 是朝向;gradient=a gradient is a slope, not a full turn=gradient 是坡度|in rotation · a full rotation|*rotation* comes from *rotate*|*rotation* 来自 *rotate*
      orientation|a photo upright or sideways;a day for new students;a house facing south|orientation is the way something faces; location is where it is|orientation 是朝向；location 是位置|diameter=a diameter is a width across, not the way something faces=diameter 是直径;gradient=a gradient is a slope, not upright or sideways=gradient 是坡度;rotation=rotation is turning, and a day for new students isn't a turn=rotation 是旋转;contour=a contour is an outline, not a welcome day=contour 是轮廓;radius=a radius is a distance, not the direction a house faces=radius 是半径|an orientation day · a south orientation|*orientation* comes from *orient*, the east|*orientation* 来自 *orient*（东方）
    `,
  },
});

const space = vocabularyTopic({
  id: "c1-words-shapes-and-space-2",
  title: t("Shapes and Space, 2", "形状与空间（二）"),
  summary: t(
    "Where things lie: rectangular, horizontal, vertical, lateral, upward, outer, interior and exterior; dimensional and spatial.",
    "物体的位置：长方形的、水平的、垂直的、侧面的、向上的、外层的、内部的和外部的；维的和空间的。",
  ),
  intro: t(
    "Words tell where things lie and which way they go. A **rectangular** table has four square corners. A **horizontal** line runs from side to side, a **vertical** one goes straight up, a **lateral** movement goes sideways, and an **upward** one rises. The **outer** layer is on the outside; the **interior** is inside and the **exterior** outside. A cube is three-**dimensional**, and **spatial** skills help you judge space.",
    "有些词说明物体的位置和方向。**rectangular**（长方形的）桌子有四个直角。**horizontal**（水平的）线左右延伸，**vertical**（垂直的）线笔直向上，**lateral**（侧向的）移动向旁边，**upward**（向上的）移动上升。**outer**（外层的）在外面；**interior** 是内部，**exterior** 是外部。立方体是三 **dimensional**（维）的，**spatial**（空间的）能力帮你判断空间。",
  ),
  prerequisites: ["c1-words-shapes-and-space-1"],
  words: [
    word(
      "rectangular",
      "shaped like a rectangle, with four straight sides and four square corners",
      "长方形的；矩形的",
      "The table is {rectangular}: long, with four square corners.|lateral spatial | Most phones have a {rectangular} screen.|dimensional upward | Fold the paper into a {rectangular} shape.|lateral upward",
      "lateral spatial",
    ),
    word(
      "horizontal",
      "flat and level, going from side to side",
      "水平的；横的",
      "Draw a {horizontal} line across the page, from left to right.|vertical upward | Keep the shelf {horizontal} so the books don't slide.|vertical lateral | The flag has three {horizontal} stripes, one above another.|vertical spatial",
      "vertical upward",
    ),
    word(
      "vertical",
      "going straight up and down",
      "垂直的；竖的",
      "The cliff is almost {vertical}: it goes straight up.|horizontal exterior | Write the numbers in a {vertical} column.|horizontal lateral | The climber faced a {vertical} wall of ice.|horizontal dimensional",
      "horizontal exterior",
    ),
    word(
      "lateral",
      "at, toward or from the side; sideways",
      "侧面的；横向的",
      "Crabs have a {lateral} walk: they move sideways along the sand.|upward vertical | She is good at {lateral} thinking and finds unexpected answers.|horizontal dimensional | A fish senses movement with a {lateral} line along each side of its body.|upward interior",
      "horizontal interior",
    ),
    word(
      "upward upwards",
      "moving or pointing toward a higher place, level or amount",
      "向上的；向上",
      "The balloon floated {upward} into the sky.|lateral interior | Prices show an {upward} trend this year.|exterior outer | Point your thumb {upward} if you agree.|interior spatial",
      "lateral interior",
    ),
    word(
      "outer",
      "on the outside; further from the middle",
      "外部的；外层的",
      "Peel off the {outer} leaves of the cabbage.|interior lateral | The {outer} planets are very far from the sun.|upward vertical | Our school is in the {outer} part of the city.|spatial upward",
      "interior lateral",
      "exterior",
    ),
    word(
      "interior interiors",
      "the inside of something; inner",
      "内部；内部的",
      "The car's {interior} is clean, but the outside is muddy.|exterior outer | An {interior} designer chooses the walls, floors and furniture inside a home.|exterior upward | The {interior} of the cave was cold and dark.|upward lateral",
      "exterior outer",
    ),
    word(
      "exterior exteriors",
      "the outside of something; how a person seems on the outside",
      "外部；外表；外部的",
      "The {exterior} walls of the house are painted white.|interior upward | The castle's {exterior} looks old, but inside it is modern.|interior lateral | Behind his calm {exterior}, he was very nervous.|interior spatial",
      "interior upward",
      "outer",
    ),
    word(
      "dimensional",
      "having a stated number of dimensions, such as length, width and height",
      "维的；…维的",
      "A cube is a three-{dimensional} shape, but a square is flat.|spatial lateral | We watched a three-{dimensional} film with special glasses.|horizontal upward | A drawing on paper is two-{dimensional}: it has only length and width.|spatial vertical",
      "spatial lateral",
    ),
    word(
      "spatial",
      "relating to space and to the position, size and shape of things",
      "空间的",
      "Pilots need good {spatial} skills to judge distances.|lateral exterior | Puzzles that fit shapes together build {spatial} thinking.|horizontal outer | The museum's plan shows the {spatial} layout of every room.|upward dimensional",
      "lateral exterior",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Horizontal* is side to side and *vertical* is straight up; *lateral* is sideways and *upward* is rising. *Outer* and *exterior* are outside; *interior* is inside.",
        "*horizontal* 是左右方向，*vertical* 是竖直方向；*lateral* 是侧向，*upward* 是向上。*outer* 和 *exterior* 指外面；*interior* 指里面。",
      ),
      meaning: t(
        "*Rectangular* has four square corners; *three-dimensional* has length, width and height; *spatial* is about space and the positions of things.",
        "*rectangular* 有四个直角；*three-dimensional* 有长、宽、高；*spatial* 与空间和物体的位置有关。",
      ),
      spell: t(
        "*Spatial* is spelled with a *t*, though *space* has a *c*; *exterior* and *interior* end in *-ior*; *horizontal* comes from *horizon*.",
        "*spatial* 拼作 *t*，虽然 *space* 是 *c*；*exterior* 和 *interior* 以 *-ior* 结尾；*horizontal* 来自 *horizon*。",
      ),
    },
    notes: `
      rectangular|a table with square corners;a phone screen;folded paper|rectangular has four square corners, long sides and short sides; square has four equal sides|rectangular 是长方形的；square 是正方形的|lateral=lateral means at the side, not with square corners=lateral 是侧面的;spatial=spatial means about space, not the shape of a table=spatial 是空间的;dimensional=*a dimensional screen* isn't English=dimensional 是维的;upward=upward means toward the top, not a shape=upward 是向上的|a rectangular table · rectangular shape|*rectangular* ends in *-ular*: rek · TANG · gyuh · ler|*rectangular* 以 *-ular* 结尾
      horizontal|a line from left to right;a shelf;flag stripes|horizontal is flat, side to side; vertical is straight up and down|horizontal 是水平的；vertical 是垂直的|vertical=vertical means up and down, not left to right or flat=vertical 是垂直的;upward=upward means moving toward the top, not across=upward 是向上的;lateral=lateral means toward the side, and *keep the shelf lateral* isn't English=lateral 是侧面的;spatial=*spatial stripes* isn't English=spatial 是空间的|a horizontal line · horizontal stripes|*horizontal* comes from *horizon*: hor · ih · ZON · tul|*horizontal* 来自 *horizon*
      vertical|a cliff going straight up;a column of numbers;a wall of ice|vertical is straight up and down; horizontal is flat|vertical 是垂直的；horizontal 是水平的|horizontal=horizontal means flat, side to side, not straight up or down=horizontal 是水平的;exterior=exterior means outside, not straight up=exterior 是外部的;lateral=lateral means sideways, and a column goes down=lateral 是侧面的;dimensional=*a dimensional wall* isn't English=dimensional 是维的|a vertical line · almost vertical|*vertical* ends in *-ical*|*vertical* 以 *-ical* 结尾
      lateral|crabs moving sideways;unexpected answers;a fish's sides|lateral is at or toward the side; frontal is at the front|lateral 是侧面的；frontal 是正面的|upward=upward means toward the top, not along the side=upward 是向上的;vertical=vertical means up and down, but crabs walk sideways=vertical 是垂直的;horizontal=*horizontal thinking* isn't the phrase for unexpected answers=horizontal 是水平的;dimensional=dimensional is about length, width and height, not a way of thinking=dimensional 是维的;interior=interior means inside, not along the side=interior 是内部的|lateral thinking · a lateral line|*lateral* comes from Latin *latus*, side|*lateral* 来自拉丁语 *latus*（侧面）
      upward|a balloon in the sky;rising prices;a thumb pointing up|upward means toward the top; downward means toward the bottom|upward 是向上的；downward 是向下的|lateral=lateral means sideways, not into the sky=lateral 是侧面的;interior=interior means inside, not a direction of movement=interior 是内部的;exterior=exterior means outside, and *an exterior trend* isn't English=exterior 是外部的;outer=outer means further from the middle, not rising=outer 是外层的;spatial=spatial is about space, not a way to point=spatial 是空间的|an upward trend · point upward|*upwards* with *s* is also used, mostly as an adverb|带 *s* 的 *upwards* 也可作副词
      outer|cabbage leaves;planets far from the sun;the edge of a city|outer is further out; inner is closer to the middle|outer 是外层的；inner 是内层的|interior=interior means inside, but you peel off the leaves on the outside=interior 是内部的;lateral=*lateral leaves* isn't the phrase for the ones on the outside=lateral 是侧面的;upward=upward means toward the top, not far from the middle=upward 是向上的;vertical=vertical means straight up, not far from the sun=vertical 是垂直的;spatial=spatial means about space, not a part of a city=spatial 是空间的|outer space · the outer layer|*outer* comes from *out*|*outer* 来自 *out*
      interior|a clean car inside;a designer of homes;a dark cave|the interior is the inside; the exterior is the outside|interior 是内部；exterior 是外部|exterior=the exterior is the outside, but this is about the inside=exterior 是外部;outer=outer is only an adjective, so *the car's outer* isn't English=outer 是外层的;upward=upward means toward the top, not inside=upward 是向上的;lateral=*the lateral of the cave* isn't English=lateral 是侧面的|interior design · the interior of|*interior* ends in *-ior*: in · TEER · ee · er|*interior* 以 *-ior* 结尾
      exterior|white house walls;an old castle;a calm face|the exterior is the outside; the interior is the inside|exterior 是外部；interior 是内部|interior=interior means inside, but this is the outside=interior 是内部;upward=*upward walls* isn't the phrase for outside walls=upward 是向上的;lateral=lateral means at the side, not the whole outside of a castle=lateral 是侧面的;spatial=spatial means about space, not how someone seems=spatial 是空间的|a calm exterior · exterior walls|*exterior* ends in *-ior*: ek · STEER · ee · er|*exterior* 以 *-ior* 结尾
      dimensional|a cube and a square;a film with glasses;a drawing on paper|three-dimensional has depth; two-dimensional is flat|three-dimensional 是三维的；two-dimensional 是二维的|spatial=spatial is about space in general, but numbers of dimensions take *-dimensional*=spatial 是空间的;lateral=lateral means sideways, and it doesn't follow three=lateral 是侧面的;horizontal=horizontal means flat, side to side, not a kind of film=horizontal 是水平的;upward=upward means toward the top, not with depth=upward 是向上的;vertical=vertical means up and down, and a flat drawing has no depth=vertical 是垂直的|three-dimensional · two-dimensional|*dimensional* comes from *dimension*: dih · MEN · shuh · nul|*dimensional* 来自 *dimension*
      spatial|pilots judging distance;shape puzzles;the layout of rooms|spatial is about space; temporal is about time|spatial 是空间的；temporal 是时间的|lateral=*lateral skills* isn't the phrase for judging distances=lateral 是侧面的;exterior=exterior means outside, not a skill=exterior 是外部的;horizontal=horizontal means flat, not thinking about shapes=horizontal 是水平的;outer=outer means further from the middle, not a kind of thinking=outer 是外层的;upward=upward means toward the top, not about rooms in space=upward 是向上的;dimensional=*the dimensional layout* isn't English=dimensional 是维的|spatial skills · spatial thinking|*spatial* has a *t*, though *space* has a *c*: SPAY · shul|*spatial* 拼作 *t*，*space* 拼作 *c*
    `,
  },
});

/** topics are the word topics of shapes and space. */
export const topics: readonly TopicDef[] = [shapes, space].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [shapes, space].map((v) => v.batch);
