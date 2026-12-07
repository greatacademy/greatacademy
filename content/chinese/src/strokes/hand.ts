// The kit of writing characters by hand (docs/chinese-curriculum.md §5.2): the standard medians of each character, a
// task of tracing and writing a character in a word, its generator judged by the checker `strokes`, and the writing topic
// of a batch. The native grades (writing.ts), the levels (levels.ts) and HSK (hsk/written.ts) build their topics with it.

import {
  type Figure,
  formatStrokes,
  type Generator,
  type Problem,
  type Rng,
  type Stroke,
  slimmed,
  type Text,
  type TopicDef,
  t,
} from "@ga/content";
import { MEMORY_TOLERANCE, point } from "@ga/subject-chinese";

import type { CharacterWord } from "../characters/recognition.ts";
import { mediansData } from "./medians-data.ts";
import { type StrokeShape, shapeOf, shortWayOf } from "./shape.ts";

/** HAND_BATCH is the number of characters of a writing batch. */
export const HAND_BATCH = 10;

/** rawMedians are the strokes of each writing character as written in mediansData, read into points only when asked. */
const rawMedians: ReadonlyMap<string, string> = new Map(
  mediansData
    .trim()
    .split("\n")
    .map((line) => {
      const space = line.indexOf(" ");
      const [char, strokes] = [line.slice(0, space), line.slice(space + 1)];
      if (space < 1 || !strokes) throw new Error(`medians: ${line.slice(0, 20)}`);
      return [char, strokes] as const;
    }),
);

/** readStrokes reads the strokes of a line of mediansData into points. */
const readStrokes = (strokes: string): readonly Stroke[] =>
  strokes.split(";").map((s) =>
    s.split(" ").map((p): readonly [number, number] => {
      const [x, y] = p.split(",").map(Number);
      return [x!, y!];
    }),
  );

/**
 * medians are the standard medians of each writing character, native or of the levels, in the order of mediansData; each
 * is read when asked, since the points of 3,000 characters held at once take more memory than a Worker has to spare.
 */
export const medians: Pick<ReadonlyMap<string, readonly Stroke[]>, "get" | "has" | "keys"> = {
  get: (char) => {
    const strokes = rawMedians.get(char);
    return strokes === undefined ? undefined : readStrokes(strokes);
  },
  has: (char) => rawMedians.has(char),
  keys: () => rawMedians.keys(),
};

/** strokeCount is the number of strokes of a writing character, counted without reading its points. */
export function strokeCount(char: string): number | undefined {
  const strokes = rawMedians.get(char);
  if (strokes === undefined) return undefined;
  let n = 1;
  for (let i = strokes.indexOf(";"); i >= 0; i = strokes.indexOf(";", i + 1)) n++;
  return n;
}

/** reversed draws a character's strokes in the reverse order, or a character of one stroke the other way. */
const reversed = (strokes: readonly Stroke[]): readonly Stroke[] =>
  strokes.length === 1 ? [[...strokes[0]!].reverse()] : [...strokes].reverse();

/** HandTask is one task of a writing batch: a character, how it is asked when traced and when written, and its solution. */
export interface HandTask {
  readonly char: string;
  /** cue is how the task gives the character, for the explanations: “in 你好”, or by its reading and meaning. */
  readonly cue: Text;
  readonly trace: Text;
  readonly write: Text;
  readonly solution: Text;
}

/** BOX is the side of the square the medians are drawn in, y running down. */
const BOX = 1024;

/** whereIs names the part of the box a point is in: the top left, the middle, and so on. */
function whereIs([x, y]: readonly [number, number]): Text {
  const third = (v: number) => (v < BOX / 3 ? 0 : v < (2 * BOX) / 3 ? 1 : 2);
  const rows = [t("top", "上"), t("middle", "中"), t("bottom", "下")] as const;
  const cols = [t("left", "左"), t("middle", "中"), t("right", "右")] as const;
  const [r, c] = [rows[third(y)], cols[third(x)]];
  if (third(y) === 1 && third(x) === 1) return t("the middle", "正中");
  if (third(x) === 1) return t(`the ${r.en}`, `${r["zh-CN"]}部`);
  if (third(y) === 1) return t(`the ${c.en}`, `${c["zh-CN"]}边`);
  return t(`the ${r.en} ${c.en}`, `${c["zh-CN"]}${r["zh-CN"]}方`);
}

/** STRAIGHT says what each straight stroke is and how it goes, after where it starts. */
const STRAIGHT: Readonly<Record<Exclude<StrokeShape, "turning" | "unknown">, Text>> = {
  横: t("is a 横, written from left to right", "是横，从左向右写"),
  竖: t("is a 竖, written straight down", "是竖，从上往下写"),
  撇: t("is a 撇, falling down to the left", "是撇，向左下方写"),
  捺: t("is a 捺, falling down to the right", "是捺，向右下方写"),
  点: t("is a 点, a short stroke", "是点，是短短的一笔"),
  提: t("is a 提, rising up to the right", "是提，向右上方写"),
};

