// The pictures of writing about a picture in grade 2 (docs/chinese-illustrations.md §12), one scene a task, drawn by the
// agent of that document and matched to its task by its place; a task says in words what its picture shows, so it
// stands alone until its picture is drawn.

import type { WritingItem } from "@ga/subject-chinese";

import { illustrations } from "../illustrations.ts";

/** scenePicture is the name of the picture of the task at a place in the tasks of writing-2-picture, counted from 0. */
export const scenePicture = (place: number): string => `scene-grade-2-${String(place + 1).padStart(2, "0")}`;

/** withScenes gives each task whose picture is among names its picture, by its place; the others keep their words alone. */
export function withScenes(tasks: readonly WritingItem[], names: readonly string[] = illustrations): WritingItem[] {
  const known = new Set(names);
  return tasks.map((s, i) => (known.has(scenePicture(i)) ? { ...s, picture: `illustrations/chinese/${scenePicture(i)}` } : s));
}
