// What the agent of docs/chinese-illustrations.md decides as it draws the pictures of words (§10): the words and
// characters it draws no picture for, and how many batches it has finished.

/**
 * notDrawn are the words and characters of the lists that name nothing a picture can show plainly, such as 的, 认为
 * or 意思: the agent judges each word of a batch, draws the concrete ones and lists the rest here, in course order.
 */
export const notDrawn: readonly string[] = [];

/** finishedBatches is how many batches of PICTURE_BATCHES, from the first, have every picture drawn or judged not drawn. */
export const finishedBatches = 0;
