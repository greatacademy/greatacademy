# English Illustrations

> Instructions for the coding agent that generates the color illustrations of English with its image tool: what to make, how to write each prompt, how to check each image and make its small web files. [简体中文](english-illustrations.zh-CN.md).

## 1. The Task

You are a coding agent working in this repository, with a tool that generates images. Your task is to make every image listed in §7 whose files do not exist yet in `content/english/illustrations/`, check it, make its web files and commit them. After §7, make the pictures of §8, which the content asks for itself: words, the covers of every other reading unit and the scenes of every other conversation. An image whose two WebP files of §6 exist is done; skip it. An image whose original exists in `originals/` but whose WebP files do not needs only step 2 of §6, not a new generation.

The images are the covers of reading units and the scenes of conversations. An illustration sets a scene and never carries an answer, so it never has to show a detail precisely; but it must not show anything wrong.

Work in this order:

1. If `content/english/illustrations/originals/characters.png` is missing, make the character sheet of §4 first, through steps 2 to 4.
2. For each image of §7 that is not done, in the order listed: write its prompt (§2), generate it, review it (§5), and save it and make its web files (§6).
3. When a batch is done, commit it (§6) and report to the user: the files made, the size of each, and any image you gave up on, with why.

## 2. Writing a Prompt

The image tool keeps no memory between calls, so every prompt is complete in itself. Join, in this order:

1. The style block of §3, unchanged.
2. The line of §4 for each character the scene names, unchanged.
3. The scene of §7, unchanged.

Ask for landscape 1536 × 1024. If the tool accepts reference images, pass `content/english/illustrations/originals/characters.png` with every scene that names a character, and the first scene of the batch that passed review with every later one, and add: *Keep the characters exactly as in the reference sheet, and match the style, palette and grain of the reference scene.*

Only the characters a scene names may look like the cast. Every other person in a scene is described in the scene itself, and must not share a cast member's face, hair or clothes: a librarian is not Ms. Rivera in another room.

Do not add to a prompt or reword it. If an image keeps failing the same point of §5, you may add one sentence that names the fault, such as *The girl has five fingers on each hand.*

## 3. The Style Block

```text
Mid-century modern children's book illustration. Flat shapes with soft edges and no outlines.
A warm, muted palette: mustard yellow, terracotta red, olive and teal green, dusty blue, warm cream and walnut brown, with deep navy for the darkest shadows.
A very fine, faint paper grain over the whole image. Soft daylight, gentle long shadows, calm and friendly mood.
Simple, rounded figures with small dot eyes and simple faces; natural proportions for adults, slightly larger heads for children.
People of many backgrounds, shown with respect and without stereotypes.
Absolutely no text: no letters, words, numbers, logos or signs with writing anywhere, including book spines, posters, maps and screens. Where writing would appear, use plain color blocks or simple lines.
No brands, no real people, no copyrighted characters.
Landscape format, 3:2.
```

The prompts are in English, because image models follow English prompts most reliably; both versions of this document share them.

## 4. The Cast

The courses for children share a small cast, so that the same faces return across units. A name in a scene means that character:

```text
Mia: a girl of about 8 with a dark brown bob haircut and bangs, light olive skin, a terracotta dress and white socks with black shoes.
Leo: a boy of about 8 of East Asian heritage with short black hair, a mustard yellow sweater, navy shorts and white sneakers.
Amara: a girl of about 9 with dark brown skin and her hair in two puffs, a teal cardigan over a cream top, and olive trousers.
Ms. Rivera: a teacher in her thirties with her dark hair in a low bun, a mustard cardigan, a navy skirt and round glasses.
Grandpa Wei: a grandfather in his seventies with short grey hair, a dusty blue jacket and a warm smile.
Mr. Okafor: a man in his forties with a short beard, a walnut brown jacket over an olive shirt.
```

The scene of the character sheet, whose name is `characters`:

```text
A character sheet on a plain cream background: Mia, Leo, Amara, Ms. Rivera, Grandpa Wei and Mr. Okafor standing in a row, full body, each facing slightly to the side, evenly spaced, no labels. No text anywhere.
```

Other people in a scene are described in the scene itself.