/** SHORT says how a short first stroke goes that the medians do not name, a 点 or a short 撇. */
const SHORT: Readonly<Record<"down" | "down-left", Text>> = {
  down: t("is a short stroke, written downwards", "是短短的一笔，向下写"),
  "down-left": t("is a short stroke, falling down to the left", "是短短的一笔，向左下方写"),
};

/** firstShape is what the medians tell of a character's first stroke. */
export function firstShape(char: string): StrokeShape {
  const first = medians.get(char)?.[0];
  if (!first) throw new Error(`medians: none for ${char}`);
  return shapeOf(first);
}

/**
 * firstStroke says where a character's first stroke starts and what it is: a straight stroke by name and the way it goes;
 * a stroke that turns only as turning, since the medians do not tell 横折 from 横撇 or 横钩; a short one, 点 or short 撇, by
 * the way it goes.
 */
export function firstStroke(char: string): Text {
  const where = whereIs(medians.get(char)![0]![0]!);
  const shape = firstShape(char);
  if (shape === "turning") {
    return t(
      `its first stroke starts at ${where.en} and turns partway, so follow it through the turn without lifting the pen`,
      `第一笔从${where["zh-CN"]}起笔，中途转折，写到转折处不要提笔`,
    );
  }
  if (shape === "unknown") {
    const way = SHORT[shortWayOf(medians.get(char)![0]!)];
    return t(`its first stroke starts at ${where.en} and ${way.en}`, `第一笔从${where["zh-CN"]}起笔，${way["zh-CN"]}`);
  }
  const way = STRAIGHT[shape];
  return t(`its first stroke starts at ${where.en} and ${way.en}`, `第一笔从${where["zh-CN"]}起笔，${way["zh-CN"]}`);
}

/** ORDER_COLUMNS is the most panels a row of a stroke-order figure holds. */
const ORDER_COLUMNS = 6;

/** pointsOf writes a stroke's points for a polyline, moved by (dx, dy). */
const pointsOf = (stroke: Stroke, dx: number, dy: number): string =>
  stroke.map(([x, y]) => `${Math.round(x + dx)},${Math.round(y + dy)}`).join(" ");

/**
 * strokeOrderFigure draws a character's full stroke order from its medians: a panel per stroke, in rows of at most
 * ORDER_COLUMNS kept even, each on a practice grid with the strokes before it faint, the new stroke in the accent with a
 * dot where the brush lands, and its number under it.
 */
export function strokeOrderFigure(char: string): Figure {
  const strokes = medians.get(char);
  if (!strokes) throw new Error(`medians: none for ${char}`);
  const n = strokes.length;
  const columns = Math.ceil(n / Math.ceil(n / ORDER_COLUMNS));
  const rows = Math.ceil(n / columns);
  const space = 160;
  const label = 200;
  const cell = BOX + space;
  const height = BOX + label;
  const panels = strokes.map((stroke, i) => {
    const x = (i % columns) * cell;
    const y = Math.floor(i / columns) * (height + space);
    const before = strokes
      .slice(0, i)
      .map((s) => `<polyline points="${pointsOf(s, x, y)}"/>`)
      .join("");
    const [sx, sy] = stroke[0]!;
    const half = BOX / 2;
    return [
      `<rect x="${x}" y="${y}" width="${BOX}" height="${BOX}" fill="none" stroke-width="8" opacity="0.5"/>`,
      `<g stroke-width="6" stroke-dasharray="24 24" opacity="0.3"><line x1="${x}" y1="${y + half}" x2="${x + BOX}" y2="${y + half}"/><line x1="${x + half}" y1="${y}" x2="${x + half}" y2="${y + BOX}"/></g>`,
      before && `<g fill="none" stroke-width="64" stroke-linecap="round" stroke-linejoin="round" opacity="0.3">${before}</g>`,
      `<polyline class="accent" points="${pointsOf(stroke, x, y)}" fill="none" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/>`,
      `<circle class="accent" cx="${Math.round(sx + x)}" cy="${Math.round(sy + y)}" r="56" fill="currentColor" stroke="none"/>`,
      `<text x="${x + half}" y="${y + BOX + 150}" font-size="140" text-anchor="middle">${i + 1}</text>`,
    ].join("");
  });
  const width = columns * cell - space;
  const tall = rows * (height + space) - space;
  return {
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${tall}" stroke="currentColor">${panels.join("")}</svg>`,
    alt: t(
      `The stroke order of ${char}: ${n} panels, each adding the next stroke in color, with a dot where it starts.`,
      `“${char}”的笔顺：共 ${n} 格，每格用彩色添上下一笔，圆点是起笔处。`,
    ),
  };
}

