import type { Rng } from "./rng.ts";
import type { Text } from "./text.ts";
import type { LexiconEntry, PassageDef, Problem, ReadingUnitDef } from "./types.ts";

/** PassageView is what a reader sees of a passage. */
export interface PassageView {
  readonly title: Text;
  readonly body: string;
  /** illustration names the cover of the passage's reading unit in the subject's illustrations. */
  readonly illustration?: string;
  /** audio names the recording of the body read aloud in the subject's audio. */
  readonly audio?: string;
  /** accent names the accent of the recording when it is not the subject's usual one. */
  readonly accent?: Text;
  /** speak is the language the device reads the body aloud in, a BCP 47 tag, when it has no recording. */
  readonly speak?: string;
  /** work is set when the passage is a part of a whole work: the work, who wrote it and when, and which part this is. */
  readonly work?: WorkPart;
}

/** WorkPart places a passage in the whole work it is a part of. */
export interface WorkPart {
  readonly title: Text;
  readonly author: Text;
  readonly published: Text;
  /** part numbers the passage among the work's parts from 1; parts counts them. */
  readonly part: number;
  readonly parts: number;
}

/** bodyWords lists the running words of a passage body, lowercased; a word with an apostrophe or a hyphen counts once. */
export function bodyWords(body: string): string[] {
  return (body.normalize("NFKC").match(/\p{L}+(?:['\u2019-]\p{L}+)*/gu) ?? []).map((w) => w.toLowerCase().replaceAll("\u2019", "'"));
}

/** lexiconIndex maps every spelling of the lexicon's words to its entry. */
export function lexiconIndex(lexicon: readonly LexiconEntry[]): ReadonlyMap<string, LexiconEntry> {
  const index = new Map<string, LexiconEntry>();
  for (const entry of lexicon) for (const form of [entry.word, ...(entry.forms ?? [])]) index.set(form.toLowerCase(), entry);
  return index;
}

/** passageProblem builds a comprehension question of a passage; the seed shuffles its options. */
export function passageProblem(passage: PassageDef, question: number, rng: Rng): Problem {
  const q = passage.questions[question];
  if (!q) throw new Error(`passage ${passage.id} has no question ${question}`);
  const options = rng.shuffle([q.right, ...q.wrong]);
  const answer = options.indexOf(q.right);
  const why = q.why;
  return {
    prompt: q.prompt,
    answer: { checker: "choice", expected: answer, input: { kind: "choice", options } },
    solution: q.solution,
    canonical: String(answer),
    wrong: options.map((_, i) => String(i)).filter((i) => i !== String(answer)),
    ...(why && { mistakes: q.wrong.map((w, i) => ({ response: String(options.indexOf(w)), feedback: why[i]! })) }),
  };
}

/** passagesOf lists the passages of reading units in order. */
export function passagesOf(units: readonly ReadingUnitDef[]): readonly PassageDef[] {
  return units.flatMap((u) => u.passages);
}