## 5. Review

Look at every generated image before saving it. Generate it again if it has:

- Any letters, words, numbers or logo, even blurred or invented ones.
- Hands with too many or too few fingers, faces that are distorted, or bodies at impossible angles.
- A character that does not match the line of §4 or the character sheet.
- A fact that is wrong for the scene, such as a pyramid of the wrong shape, a plant growing from its leaves, or the Great Wall without battlements.
- Anything unsafe or frightening for a young child, or a stereotype of a people or a place.
- A style that drifts from the batch: brighter colors, outlines, a glossy or photographic look.
- A shape other than landscape 3:2.

If the tool can edit an image, fix a small fault by editing, naming the fault and what to keep. Give up on an image after three failed tries, and name it in your report.

## 6. Files

Each image has a name `<kind>-<id>`, where `kind` is `reading` for the cover of a reading unit and `conversation` for the scene of a conversation, and `id` is the id in the content, so that it can be matched without a list. §7 lists each image by the file name of its original.

Learners download the web files, so they are kept small: an illustration is decoration, and a page must never wait for it. Each image has two web files in WebP, which every browser and both phone systems display and which is four to six times smaller than PNG for these flat pictures:

| File | Size | Limit | Shown |
| :--- | :--- | :--- | :--- |
| `<name>.webp` | 960 × 640 | 80 KB | On the page of a unit or a conversation, as wide as a phone screen |
| `<name>.thumb.webp` | 480 × 320 | 30 KB | In lists of courses and units |

1. Save the image as generated to `content/english/illustrations/originals/<name>.png`. Git ignores that folder; the originals stay on this machine, so that the web files can be made again at another size or in another format without generating anything.
2. Make the two web files from the root of the repository, with `<name>` replaced by the image's name:

   ```bash
   mise exec -- uv run --no-project --with pillow==11.3.0 python - <name> <<'EOF'
   import os, sys
   from PIL import Image
   folder, name = "content/english/illustrations", sys.argv[1]
   original = Image.open(f"{folder}/originals/{name}.png").convert("RGB")
   for width, limit, suffix in ((960, 80_000, ".webp"), (480, 30_000, ".thumb.webp")):
       path = f"{folder}/{name}{suffix}"
       image = original.resize((width, width * 2 // 3), Image.Resampling.LANCZOS)
       for quality in (80, 75, 70, 65, 60):
           image.save(path, "WEBP", quality=quality, method=6)
           if os.path.getsize(path) <= limit:
               break
       print(f"{path}: {width} × {width * 2 // 3}, quality {quality}, {os.path.getsize(path) // 1000} KB")
   EOF
   ```

   The script lowers the quality step by step until each file fits its limit, and prints what it used. A quality of 80 is usual; one below 70 means the picture is busy.
3. Open the larger web file and compare it with the original. If edges blur or the colors turn blotchy, the picture is too detailed for the limit: generate it again with a simpler background, and say so in the report.
4. Add the name of each new image to `illustrations` in `content/english/src/illustrations.ts`, whose test checks the list against the files. The content then gives the reading unit or the conversation its illustration, and the web app serves the files at `/illustrations/english/`.
5. Commit the web files of a batch, the character sheet's included, with that list in one commit, following [AGENTS.md](../AGENTS.md): `feat(content-english): illustrations of grade 3, reading covers and conversation scenes`. Do not commit the originals. Delete any PNG left in `content/english/illustrations/` by an earlier version of this guide.

## 7. Scenes

### 7.1 Batch 1: Grade 3 Reading Covers

`reading-stories-and-fables.png`

```text
a cozy reading corner in a classroom. Mia sits on a large cushion with an open picture book on her lap, and around her, as if rising from the pages, float soft shapes of a tortoise, a hare, a fox and a crow with a piece of cheese, all in the same flat style. A low bookshelf with books whose spines are plain color blocks. Warm afternoon light from a window. No text anywhere.
```

`reading-how-plants-live.png`

```text
Leo and Amara kneel at a school vegetable garden in spring, watering young bean plants climbing up bamboo canes. Beside them, a clear glass jar shows a bean seed with its roots growing down and a shoot growing up. Sunflowers at the back, a watering can, a few bees. Soft morning sun. No text anywhere.
```

