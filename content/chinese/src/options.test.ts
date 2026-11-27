import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { generateProblem } from "@ga/content";
import { describe, expect, it } from "vitest";

import { compileChinese } from "./index.ts";

// Every topic's knowledge points are generated at these seeds.
const SEEDS = [1, 2, 3];

/** LONGEST is the most items of a course, among those whose options differ in length, whose right option is the unique longest. */
const LONGEST = 0.4;

/** lexicon are the words of the word lists of every level and of HSK, the first column of their rows. */
function lexicon(): ReadonlySet<string> {
  const root = import.meta.dirname;
  const files = readdirSync(root, { recursive: true, encoding: "utf8" }).filter((f) =>
    /^(level-\d\/(word-data.*|data-\d)|hsk\/data)\.ts$/u.test(f.replaceAll("\\", "/")),
  );
  const words = new Set<string>();
  for (const f of files) {
    for (const line of readFileSync(join(root, f), "utf8").split("\n")) {
      const m = /^\s*(\p{Script=Han}+) \| /u.exec(line);
      if (m?.[1]) words.add(m[1]);
    }
  }
  return words;
}

/** BROKEN_OK are reversed pairs that read as words or phrases in their own right, or that put a measure word or a
 * demonstrative in the wrong place, the error a first-level item teaches. */
const BROKEN_OK = new Set(["是不", "过不", "太不", "用不", "点一", "要不", "人个", "个那", "个这", "些这", "一第", "好您"]);

/** SEPARABLE are verb–object words whose characters may stand apart or in either order around other words. */
const SEPARABLE = new Set(
  "吃饭 写字 走路 读书 打球 坐车 做饭 看书 睡觉 开会 下课 上课 说话 唱歌 跳舞 游泳 洗澡 生病 生气 排队 见面 结婚 离婚 帮忙 毕业 请假 道歉 散步 照相 吵架 聊天 上班 下班 上学 放学 开车 喝茶 喝水 吃药 看病 买菜 做菜 洗手 起床 跑步 办事 发烧 出差 加班 旅游 考试 鞠躬 打针 着急 操心 拍照 留学 搬家 理发 握手 点头 生日 报名 签字 投票 叹气 吃亏 上当 当心 回家 回国 花钱 省钱 抽烟 下雪 下雨 退休".split(
    " ",
  ),
);

/** PARTICLE_RULES are runs of particles no sentence holds: one doubled, two stacked, or one right after a word that takes none. */
const PARTICLE_RULES: readonly RegExp[] = [
  /了了|的的|着着|过过|吗吗|呢呢|吧吧|地地|得得/gu,
  /了着|着了|着过|过着|了过|的了|了的|地了|得了|着的|的着/gu,
  /(也|都|很|就|才|又|再|有所|何尝|仅|而|且|但|和|跟|把|被|最|太|更|非常|已经|曾经|曾|正在|将|未必|何必|何况|不仅|尽管|即使|虽然|因为|所以|如果)(了|着|过|地|得|吗|呢|吧)/gu,
];

/** VARIANT_EXTRA are the characters a variant of the right option may add: particles and punctuation. */
const VARIANT_EXTRA = "了着过的地得吗呢吧，。？！、 ";

/** runs are the matches of a rule in a text. */
const runs = (rule: RegExp, text: string): ReadonlySet<string> => new Set([...text.matchAll(rule)].map((m) => m[0]));

/** sorted are a text's characters in order of code point, so two texts of the same characters compare equal. */
const sorted = (text: string): string => [...text].sort().join("");

/** illFormed says why a wrong option is no Chinese at all against the right one, or nothing when it is well formed.
 * Only the given pairs are judged as words that a reordering or a particle breaks. */
function illFormed(wrong: string, right: string, words: ReadonlySet<string>, pairs: readonly string[]): string | undefined {
  // Only a variant of the right option is judged: its own characters moved, doubled or given particles. A different
  // sentence may hold 很着急 or 动不了了 as good Chinese.
  if (![...wrong].every((c) => right.includes(c) || VARIANT_EXTRA.includes(c))) return undefined;
  // A reordering of the right option's own characters is judged only by the words it breaks.
  if (sorted(wrong) !== sorted(right)) {
    for (const rule of PARTICLE_RULES) {
      const added = [...runs(rule, wrong)].filter((r) => !runs(rule, right).has(r));
      if (added.length > 0) return added.join("/");
    }
  }
  for (const ab of pairs) {
    if (!right.includes(ab) || SEPARABLE.has(ab) || "太很真不没也都".includes(ab[0] ?? "")) continue;
    const ba = [...ab].reverse().join("");
    const count = (s: string, x: string) => s.split(x).length - 1;
    if (wrong.includes(ba) && !right.includes(ba) && !words.has(ba) && !BROKEN_OK.has(ba) && count(wrong, ab) < count(right, ab))
      return `${ab} reversed`;
    for (const p of "了着过的地得") {
      const inside = `${ab[0]}${p}${ab[1]}`;
      if (wrong.includes(inside) && !right.includes(inside)) return `${ab} split by ${p}`;
    }
  }
  return undefined;
}

