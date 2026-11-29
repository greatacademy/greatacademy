// What the agent of docs/chinese-illustrations.md decides as it draws the pictures of words (§10): the words and
// characters it draws no picture for, and how many batches it has finished.

/**
 * notDrawn are the words and characters of the lists that name nothing a picture can show plainly, such as 的, 认为
 * or 意思: the agent judges each word of a batch, draws the concrete ones and lists the rest here, in course order.
 */
export const notDrawn: readonly string[] = [
  "你",
  "我",
  "他",
  "她",
  "好",
  "是",
  "不",
  "们",
  "吗",
  "的",
  "有",
  "在",
  "这",
  "那",
  "很",
  "也",
  "都",
  "没",
  "里",
  "什",
  "么",
  "叫",
  "名",
  "字",
  "谢",
  "再",
  "见",
  "请",
  "问",
  "您",
  "谁",
  "哪",
  "对",
  "起",
  "系",
  "客",
  "气",
  "姓",
];

/** finishedBatches is how many batches of PICTURE_BATCHES, from the first, have every picture drawn or judged not drawn. */
export const finishedBatches = 0;