/**
 * handSteps is the solution of a writing task in steps: how the task gives the character, its strokes in order, drawn
 * stroke by stroke in its figure (strokeOrderFigure, placed by `{{figure 0}}`), and a check by the count and by reading
 * it back.
 */
export function handSteps(find: Text, char: string, back: Text): Text {
  const n = strokeCount(char);
  const first = firstStroke(char);
  return t(
    `${find.en}\n\n${char} has ${n} strokes, and ${first.en}. Write them in the standard order, each from where it starts to where it ends, without joining two strokes into one. Its strokes in order, each new one in color with a dot where it starts:\n\n{{figure 0}}\n\n**Check.** Count your strokes: ${n}, no more and no fewer. ${back.en}`,
    `${find["zh-CN"]}\n\n“${char}”共 ${n} 画，${first["zh-CN"]}。按笔顺写，每一笔从起笔写到收笔，不要把两笔连成一笔。完整笔顺如下，每格用彩色添上下一笔，圆点是起笔处：\n\n{{figure 0}}\n\n**检验。** 数一数写了几画：${n} 画，不多也不少。${back["zh-CN"]}`,
  );
}

/** gap shows a word with the character to write as its pinyin. */
export const gap = (w: CharacterWord, char: string): string => w.text.replaceAll(char, `（${w.reading}）`);

/**
 * wordTask writes a character in one of its words: traced in it, or written where the word shows its pinyin. The reading
 * shown is the character's in that word, word.reading, such as mò in 沉没, not its usual one.
 */
export function wordTask(char: string, word: CharacterWord): HandTask {
  const reading = word.reading;
  return {
    char,
    cue: t(`in ${word.text}`, `在“${word.text}”里`),
    trace: t(
      `Trace ${char} (${reading}) of **${word.text}**, stroke by stroke in the standard order.`,
      `照着描一描“**${word.text}**”中的“${char}”（${reading}），按笔顺一笔一笔写。`,
    ),
    write: t(
      `Write the character of the pinyin in brackets, stroke by stroke in the standard order: **${gap(word, char)}**`,
      `写出括号里拼音的字，按笔顺一笔一笔写：**${gap(word, char)}**`,
    ),
    solution: handSteps(
      t(
        `The word is **${word.text}**, and the character read ${reading} in it is ${char}.`,
        `这个词是“**${word.text}**”，其中读 ${reading} 的字是“${char}”。`,
      ),
      char,
      t(`Then read the word back: ${word.text}.`, `再把词读一遍：“${word.text}”。`),
    ),
  };
}

/** handGenerator writes each task of a batch in turn, tracing the character or not. */
export function handGenerator(tasks: readonly HandTask[], trace: boolean): Generator {
  return (rng: Rng): Problem => {
    const task = rng.cycle(tasks);
    const standard = medians.get(task.char)!;
    const n = standard.length;
    return {
      prompt: trace ? task.trace : task.write,
      answer: {
        checker: "strokes",
        // Written from memory, with no model under the pen, a stroke may stray further (MEMORY_TOLERANCE).
        expected: {
          medians: standard.map((s) => s.map(([x, y]) => [x, y])),
          ...(!trace && { tolerance: MEMORY_TOLERANCE }),
        },
        input: { kind: "strokes", strokes: n, ...(trace && { trace: task.char }) },
      },
      solution: task.solution,
      solutionFigures: [strokeOrderFigure(task.char)],
      canonical: formatStrokes(standard),
      wrong: [formatStrokes(reversed(standard))],
    };
  };
}

/**
 * buildHandTopic builds the writing topic of a batch of characters from its tasks, ordered so that consecutive seeds never
 * show the same character, and the list of its characters each explanation ends with, in English and in Chinese.
 */
/**
 * handExample is the task a writing topic takes as its example: a character whose first stroke is straight, so its way
 * can be told, and one another course does not take as its example, where the batch has one.
 */
export function handExample(tasks: readonly HandTask[], avoid: ReadonlySet<string> = new Set()): HandTask | undefined {
  const straight = tasks.filter((x) => firstShape(x.char) !== "turning" && firstShape(x.char) !== "unknown");
  const fresh = (list: readonly HandTask[]) => list.find((x) => !avoid.has(x.char));
  return fresh(straight) ?? fresh(tasks) ?? straight[0] ?? tasks[0];
}