/** ASK are the prompts that give a clue and ask for the word, the character or the meaning it names. */
const ASK = /^(哪个(词语|汉字|成语|字)是这个意思？|这是哪个字？|缺的是哪个字？|这个(词语|汉字|成语)是什么意思？)/u;

describe("options", () => {
  it("gives away no answer by length, offers no ill-formed option and lets no clue share a character with its answer alone", () => {
    const subject = compileChinese();
    const words = lexicon();
    const pairs = [...words].filter((w) => [...w].length === 2 && w[0] !== w[1]);
    const byTopic = new Map<string, { items: number; longest: number }>();
    const ill = new Set<string>();
    const clues = new Set<string>();
    // A whole-sentence option may move a word to the wrong place, the error it teaches; it is ill formed only when it
    // breaks one of its topic's key words, the answers of the topic's gaps. A topic without gaps is judged on every word.
    const keys = new Map<string, Set<string>>();
    const sentences: { topic: string; right: string; wrongs: string[] }[] = [];
    for (const topic of subject.topics.values()) {
      topic.knowledgePoints.forEach((_, kp) => {
        for (const seed of SEEDS) {
          const problem = generateProblem(subject, { topic: topic.id, kp, seed });
          const input = problem.answer.input;
          const expected = problem.answer.expected;
          if (input?.kind !== "choice" || typeof expected !== "number") continue;
          const options = input.options.map((o) => o["zh-CN"]);
          const right = options[expected] ?? "";
          const wrongs = options.filter((_, i) => i !== expected);
          const lengths = options.map((o) => [...o].length);
          if (new Set(lengths).size > 1) {
            const count = byTopic.get(topic.id) ?? { items: 0, longest: 0 };
            count.items++;
            if (lengths.every((l, i) => i === expected || l < (lengths[expected] ?? 0))) count.longest++;
            byTopic.set(topic.id, count);
          }
          const prompt = problem.prompt["zh-CN"];
          if (prompt.includes("＿")) {
            const set = keys.get(topic.id) ?? new Set<string>();
            set.add(right);
            keys.set(topic.id, set);
            for (const w of wrongs) {
              const why = illFormed(w, right, words, pairs);
              if (why) ill.add(`${topic.id}: ${right} ✗${w} (${why})`);
            }
          } else sentences.push({ topic: topic.id, right, wrongs });
          if (ASK.test(prompt)) {
            const clue = (prompt.split("> ")[1] ?? "").replace(/^.*?：/u, "");
            const others = wrongs.join("");
            const shared = [...right].filter((c) => /\p{Script=Han}/u.test(c) && clue.includes(c) && !others.includes(c));
            if (shared.length > 0) clues.add(`${topic.id}: ${right} ⟵ ${clue} (${shared.join("")})`);
          }
        }
      });
    }
    for (const { topic, right, wrongs } of sentences) {
      const own = keys.get(topic);
      const judged = own ? pairs.filter((ab) => [...own].some((k) => k.includes(ab))) : pairs;
      for (const w of wrongs) {
        const why = illFormed(w, right, words, judged);
        if (why) ill.add(`${topic}: ${right} ✗${w} (${why})`);
      }
    }
    const tooLong: string[] = [];
    for (const [id, course] of subject.courses) {
      let items = 0;
      let longest = 0;
      for (const t of course.topics) {
        const count = byTopic.get(t);
        if (count) {
          items += count.items;
          longest += count.longest;
        }
      }
      if (items > 0 && longest / items > LONGEST) tooLong.push(`${id}: ${longest}/${items}`);
    }
    expect(tooLong).toEqual([]);
    expect([...ill].slice(0, 20)).toEqual([]);
    expect([...clues].slice(0, 20)).toEqual([]);
  }, 900_000);
});