`reading-how-animals-survive.png`

```text
a wide nature scene split gently into three habitats from left to right: a snowy forest with an arctic fox curled in its thick white coat, a desert with a camel resting by a cactus, and a green pond with a frog on a lily pad and a heron standing in the reeds. Mia stands at the front with binoculars, seen from behind. No text anywhere.
```

`reading-weather-and-climate.png`

```text
a school rooftop weather station. Amara reads a simple rain gauge while Leo points at a wind vane on a pole; a thermometer is fixed to a white box. In the sky, the weather changes from left to right: sun, then fluffy clouds, then a grey rain cloud with a soft rainbow at its edge. No text or numbers anywhere; the instruments have plain marks only.
```

`reading-our-world-on-a-map.png`

```text
Ms. Rivera and three children, including Mia and Leo, lean over a large paper map spread on a classroom table. The map shows a coastline, a river, green hills, a forest and a small town drawn as tiny houses, with a compass rose made only of a star shape and arrows. A globe stands at the edge of the table. The map has no words, letters or numbers at all.
```

`reading-life-on-the-nile.png`

```text
ancient Egypt by the river Nile. Farmers in white linen tunics work green fields along the riverbank, one using a shaduf, a long wooden pole with a bucket, to lift water from the river. A wooden boat with a square sail floats on the blue water. In the distance, three smooth-sided pyramids stand on the golden desert under a clear sky. Accurate, respectful clothing and tools. No hieroglyphs or text anywhere.
```

`reading-along-the-yellow-river.png`

```text
the Yellow River in China winding through a wide valley of terraced yellow loess hills. Cave homes are dug into a hillside with arched wooden doors and windows, and a farmer leads an ox along a path. A traditional waterwheel turns at the river's edge. Further away the river widens into a broad, muddy, golden-brown stream. Soft evening light. No text anywhere.
```

`reading-pushes-pulls-and-magnets.png`

```text
a bright classroom science table. Leo holds a red and grey horseshoe magnet that lifts a chain of paper clips, while Amara pushes a toy car down a wooden ramp onto a strip of carpet. A tug-of-war rope lies coiled on the floor, and small metal and wooden objects are sorted into two trays. No text anywhere.
```

`reading-the-world-of-music.png`

```text
a school music room. Children play different instruments together: Mia plays a violin, Leo strikes a small drum, Amara plays a wooden recorder, and another child plays a xylophone. Ms. Rivera conducts with a raised hand. A piano stands at the side, and soft curving lines in the air suggest sound, without any musical notes or symbols. No text anywhere.
```

`reading-poems-for-all-seasons.png`

```text
one tree shown through four seasons in a single landscape, left to right: blossom in spring, full green leaves in summer, orange and red leaves falling in autumn, and bare branches with snow in winter. Under the tree, Mia sits with a notebook whose pages are blank, looking up and thinking. No text anywhere.
```

### 7.2 Batch 1: Grade 3 Conversations

`conversation-library-help-desk.png`

```text
a bright school library with tall wooden bookshelves and a large arched window onto green trees. Amara stands at the wooden help desk asking a question, and a friendly librarian, a tall woman in her fifties with short curly grey hair and a dark green dress, leans forward to listen, a small stack of books on the desk between them. A few adult readers, none of them from the character sheet, sit at tables in the background. All book spines are plain color blocks. No text anywhere.
```

`conversation-fable-for-a-younger-cousin.png`

```text
a living room at bedtime. Mia sits on a sofa telling a story to her younger cousin, a small boy of about five in pajamas who listens with wide eyes, hugging a toy rabbit. Above them, in a soft thought cloud, a tortoise and a hare race along a path. A warm lamp glows. No text anywhere.
```

`conversation-garden-center-plant-advice.png`

```text
a garden center greenhouse full of potted plants on wooden tables. Leo holds a small potted plant and asks a question, while a gardener, an older man with a white moustache in a green apron and gloves, kneels to his height and points at the plant's leaves and soil. Bags of soil, watering cans and hanging plants around them. Price tags are blank. No text anywhere.
```

