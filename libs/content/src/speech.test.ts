import { describe, expect, it } from "vitest";

import {
  type Heard,
  heardInOrder,
  heardResponse,
  parseHeard,
  referencePhrases,
  speechChecker,
  speechExpected,
  spokenWords,
  wordsPerMinute,
} from "./speech.ts";

const heard = (text: string, more: Partial<Heard> = {}) => heardResponse({ text, confidence: 0.9, seconds: 2, ...more });

describe("spokenWords", () => {
  it("says contractions in full, numbers in words, and drops punctuation", () => {
    expect(spokenWords("I'm 7, and I can't swim!")).toEqual(["i", "am", "seven", "and", "i", "cannot", "swim"]);
    expect(spokenWords("It's 15 or 25 minutes.")).toEqual(["it", "is", "fifteen", "or", "twenty", "five", "minutes"]);
    expect(spokenWords("twenty-five")).toEqual(["twenty", "five"]);
    expect(spokenWords("OK.")).toEqual(["okay"]);
    expect(spokenWords("She doesn’t like well-known songs.")).toEqual(["she", "does", "not", "like", "well", "known", "songs"]);
  });

  it("takes each Chinese character as a word of its own", () => {
    expect(spokenWords("我去商店，买书。")).toEqual(["我", "去", "商", "店", "买", "书"]);
  });

  it("counts the words of a reference heard in order", () => {
    expect(heardInOrder(["the", "cat", "sat"], ["the", "big", "cat", "sat"])).toBe(3);
    expect(heardInOrder(["the", "cat", "sat"], ["sat", "the", "cat"])).toBe(2);
  });
});

