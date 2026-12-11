import { readFileSync, writeFileSync } from "node:fs";

import { compileChinese } from "@ga/content-chinese";
import { compileEnglish } from "@ga/content-english";
import { compileMath } from "@ga/content-math";
import { compilePhysics } from "@ga/content-physics";

import { catalogFigures, figuresPath, renderFigures } from "./figures.ts";

// `pnpm nx run audit:figures` writes the landing page's figures of the catalog from the compiled subjects, in about ten
// seconds. Run it after content changes enough to move them, such as new courses or a batch of topics; nothing checks it.
const path = new URL(`../../../${figuresPath}`, import.meta.url);
const before = readFileSync(path, "utf8");
const after = renderFigures(catalogFigures([compileMath(), compileEnglish(), compileChinese(), compilePhysics()]));
if (after !== before) writeFileSync(path, after);
process.stdout.write(`${figuresPath}: ${after === before ? "unchanged" : "updated"}\n`);