`conversation-zookeeper-interview.png`

```text
at a zoo, beside a wide open enclosure where two giraffes eat leaves from a tall tree. Amara holds a notebook with blank pages and asks a question, and a zookeeper, a young woman with a short blonde ponytail in a khaki uniform and hat, answers, holding a bucket of food. A low wooden fence and grass in front. Signs are blank boards. No text anywhere.
```

`conversation-hiking-trip-weather-check.png`

```text
the start of a mountain trail on a cool morning. Mr. Okafor and Leo, both in hiking boots and backpacks, look up at the sky, where clouds gather over a peak. Leo holds a phone whose screen shows only a sun and cloud shape. Pine trees and a wooden trail marker with a plain arrow and no writing. No text anywhere.
```

`conversation-lost-visitor-directions.png`

```text
a small town square with a fountain, a clock tower, a bakery and a park gate. A tourist, a tall man with a grey ponytail and a red backpack, holds a rolling suitcase and a paper map with no writing and looks puzzled, while Mia points down a street to the left. Shop signs are plain shapes, such as a loaf of bread, without words. No text or numbers anywhere, including the clock face, which has only marks.
```

`conversation-egyptian-gallery-guide.png`

```text
a calm museum gallery of ancient Egypt. A painted wooden coffin stands in a glass case, with a stone statue of a seated pharaoh and small clay pots on plinths. A museum guide, a young man with curly red hair and a cream sweater, gestures toward the coffin while Leo and Amara listen. Walls are decorated with simple patterns only, no hieroglyphs or writing. No text anywhere.
```

`conversation-great-wall-guide.png`

```text
the Great Wall of China winding over green mountain ridges in autumn, with square stone watchtowers along it and battlements on its edges. On the wall in front, a tour guide, a young woman with a long black braid and a red windbreaker, points toward a watchtower while Leo and Grandpa Wei look out over the hills. Clear sky. No text anywhere.
```

`conversation-toy-car-ramp-test.png`

```text
a living room floor. Leo kneels beside a ramp made of a wooden board propped on a stack of books, explaining to his little sister, a girl of about five, who lets a small toy car roll down. At the bottom the floor changes from smooth wood to a rug. Small arrows of soft color hint at the car's movement, with no letters. No text anywhere.
```

`conversation-music-shop-first-instrument.png`

```text
a cozy music shop with guitars and ukuleles hanging on the wall, a cello in the corner and a row of small keyboards. Mia holds a ukulele and looks at it closely, while a shop worker, a young man with curly blond hair and a teal T-shirt, shows her how to strum. No musical notes, price tags with writing or brand names. No text anywhere.
```

`conversation-poem-for-a-grandparent.png`

```text
Mia at a desk in her bedroom on a video call on a tablet. On the screen, Grandpa Wei smiles and waves from his own room. Through Mia's window, autumn leaves are falling, and she holds a sheet of paper with blank lines, reading aloud. No text anywhere, including on the screen.
```

## 8. Pictures That Help Understanding

A child learning to read has no teacher beside them to point at a *cap* or a *kite*. A learner of English as a foreign language meets words for things they have never seen. So, beyond the covers and scenes of §7, the courses show a color picture wherever one helps. The pictures are listed in `content/english/src/pictures.ts`:

| Kind | Name | Shown |
| :--- | :--- | :--- |
| A word of the phonics and kindergarten courses | `word-<word>`, such as `word-cat` | In its problems, in place of its current line drawing (§9) |
| A concrete word of a list in grades 1 to 3, Pre-A1 and A1 | `word-<word>`, such as `word-apple` | At the end of its line in every list of its topic (§9) |
| A concrete word of a later course | `word-<word>`, such as `word-volcano` | On its card in By Heart, when the word is asked and when it is opened (§9) |
| A reading unit | `reading-<unit>` | As its cover (§10) |
| A conversation | `conversation-<id>` | With its task (§11) |

A word's name is built from the word itself:

- lowercase;
- apostrophes removed;
- every other character that is not a letter or a digit replaced by `-`.

So `ice cream` is `word-ice-cream`. A word shared by several courses has one picture.