function buildHandTopic(
  id: string,
  title: TopicDef["title"],
  chars: readonly string[],
  tasks: readonly HandTask[],
  list: Text,
  prerequisites: readonly string[],
  avoid: ReadonlySet<string> = new Set(),
): TopicDef {
  const joined = chars.join("、");
  const task = handExample(tasks, avoid);
  if (!task) throw new Error(`${id}: no tasks`);
  const c = task.char;
  const n = strokeCount(c);
  const first = firstStroke(c);
  return {
    id,
    title,
    summary: t(`Writing ${joined} by hand, stroke by stroke in the standard order.`, `按笔顺一笔一笔写“${joined}”。`),
    prerequisites: [...prerequisites],
    encompasses: [],
    strand: "characters",
    intro: t(
      `These ${chars.length} characters are ones you already read; now you write them. Take ${c}, ${task.cue.en}: it has ${n} strokes, and ${first.en}. You trace each character first, then write it from memory, always in the standard order, and count the strokes as you go.\n\n${list.en}`,
      `这 ${chars.length} 个字你已经认识了，现在来写。比如“${c}”，${task.cue["zh-CN"]}：它共 ${n} 画，${first["zh-CN"]}。每个字先描红，再凭记忆写，都按笔顺写，边写边数笔画。\n\n${list["zh-CN"]}`,
    ),
    knowledgePoints: [
      point(
        `${id}-tracing`,
        t("Tracing Them", "描红"),
        t(
          `Look at the whole character first: which parts it has and where each sits. Then write it as the standard order goes, top before bottom, left before right, outside before inside and closing last, each stroke from where it starts to where it ends, without joining strokes.\n\nTake ${c}: ${first.en}. Follow its ${n} strokes one by one over the model, counting: when you lift the pen after the last, the count is ${n}.\n\n> **Watch out.** A stroke written the wrong way or out of order, or two strokes joined into one, is marked wrong even when the character looks right: ${c} must come out as ${n} strokes in the standard order.`,
          `先看清整个字：由哪几部分组成，每部分在什么位置。再按笔顺规则写：先上后下，先左后右，先外后内再封口；每一笔从起笔写到收笔，笔画之间不要连起来。\n\n比如“${c}”：${first["zh-CN"]}。照着字一笔一笔描，边描边数，写完最后一笔，正好是 ${n} 画。\n\n> **注意。** 笔画方向写反、笔顺写错，或者把两笔连成一笔，就算字的样子对，也算写错：“${c}”要按笔顺写满 ${n} 画。`,
        ),
        handGenerator(tasks, true),
      ),
      // A character written wrong from memory is a matter of hand and stroke order, not of reading: a failed lesson waits
      // for a review of the writing it builds on (handLanes), or of stroke order in the first grade, not of the characters
      // it reads.
      {
        ...point(
          `${id}-writing`,
          t("Writing Them", "默写"),
          t(
            `Now write each character from memory: read what is given, the word or the reading and meaning, think of the character its pinyin stands for, picture it, then write it in order. Count the strokes as you go.\n\nTake ${c}, ${task.cue.en}: say what is given, picture ${c}, then write its ${n} strokes in order; when the count reaches ${n}, it is done.\n\n> **Watch out.** Another character of the same sound is not the one asked for: write the character of this word or meaning. A stroke left out or added changes the count, and ${c} has ${n}.`,
            `这次不描红，凭记忆写：读给出的词语或读音和意思，想一想拼音处是哪个字，先在心里想好字形，再按笔顺写，边写边数笔画。\n\n比如“${c}”，${task.cue["zh-CN"]}：先读给出的内容，在心里想好“${c}”的样子，再按笔顺写 ${n} 画，数到 ${n} 画就写完了。\n\n> **注意。** 读音相同的别的字不是要写的字：要写这个词、这个意思的字。少写或多写一笔，笔画数就不对了，“${c}”共 ${n} 画。`,
          ),
          handGenerator(tasks, false),
        ),
        keyPrerequisites: prerequisites.filter(handPrerequisite),
      },
    ],
  };
}

/** handPrerequisite tells whether a prerequisite of a writing topic is of the hand: writing, or strokes and their order. */
const handPrerequisite = (id: string): boolean => /^(writing-characters-|level-\d+-handwriting-|strokes-)/.test(id);

/**
 * handLanes gives each of a grade's count writing batches the batches of the grade before that it builds on: those
 * before are shared out among them in order, each to one, and a batch left without one takes the one at its place. A
 * grade's batches do not follow each other, so a failed lesson holds back no other of its grade, while every batch of
 * the grade before stays below the grade, its foundation.
 */
export function handLanes(before: readonly string[], count: number): string[][] {
  const lanes: string[][] = Array.from({ length: count }, () => []);
  for (const [j, id] of before.entries()) lanes[Math.floor((j * count) / before.length)]!.push(id);
  return lanes.map((lane, k) => (lane.length > 0 || before.length === 0 ? lane : [before[Math.floor((k * before.length) / count)]!]));
}

/** handTopic builds a writing topic, keeping its problem banks only while they are used (see slimmed). */
export const handTopic = slimmed(buildHandTopic);
