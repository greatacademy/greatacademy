import { mkdir, unlink, writeFile } from "fs/promises";
import type { ViewRef } from "nsh";
import { Share } from "nsh-extra";
import process from "process";

import { p } from "./privacy-text.ts";
import { privacy } from "./rpc.ts";

/** FILE is the name a copy of a learner's data goes by, as the web's download is called. */
const FILE = "great-academy-data.json";

/**
 * shareData hands a copy of a learner's data (theirs, or with `learnerId` a followed learner's) to the system's share
 * sheet, where it is saved to the files or sent on, and removes the app's own copy once the sheet is done; on Android,
 * where the sheet is done once an app is chosen and that app reads the file later, the copy stays until the next one
 * replaces it. It resolves false where there is no share sheet (Windows, Linux), and the caller opens the web's
 * download instead.
 */
export async function shareData(learnerId = "", anchor?: ViewRef): Promise<boolean> {
  const dir = process.dataDir;
  if (!dir || !(await Share.available().catch(() => false))) return false;
  const { json } = await privacy.exportData({ learnerId });
  const path = `${dir}/${FILE}`;
  await mkdir(dir, { recursive: true });
  await writeFile(path, json);
  try {
    await Share.show({ title: p().export, files: [path], anchor });
  } finally {
    if (process.platform !== "android") await unlink(path).catch(() => undefined);
  }
  return true;
}