The pictures are drawn in batches, in the order of the learners who most need them. The batches of `PICTURE_BATCHES` come first: the first is phonics, kindergarten, grades 1 and 2, and Pre-A1, and the sixth holds the covers of the courses added last, C1 and the exam courses. Then come the batches of `CARD_WORD_BATCHES`, which hold only words, for their By Heart cards: A2 with grades 4 and 5, then B1 with grades 6 to 8, then B2 with grades 9 and 10 and the exams of that level, then C1 with grades 11 and 12, then C2. A picture belongs to the first batch whose courses show it. Until its picture exists, content is shown as it is now, so a batch can be committed in parts.

Work in this order:

1. From the root of the repository, print the next twenty pictures to draw:

   ```bash
   mise exec -- node content/english/scripts/pictures.ts --limit 20
   ```

   The command prints each picture with its name, its kind and what its content says:
   - for a word, the word and what its drawing or its list line says it is, such as *hat: A tall hat.*;
   - for a unit, its title and the beginning of each passage;
   - for a conversation, its title, its task and its scenario.

   Add `--kind word`, `--kind cover` or `--kind scene` to print one kind only.
2. For each picture:
   - write its prompt (§9, §10 or §11);
   - generate it;
   - review it against §5 and against the points of its kind;
   - make its web files (§12).

   A word of a list that names nothing to draw goes into `notDrawn` instead (§9).
3. When twenty are done:
   - add their names to `illustrations` (§12);
   - format and run the tests of `content/english` from the root of the repository, and fix anything they report:

     ```bash
     mise exec -- pnpm biome check --write content/english/src
     VITEST_MAX_WORKERS=2 mise exec -- pnpm nx run content-english:test
     ```

   - commit;
   - print the next twenty.

   When the command prints that none are left in a batch, raise `finishedBatches` in `content/english/src/pictures-data.ts` by one. A test then checks that every picture of that batch exists.
4. After each batch, report to the user:
   - the files made;
   - the words not drawn;
   - any picture you gave up on, and why.

The image tool keeps no memory between calls, so every prompt must be complete in itself. As §2 says, pass the first picture of each kind that passed review as a reference image with every later one. The pictures of a batch then look like one set.

## 9. Words

A picture of a word shows the thing the word names, so that a child knows a *cap* at a glance.

**The words of phonics and kindergarten** each have a line drawing now, in `content/english/src/native/phonics/pictures.ts`. Redraw every one of them in color. A problem may show the picture and ask which word it is. Or it may show a word and ask which of three pictures it names, often beside words that differ by one sound, such as *hat*, *cap* and *cat*. So each picture must:

- show what the printed line says, such as *A tall hat.* or *A cap with a peak.*;
- show nothing a child could take for a word that sounds alike.

Draw every one of these words; none goes into `notDrawn`.

**The words of the lists** are drawn only if a picture can show them plainly:

- an animal, a plant, a thing, a food or a place;
- a part of the body;
- a person by role or by family, such as *mother* or *doctor*;
- weather and nature;
- an action anyone can see, such as *run* or *wash*.

Do not draw a word of a list that names nothing to see:

- a function word, a pronoun, a number or a time;
- a quality, such as *good* or *important*;
- a feeling seen only in a face;
- an idea.

Put such a word in `notDrawn` in `content/english/src/pictures-data.ts`, in lowercase, in the order the command prints it. When unsure, do not draw the word: a picture that could mean several words teaches the wrong one.

**The words of the later courses**, from A2 and grade 4 on, are drawn by the same rules as the words of the lists. Their learners are older and their words harder, so far fewer can be drawn: most of a batch goes into `notDrawn`, which is expected. Draw a word only when the picture alone would bring that word to mind for a learner who knows it, such as *volcano*, *harbor* or *kneel*; leave out a word that needs a scene or a story to show, such as *government* or *negotiate*. A person may be a teenager or an adult where the word calls for one, such as *surgeon*.

A prompt joins three parts:

1. The style block of §3, with its last line replaced by *Square format, 1:1.*
2. The block below.
3. *Draw:* followed by the word and what the command prints after it. Where a word has several meanings, use the one its line gives.