describe("speechChecker", () => {
  const repeat = { mode: "repeat", reference: "sheep" };

  it("names the parts of a Chinese syllable said wrong", () => {
    const said = heard("你好", {
      accuracy: 40,
      words: [
        { word: "你", accuracy: 90 },
        { word: "好", accuracy: 30, error: "mispronunciation", wrong: ["initial", "tone"] },
      ],
    });
    const wrong = speechChecker.check({ mode: "repeat", reference: "你好" }, said);
    expect(wrong.correct).toBe(false);
    expect(wrong.feedback?.["zh-CN"]).toBe("再听一遍，仔细模仿这些词：好（声母、声调）。");
    expect(wrong.feedback?.en).toBe("Listen again and copy these words closely: 好 (initial, tone).");
    expect(speechChecker.check({ mode: "repeat", reference: "你好" }, heard("你好。", { accuracy: 85 })).correct).toBe(true);
    // One syllable's tone said wrong fails the word, though the score of the whole passes.
    const tone = heard("你好", {
      accuracy: 82,
      words: [
        { word: "你", accuracy: 95 },
        { word: "好", accuracy: 70, wrong: ["tone"] },
      ],
    });
    const toneWrong = speechChecker.check({ mode: "repeat", reference: "你好" }, tone);
    expect(toneWrong.correct).toBe(false);
    expect(toneWrong.feedback?.["zh-CN"]).toBe("再听一遍，仔细模仿这些词：好（声调）。");
    // 买 heard as 卖 is a tone said wrong, and a short sentence needs every syllable.
    expect(speechChecker.check({ mode: "repeat", reference: "我去商店买书" }, heard("我去商店卖书")).correct).toBe(false);
    expect(speechChecker.check({ mode: "repeat", reference: "我去商店买书" }, heard("我去书店")).correct).toBe(false);
  });

  it("counts a word added to a text as one missed, but not a filler or a word said again", () => {
    const read = { mode: "read", reference: "My bike is better than yours." };
    const more = speechChecker.check(read, heard("My bike is more better than yours."));
    expect(more.correct).toBe(false);
    expect(more.feedback?.en).toBe("We heard “My bike is more better than yours”. Say only the words of the text, without: more.");
    expect(more.feedback?.["zh-CN"]).toBe("我们听到的是“My bike is more better than yours”。只说原文中的词，不要加：more。");
    expect(speechChecker.check({ mode: "repeat", reference: "He can ride a bike." }, heard("He can to ride a bike.")).correct).toBe(false);
    expect(speechChecker.check(read, heard("My bike, um, my bike is better than yours.")).correct).toBe(true);
    expect(speechChecker.check(read, heard("My my bike is better than than yours.")).correct).toBe(true);
    // In a long text a word read in place of another is one slip, and so is a word added; two are too many.
    const passage = {
      mode: "read",
      reference:
        "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty",
    };
    const words = passage.reference.split(" ");
    const swap = [...words];
    swap[3] = "door";
    expect(speechChecker.check(passage, heard(swap.join(" "))).correct).toBe(true);
    expect(speechChecker.check(passage, heard([...words.slice(0, 5), "and", ...words.slice(5)].join(" "))).correct).toBe(true);
    expect(speechChecker.check(passage, heard([...swap.slice(0, 5), "and", ...swap.slice(5)].join(" "))).correct).toBe(false);
  });

  it("accepts a word heard, and rejects another word naming the word to listen for", () => {
    expect(speechChecker.check(repeat, heard("Sheep.")).correct).toBe(true);
    const wrong = speechChecker.check(repeat, heard("Ship."));
    expect(wrong.correct).toBe(false);
    expect(wrong.feedback?.en).toBe("We heard “Ship”. Listen again for: sheep.");
    expect(wrong.feedback?.["zh-CN"]).toBe("我们听到的是“Ship”。再听一听这些词：sheep。");
  });

  it("asks an accent only to be understood: accuracy at the bar passes", () => {
    expect(speechChecker.check(repeat, heard("sheep", { accuracy: 60 })).correct).toBe(true);
    const low = speechChecker.check(repeat, heard("sheep", { accuracy: 40, words: [{ word: "sheep", accuracy: 40 }] }));
    expect(low.correct).toBe(false);
    expect(low.feedback?.en).toContain("sheep");
  });

  it("fails a sound heard as another, though the word's accuracy passes, and names it", () => {
    const changed = heard("ship", {
      accuracy: 62,
      words: [{ word: "ship", accuracy: 62, sounds: [{ sound: "ɪ", score: 21, heard: "i" }] }],
    });
    const wrong = speechChecker.check({ mode: "repeat", reference: "ship" }, changed);
    expect(wrong.correct).toBe(false);
    expect(wrong.feedback?.en).toBe("Listen again and copy these words closely: ship (/ɪ/ heard as /i/).");
    expect(wrong.feedback?.["zh-CN"]).toBe("再听一遍，仔细模仿这些词：ship（/ɪ/ 听起来像 /i/）。");
    const accent = heard("ship", {
      accuracy: 80,
      words: [{ word: "ship", accuracy: 80, sounds: [{ sound: "ɪ", score: 50, heard: "ɛ" }] }],
    });
    expect(speechChecker.check({ mode: "repeat", reference: "ship" }, accent).correct).toBe(true);
  });

  it("keeps the sounds heard of a word, and drops what is not one", () => {
    const parsed = parseHeard(
      JSON.stringify({
        text: "ship",
        confidence: 0.9,
        seconds: 1,
        words: [
          {
            word: "ship",
            sounds: [
              { sound: "ɪ", score: 21, heard: "i" },
              { sound: "p", score: 101 },
              { sound: 3, score: 5 },
            ],
          },
        ],
      }),
    );
    expect(parsed?.words?.[0]?.sounds).toEqual([{ sound: "ɪ", score: 21, heard: "i" }]);
  });

  it("lets a long text be read with one word in twenty missed, and no more", () => {
    const read = {
      mode: "read",
      reference:
        "My little brother Ben is six, and he never gives up. I am ten, so I usually know better, or at least that is what I tell him.",
    };
    const said = (text: string) => speechChecker.check(read, heard(text)).correct;
    expect(
      said("my little brother ben is six and he never gives up i am ten so i usually know better or at least that is what i tell him"),
    ).toBe(true);
    expect(said("my little brother ben is six and he never gives up i am ten so i know better or at least that is what i tell him")).toBe(
      true,
    );
    // Three words read wrong out of twenty-five: the text was not read as written.
    const wrong = speechChecker.check(
      read,
      heard("my little brother ben is 6 and he never gives up i am 9 so i usually knows little or at least that is what i tell him"),
    );
    expect(wrong.correct).toBe(false);
    expect(wrong.feedback?.en).toContain("ten");
  });

  it("joins a clitic a service wrote apart to its word", () => {
    expect(spokenWords("his grandmother 's careful writing")).toEqual(["his", "grandmother's", "careful", "writing"]);
    expect(spokenWords("i do n't know")).toEqual(spokenWords("I don't know"));
    expect(spokenWords("we 're here")).toEqual(spokenWords("We're here"));
    const read = {
      mode: "read",
      reference: 'Inside there was one apple, a napkin, and a small note in his grandmother\'s careful writing: "Sorry!"',
    };
    const lexical = "inside there was one apple a napkin and a small note in his grandmother 's careful writing sorry";
    expect(speechChecker.check(read, heard("Inside there was 1 apple.", { lexical })).correct).toBe(true);
  });

  it("needs every word of a sentence of fewer than twenty words", () => {
    const read = { mode: "read", reference: "On Monday morning I walk to school with my little sister." };
    expect(speechChecker.check(read, heard("on monday morning i walk to school with my little sister")).correct).toBe(true);
    expect(speechChecker.check(read, heard("on monday morning i walk to school with my sister")).correct).toBe(false);
  });

  it("compares words read aloud by how they sound, not how a service spells them", () => {
    const read = (reference: string, said: string) => speechChecker.check({ mode: "read", reference }, heard(said)).correct;
    // A compound written whole or apart.
    expect(read("Tomas opened his lunch box and stared.", "Tomas opened his lunchbox and stared.")).toBe(true);
    expect(read("Everyone sat on the grass.", "every one sat on the grass")).toBe(true);
    // A name spelled another way.
    expect(read("At noon on Monday, Tomas opened his lunch box.", "At noon on Monday, Thomas opened his lunch box.")).toBe(true);
    // A final t run into a next word that begins with t.
    expect(read("Pepper got to your sandwich first.", "Pepper go to your sandwich first.")).toBe(true);
    // British and American spellings of the same word.
    expect(read("The colour of the sky changed at the centre of town.", "the color of the sky changed at the center of town")).toBe(true);
    expect(read("They travelled far.", "they traveled far")).toBe(true);
  });

  it("still marks a word read wrong as wrong", () => {
    const read = (reference: string, said: string) => speechChecker.check({ mode: "read", reference }, heard(said)).correct;
    expect(read("Pepper got to your sandwich first.", "Pepper got your sandwich first.")).toBe(false);
    expect(read("She goes to school.", "She go to school.")).toBe(false);
    expect(read("Tomas opened his lunch box and stared.", "Tomas opened his lunch box and stored.")).toBe(false);
    expect(read("The ship sailed.", "The sheep sailed.")).toBe(false);
    // A word that is not a name is not matched by its sound.
    expect(read("The cat sat.", "The cut sat.")).toBe(false);
    // A word heard that the text has is never rewritten.
    expect(read("I want to go and got to go.", "I want to go and go to go.")).toBe(false);
    expect(speechChecker.check({ mode: "repeat", reference: "sheep" }, heard("Ship.")).correct).toBe(false);
  });

  it("takes a sentence to say word for word, in either form of a contraction", () => {
    const say = { mode: "say", accept: ["I didn't go to school yesterday.", "I did not go to school yesterday."] };
    expect(speechChecker.check(say, heard("I didn't go to school yesterday")).correct).toBe(true);
    expect(speechChecker.check(say, heard("I did not go to school yesterday.")).correct).toBe(true);
    expect(speechChecker.check(say, heard("I don't go to school yesterday")).correct).toBe(false);
  });

  it("rejects what is not a heard response", () => {
    expect(speechChecker.check(repeat, "sheep").correct).toBe(false);
    expect(parseHeard('{"text":1}')).toBeUndefined();
  });

  it("measures words per minute of the reference", () => {
    expect(wordsPerMinute("one two three four", { text: "one two three four", confidence: 1, seconds: 2 })).toBe(120);
  });

  it("needs a timed reading at its pace, and says how fast it was read", () => {
    const timed = { mode: "read", reference: "one two three four", minWordsPerMinute: 100 };
    const at = (seconds: number) => heardResponse({ text: "one two three four", confidence: 1, seconds });
    expect(speechChecker.check(timed, at(2)).correct).toBe(true);
    const slow = speechChecker.check(timed, at(4));
    expect(slow.correct).toBe(false);
    expect(slow.feedback?.en).toContain("60 words a minute");
    expect(speechExpected({ ...timed, minWordsPerMinute: 0 })).toBe(false);
  });
});

describe("referencePhrases", () => {
  it("gives only names and compounds, never the text or its other words", () => {
    expect(referencePhrases("“Tomas met Ms. Lee at the ice-cream shop,” I said.")).toEqual(["Ms", "Lee", "ice-cream"]);
    expect(referencePhrases("I bought a new hat.")).toEqual([]);
    // A sentence's first word is a name only where the text also capitalizes it elsewhere.
    expect(referencePhrases("He saw Tom. Tom waved.")).toEqual(["Tom"]);
    expect(referencePhrases("Tom goes to school.")).toEqual([]);
  });
});
