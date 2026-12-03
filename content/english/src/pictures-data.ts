// What the agent of docs/english-illustrations.md decides as it makes the pictures of words (§9): the words of the lists
// it makes no picture for, and how many batches it has finished.

/**
 * notDrawn are the words of the lists, in small letters, that name nothing a picture can show plainly, such as *the*,
 * *think* or *idea*: the agent judges each word of a batch, makes the concrete ones and lists the rest here, in the
 * order the command prints them.
 */
export const notDrawn: readonly string[] = [
  "hello",
  "hi",
  "goodbye",
  "bye",
  "name",
  "yes",
  "no",
  "please",
  "thank",
  "sorry",
  "i",
  "you",
  "he",
  "she",
  "it",
  "we",
  "they",
  "am",
  "is",
  "are",
  "one",
  "two",
  "three",
  "four",
  "five",
  "seven",
  "eight",
  "nine",
  "eleven",
  "twelve",
  "color",
  "red",
  "blue",
  "green",
  "yellow",
  "black",
  "white",
  "pink",
  "brown",
  "purple",
  "gray",
  "what",
  "how",
  "many",
  "old",
  "year",
  "a",
  "an",
  "the",
  "and",
  "not",
];

/** finishedBatches is how many batches of PICTURE_BATCHES have every picture made; a test checks them. */
export const finishedBatches = 0;