```text
One square image, 1:1, of a single subject in the middle on a plain warm cream background, as in a picture dictionary for young children: the thing the word names, whole, large and easy to recognize, or for an action one person doing it. No other things, no scene behind it, no frame, no text.
```

Review the picture against §5, leaving out its point on shape. Also check:

- It shows the word's meaning and no other: a *cap* is plainly a cap with a peak, not a hat; *run* is plainly running, not walking.
- A child of five would name it with that word and not a near one: a *pan*, not a pot.
- It is large enough to recognize at the size of a thumbnail.

## 10. Reading Covers

Each reading unit has one cover, as the units of grade 3 in §7 do. A prompt joins three parts:

1. The style block of §3, unchanged.
2. The block below.
3. A scene you write from the unit's title and passages, in two or three sentences, showing what the passages share:
   - for passages of facts, their shared subject, such as the animals of a farm or the weather;
   - for stories, the place and the kind of characters they share.

   Name a character of §4 only if the passages tell of them.

```text
One landscape image, 3:2, the cover of a unit of reading: one warm, simple scene with the place and the things its passages share, and people or animals large enough to read their faces. Nothing from a single passage that the others do not share.
```

For the units of older learners, from grade 6 and B1 on, the scene may be calmer and more detailed, with teenagers and adults in natural proportions.

## 11. Conversation Scenes

Each conversation has one scene, as those of grade 3 in §7 do. It shows the place where the conversation happens and the people who talk, so that the learner knows where they are before they speak. A prompt joins three parts:

1. The style block of §3, unchanged.
2. The block below.
3. A scene you write from the title, the task and the scenario, in two or three sentences:
   - the place and the time of day;
   - each person who takes part, by role, doing what they do as the talk begins.

   Draw the learner's own part from behind or from the side, so that any learner can take it.

```text
One landscape image, 3:2, of the moment a conversation begins: the place and the people in it, their faces friendly and easy to read, nothing that tells what they will say.
```

Review it against §5. Also check that it has the place and the people the task names, and no one it does not.

## 12. Files of These Pictures

Save each image as generated to `content/english/illustrations/originals/<name>.png`. Then, from the root of the repository, make its web files, with `<name>` replaced by the image's name:

```bash
mise exec -- uv run --no-project --with pillow==11.3.0 python - <name> <<'EOF'
import os, sys
from PIL import Image
folder, name = "content/english/illustrations", sys.argv[1]
original = Image.open(f"{folder}/originals/{name}.png").convert("RGB")
wide = ((960, 640, 80_000, ".webp"), (480, 320, 30_000, ".thumb.webp"))
sizes = {"word": ((320, 320, 24_000, ".webp"),), "reading": wide, "conversation": wide}
for width, height, limit, suffix in sizes[name.split("-")[0]]:
    path = f"{folder}/{name}{suffix}"
    image = original.resize((width, height), Image.Resampling.LANCZOS)
    for quality in (80, 75, 70, 65, 60):
        image.save(path, "WEBP", quality=quality, method=6)
        if os.path.getsize(path) <= limit:
            break
    print(f"{path}: {width} × {height}, quality {quality}, {os.path.getsize(path) // 1000} KB")
EOF
```

| Kind | Files | Shown |
| :--- | :--- | :--- |
| `word-…` | `<name>.webp`, 320 × 320, 24 KB | In a problem, about as large as the drawing it replaces; small, at the end of the word's line |
| `reading-…` | `<name>.webp`, 960 × 640, 80 KB; `<name>.thumb.webp`, 480 × 320, 30 KB | On the unit's page; small in lists |
| `conversation-…` | `<name>.webp`, 960 × 640, 80 KB; `<name>.thumb.webp`, 480 × 320, 30 KB | On the conversation's page; small in lists |

Add each name to `illustrations` in `content/english/src/illustrations.ts`. Its tests check the list against the files and against the pictures the content shows. Once a word's name is in the list, its problems and its lines show the color picture. Wherever the file cannot be loaded, they fall back to the line drawing.

Commit each part of a batch in one commit: its web files, the list and `notDrawn`. Follow [AGENTS.md](../AGENTS.md), as in `feat(content-english): pictures of batch 1, phonics words`. Do not commit the originals.
