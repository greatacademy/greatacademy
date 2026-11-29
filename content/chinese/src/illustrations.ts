// The illustrations of Chinese, drawn by the agent of docs/chinese-illustrations.md: the four pictures of each story of
// the HSK 5 writing paper, one image of four panels a task, matched to its task by its place. The web app serves the
// files of content/chinese/illustrations at /illustrations/chinese/.

import type { WritingItem } from "@ga/subject-chinese";

/** illustrations are the names of the illustrations in content/chinese/illustrations; a test checks them against the files. */
export const illustrations: readonly string[] = [
  "word-94b1",
  "word-8863",
  "word-670d",
  "word-9c7c",
  "word-86cb",
  "word-679c",
  "word-725b",
  "word-9152",
  "word-5305",
  "word-676f",
  "cover-chinese-reading-1-home",
  "cover-chinese-reading-2-school",
  "text-recite-chun-xiao",
  "text-recite-feng-li-qiao",
  "text-recite-gu-lang-yue-xing",
  "text-recite-jiang-nan",
  "text-recite-min-nong-chu-he",
  "text-recite-yong-e",
  "word-5403",
  "word-559d",
  "word-996d",
  "word-83dc",
  "word-6c34",
  "word-8336",
  "word-7c73",
  "word-9762",
  "word-8089",
  "word-9e21",
  "word-661f",
  "word-7238",
  "word-5988",
  "word-5bb6",
  "word-513f",
  "word-5b50",
  "word-5973",
  "word-7237",
  "word-5976",
  "word-7537",
  "word-5b69",
  "word-4eba",
  "word-5173",
  "hsk-5-story-01",
  "hsk-5-story-02",
  "hsk-5-story-03",
  "hsk-5-story-04",
  "hsk-5-story-05",
  "hsk-5-story-06",
  "hsk-5-story-07",
  "hsk-5-story-08",
  "hsk-5-story-09",
  "hsk-5-story-10",
  "hsk-5-story-11",
  "hsk-5-story-12",
  "hsk-5-story-13",
  "hsk-5-story-14",
  "hsk-5-story-15",
  "hsk-5-story-16",
];

/** storyPicture is the name of the picture of the HSK 5 story at a place in sceneStories, counted from 0. */
export const storyPicture = (place: number): string => `hsk-5-story-${String(place + 1).padStart(2, "0")}`;

/** withPictures gives each story whose picture is among names its picture, by its place; the others keep their words alone. */
export function withPictures(stories: readonly WritingItem[], names: readonly string[] = illustrations): WritingItem[] {
  const known = new Set(names);
  return stories.map((s, i) => (known.has(storyPicture(i)) ? { ...s, picture: `illustrations/chinese/${storyPicture(i)}` } : s));
}
