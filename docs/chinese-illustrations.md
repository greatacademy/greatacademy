# Chinese Illustrations

> Instructions for the coding agent that generates the color illustrations of Chinese with its image tool: the four pictures of each story that the HSK 5 writing paper asks for, and the pictures that help understanding (§8): one above each recited text, one beside each concrete word of the lower lists and one cover for each reading unit; how to write each prompt, how to check each image and make its web file. [简体中文](chinese-illustrations.zh-CN.md).

## 1. The Task

The first part of the HSK 5 writing paper shows four pictures and asks for a story that links them. The topic `hsk-5-scene-stories` (`content/chinese/src/hsk/paper.ts`) has sixteen such tasks, in `sceneStories` of `content/chinese/src/hsk/paper-data.ts`; each task also describes its four scenes in words, which stay below the picture once it exists, so that the task can be answered and judged without it. Your task is to draw the four scenes of every task listed in §7 whose web file does not exist yet in `content/chinese/illustrations/`, check it, make its web file and commit it.

Each task is one image of four panels in a grid of two by two, read left to right and top to bottom, as the paper prints them. One image keeps the people, their clothes and the place the same from panel to panel, which four separate images would not.

The pictures carry the task: a learner who cannot see what happens cannot write the story. So, unlike the illustrations of English, every panel must show its scene plainly: who is there, what they do and what changed. A panel never shows writing, so a story that turns on a name, a time or an address shows the thing (a name card, a clock face without numbers, a parcel label of plain lines), and the learner supplies the words.

Work in this order:

1. For each image of §7 that is not done, in the order listed: write its prompt (§2), generate it, review it (§5), and save it and make its web file (§6).
2. When a batch is done, commit it (§6) and report to the user: the files made, the size of each, and any image you gave up on, with why.

The sixteen stories are done. The rest of the work is the pictures that help understanding, which §8 to §13 describe: start at §8, using the style block of §3 and the review of §5 as those sections say. §4, §6 and §7 are for the stories only.

## 2. Writing a Prompt

The image tool keeps no memory between calls, so every prompt is complete in itself. Join, in this order:

1. The style block of §3, unchanged.
2. The layout block of §4, unchanged.
3. The people and the place of the task, from §7, unchanged.
4. The four panels of the task, from §7, unchanged.

Ask for landscape 1536 × 1024. If the tool accepts reference images, pass the first image of the batch that passed review with every later one, and add: *Match the style, palette and grain of the reference image; do not reuse its people.*

Do not add to a prompt or reword it. If an image keeps failing the same point of §5, you may add one sentence that names the fault, such as *The man wears the same grey jacket in all four panels.*

## 3. The Style Block

```text
Modern picture-book illustration of everyday life in a Chinese city today. Flat shapes with soft edges and no outlines.
A warm, muted palette: mustard yellow, terracotta red, olive and teal green, dusty blue, warm cream and walnut brown, with deep navy for the darkest shadows.
A very fine, faint paper grain over the whole image. Soft light, clear simple backgrounds, calm and friendly mood.
Simple, rounded figures with small dot eyes and clear expressions and gestures; natural proportions.
Chinese people of different ages, shown with respect and without stereotypes.
Absolutely no text: no letters, Chinese characters, words, numbers, logos or signs with writing anywhere, including shop signs, screens, clocks, maps, labels, books and cards. Where writing would appear, use plain color blocks or simple lines.
No brands, no real people, no copyrighted characters.
```

The prompts are in English, because image models follow English prompts most reliably; both versions of this document share them.

## 4. The Layout Block

```text
One landscape image, 3:2, divided into four equal panels in a grid of two by two, separated by thin warm cream gutters, with no numbers or captions. The panels tell one story in order: top left, top right, bottom left, bottom right. The same people appear with the same faces, hair and clothes in every panel where they appear, and the place stays the same where the story stays in one place. Each panel shows its action clearly, with the people large enough to read their gestures and faces.
```

## 5. Review

Look at every generated image before saving it. Generate it again if it has:

- Any letters, characters, numbers or logo, even blurred or invented ones, the gutters included.
- Other than four panels in a grid of two by two, or panels in the wrong order.
- A panel that does not show its scene of §7 plainly enough that a learner could tell what happens in it.
- A person whose face, hair or clothes change between panels.
- Hands with too many or too few fingers, faces that are distorted, or bodies at impossible angles.
- A detail that is wrong for China today, such as cars driving on the left or a bus without its doors on the right.
- Anything unsafe or frightening, or a stereotype of a people or a place.
- A style that drifts from the batch: brighter colors, outlines, a glossy or photographic look.

If the tool can edit an image, fix a small fault by editing, naming the fault and what to keep. Give up on an image after three failed tries, and name it in your report.

## 6. Files

Each image has the name `hsk-5-story-<NN>`, where `NN` is the task's place in `sceneStories`, from `01`; §7 lists each image by the file name of its original. A task's place never changes once its picture exists: a new task goes at the end.

The picture is shown at the size of the task, never as a thumbnail, so each image has one web file in WebP, a little larger than those of English because four panels carry more detail:

| File | Size | Limit | Shown |
| :--- | :--- | :--- | :--- |
| `<name>.webp` | 1200 × 800 | 120 KB | Above the task's words, as wide as the page, in the web app and the apps |

1. Save the image as generated to `content/chinese/illustrations/originals/<name>.png`. Git ignores that folder; the originals stay on this machine.
2. Make the web file from the root of the repository, with `<name>` replaced by the image's name:

   ```bash
   mise exec -- uv run --no-project --with pillow==11.3.0 python - <name> <<'EOF'
   import os, sys
   from PIL import Image
   folder, name = "content/chinese/illustrations", sys.argv[1]
   original = Image.open(f"{folder}/originals/{name}.png").convert("RGB")
   path = f"{folder}/{name}.webp"
   image = original.resize((1200, 800), Image.Resampling.LANCZOS)
   for quality in (80, 75, 70, 65, 60):
       image.save(path, "WEBP", quality=quality, method=6)
       if os.path.getsize(path) <= 120_000:
           break
   print(f"{path}: 1200 × 800, quality {quality}, {os.path.getsize(path) // 1000} KB")
   EOF
   ```

3. Open the web file and compare it with the original. If the faces or gestures blur, the panels are too busy: generate it again with simpler backgrounds, and say so in the report.
4. Add the name of each new image to `illustrations` in `content/chinese/src/illustrations.ts`, whose test checks the list against the files. The content then gives the task at that place in `sceneStories` its picture, and the web app serves the file at `/illustrations/chinese/`.
5. Commit the web files of a batch with that list in one commit, following [AGENTS.md](../AGENTS.md): `feat(content-chinese): pictures of the HSK 5 stories, 1 to 8`. Do not commit the originals. Delete any PNG left in `content/chinese/illustrations/` outside `originals/`.

## 7. Scenes

The people and the place come first, then the four panels. Batch 1 is stories 1 to 8, batch 2 stories 9 to 16.

### 7.1 Batch 1

`hsk-5-story-01.png`

```text
People: Xiao Wang, a young office worker of about 28 with short black hair, a light blue shirt and dark grey trousers, carrying a black shoulder bag; a colleague, a woman of about 35 with a short bob, a camel coat and a dark green umbrella. Place: a modern office building in a city.
Top left: a bright sunny morning; Xiao Wang leaves his apartment building with his bag, smiling, empty-handed, a closed umbrella left standing by the door inside.
Top right: late afternoon, heavy rain pouring down; Xiao Wang stands under the entrance of the office building, frowning at the rain, no umbrella.
Bottom left: the colleague walks up and holds out her open dark green umbrella to him with a kind smile; he looks surprised.
Bottom right: the next day, a sunny office; Xiao Wang hands the folded dark green umbrella back to the colleague at her desk, together with a bag of fruit; both smile.
```

`hsk-5-story-02.png`

```text
People: Xiao Li, a young man of about 25 with short black hair, a white T-shirt and a navy jacket; the owner of the wallet, a middle-aged woman with her hair tied back and a red cardigan; a police officer in a light blue uniform shirt. Place: a city park with trees and a bench, then a small police station.
Top left: Xiao Li sits down on a park bench and notices a black wallet lying beside him.
Top right: close up, Xiao Li holds the open wallet, which shows an identity card as a plain card with a small blank photo and a few banknotes as plain colored rectangles; he looks worried.
Bottom left: the same bench at dusk, long shadows; Xiao Li still sits waiting, looking around the empty park, the wallet in his hand.
Bottom right: inside the police station, Xiao Li hands the wallet to the police officer across a counter; in a small circle in the corner, the woman speaks gratefully on her phone.
```

`hsk-5-story-03.png`

```text
People: the mother, a woman of about 45 with shoulder-length hair and a mustard sweater; the daughter, a girl of about 15 with a ponytail and a navy and white school tracksuit. Place: the family's living room and dining table, in the evening.
Top left: a table with dishes of dinner laid out; through the window it is dark; a wall clock without numbers shows its hands late; the mother sits alone at the table.
Top right: the mother rests her chin on her hand, looking sad, her phone face down on the table.
Bottom left: the front door opens; the daughter stands there smiling, holding a homemade round cake with uneven cream decoration.
Bottom right: a small scene in a friend's kitchen, earlier: the daughter and another girl in aprons, with flour on their hands, decorating the same cake.
```

`hsk-5-story-04.png`

```text
People: an old man of about 75 with white hair, a grey padded jacket and a flat cap, holding a folded paper map; Xiao Zhang, a student of about 17 with short black hair, a school uniform jacket in white and blue, and a backpack. Place: a busy street corner in a city, a school and a hospital beside it.
Top left: the old man stands at a street corner, holding the map close to his face, turning it and looking around, confused.
Top right: Xiao Zhang walks up to him and bends a little, asking politely; the old man shows him the map.
Bottom left: Xiao Zhang points down the street, where a school building with a sports field stands next to a hospital building with a red cross; both smile.
Bottom right: Xiao Zhang walks the old man by the arm up to the entrance of the hospital; the old man waves goodbye.
```

`hsk-5-story-05.png`

```text
People: Xiao Chen, a man of about 30 with short hair, glasses, a dark blue windbreaker; the bag's owner, a man of about 40 with a short beard and a brown jacket. Place: a train, then Xiao Chen's apartment, then a railway station hall.
Top left: inside a train at a station, passengers getting off; Xiao Chen hurriedly takes a black bag from the luggage rack above the seats, another black bag of the same shape still on the rack.
Top right: at home, Xiao Chen opens the black bag on his bed and stares, astonished, at women's and children's clothes and things he has never seen.
Bottom left: Xiao Chen holds a small plain business card, with only lines on it, in one hand and his phone at his ear with the other.
Bottom right: in a large railway station hall, Xiao Chen and the bearded man meet, each handing the other a black bag, both laughing.
```

`hsk-5-story-06.png`

```text
People: three children of about 9, two boys and a girl, in school uniforms and backpacks; a shop owner, a man of about 50 with a white apron. Place: a quiet street after school, with a tall tree beside a small grocery shop.
Top left: the three children walking home stop and look up at the tree, one of them pointing.
Top right: a small white kitten clings to a high branch, looking down, frightened.
Bottom left: the shop owner carries a tall wooden ladder to the tree while the children watch hopefully.
Bottom right: the kitten safe on the ground eats from a small dish; the children crouch around it, smiling, a small bag of cat food beside them; the shop owner looks on.
```

`hsk-5-story-07.png`

```text
People: Xiao Liu, a student of about 17 with messy short black hair, a blue hooded top; a class monitor, a girl of about 17 with glasses and a school uniform. Place: Xiao Liu's bedroom at night and in the morning, then a school classroom.
Top left: night; Xiao Liu studies at his desk under a lamp, piles of books and papers, yawning.
Top right: morning sun through the curtains; Xiao Liu jumps out of bed in shock, staring at an alarm clock without numbers on the bedside table.
Bottom left: Xiao Liu, out of breath and with his backpack, opens the door of a classroom whose desks are all empty.
Bottom right: in the school corridor, the girl with glasses explains something to him, pointing at the afternoon sun outside the window; he scratches his head, embarrassed.
```

`hsk-5-story-08.png`

```text
People: the husband, a man of about 35 with short hair and an olive apron over a white shirt; the wife, a woman of about 33 with long hair and a terracotta blouse. Place: their small home kitchen and dining table.
Top left: the husband ties on his apron in the kitchen, looking determined, vegetables on the counter; the wife reads on the sofa in the next room.
Top right: the husband cooks in a hurry, a wok on the stove, glancing at a recipe on his phone propped against the wall, the screen showing only simple pictures of food.
Bottom left: close up of his hand spooning white granules from a jar into the wok, beside two identical jars, while he looks at the phone, not at the jar.
Bottom right: at the dining table, the wife tastes the dish with chopsticks, her eyes wide but laughing; the husband watches anxiously.
```

### 7.2 Batch 2

`hsk-5-story-09.png`

```text
People: Xiao Zhou, a man of about 30 with short hair, a grey sweatshirt; a girl of about 8 with two braids and a yellow dress; her mother, a woman of about 38 with short hair and a teal cardigan. Place: an apartment building at night, Xiao Zhou's flat below and the family's flat above.
Top left: night; Xiao Zhou lies in bed covering his ears with a pillow, wavy lines of noise coming through the ceiling.
Top right: Xiao Zhou climbs the stairs, frowning, and knocks on the door of the flat above.
Bottom left: the door opens; the little girl stands there shyly, an upright piano with open sheet music of plain lines behind her.
Bottom right: Xiao Zhou, the mother and the girl talk at the door, smiling and nodding; a clock without numbers on the wall behind them shows its hands at nine.
```

`hsk-5-story-10.png`

```text
People: a boy of about 5 with short hair and a red T-shirt; a shop assistant, a young woman of about 25 with her hair in a bun and a green store vest; the boy's mother, a woman of about 32 with a ponytail and a blue coat. Place: a large supermarket with long aisles.
Top left: the boy stands crying between tall shelves of goods, shoppers passing by.
Top right: the shop assistant crouches down to the boy's height and speaks to him gently; he wipes his tears.
Bottom left: at a service desk, the shop assistant speaks into a microphone while holding the boy's hand.
Bottom right: the mother rushes up and hugs the boy tightly; the shop assistant smiles beside them.
```

`hsk-5-story-11.png`

```text
People: Xiao Lin, a girl of about 16 with a short bob, a white and red school uniform and a backpack; a bicycle repairman, a man of about 60 with grey hair, a dark blue work jacket and a tool box. Place: a street with trees, a small bicycle repair stall at the roadside.
Top left: Xiao Lin rides her bicycle along the street; the chain has fallen off and she wobbles to a stop.
Top right: Xiao Lin stands by her bicycle, looking anxiously at her wristwatch, her hands black from the chain.
Bottom left: the repairman kneels by the bicycle, fixing the chain with a tool, while Xiao Lin watches.
Bottom right: Xiao Lin holds out some money; the repairman waves it away with a smile and points down the road towards a school.
```

`hsk-5-story-12.png`

```text
People: Xiao Gao, a man of about 28 with short hair, a dark green jacket; a neighbor, a woman of about 45 with curly hair and a purple sweater. Place: an apartment building, the corridor in front of Xiao Gao's door and the floor above.
Top left: Xiao Gao, coming home from work, finds a brown parcel box in front of his door and picks it up, puzzled.
Top right: close up of the parcel label, plain lines only, with Xiao Gao's finger pointing at one line; he looks up towards the ceiling, understanding.
Bottom left: Xiao Gao, holding the parcel, at the door of the flat above; the neighbor opens it and smiles with relief.
Bottom right: in the neighbor's doorway, she offers him an open box of traditional pastries; Xiao Gao takes one, smiling.
```

`hsk-5-story-13.png`

```text
People: the grandfather, a man of about 70 with white hair, glasses and a brown cardigan; his granddaughter, a girl of about 12 with a ponytail and a light blue school uniform. Place: the grandfather's living room with a sofa and a window.
Top left: the grandfather holds a new smartphone at arm's length, frowning at it, its box on the table.
Top right: the granddaughter, home from school with her backpack still on, sits beside him on the sofa and shows him how to tap the screen.
Bottom left: the grandfather alone, proudly taking a photo of a flower pot on the windowsill with the phone.
Bottom right: the granddaughter, holding a birthday cake with candles, smiles at her own phone, whose screen shows only a small picture of the grandfather waving.
```

`hsk-5-story-14.png`

```text
People: Xiao Zhao, a boy of about 15 with short hair, a red sports vest and white shorts; another runner, a boy of about 15 with a blue sports vest; classmates in the stands. Place: a school sports ground with a red running track on sports day. The sports vests have no numbers.
Top left: the start of a long-distance race; Xiao Zhao and other runners set off along the track, classmates cheering in the stands.
Top right: halfway, the runner in the blue vest, just ahead of Xiao Zhao, falls on the track, holding his knee.
Bottom left: Xiao Zhao has stopped and helps the fallen runner up, his arm around his shoulder, while other runners pass.
Bottom right: at the finish, Xiao Zhao and the runner in blue cross the line together, well behind the others; the whole stand claps and cheers.
```

`hsk-5-story-15.png`

```text
People: Xiao Wu, a woman of about 27 with long straight hair, a beige trench coat and a brown handbag; a café waiter, a young man of about 22 with a black apron. Place: the door of an apartment in the evening, then a small café on the ground floor of the same building.
Top left: in front of her apartment door, Xiao Wu searches her handbag, looking worried; no key.
Top right: Xiao Wu speaks on the phone; in a small circle in the corner, her roommate with a suitcase stands at an airport.
Bottom left: Xiao Wu sits alone at a table in the café with a hot drink, thinking, chin in hand; it is dark outside.
Bottom right: the waiter walks up holding out a bunch of keys; Xiao Wu looks up in happy surprise.
```

`hsk-5-story-16.png`

```text
People: a family of four: the father of about 40 with short hair and a dark green jacket; the mother of about 38 with a ponytail and a mustard sweater; a boy of about 10 with a red cap; a girl of about 7 with two pigtails; and an old farming couple of about 65, the man in a blue work jacket and the woman in a flowered blouse. Place: the countryside outside a city, green fields and a farmhouse with a tiled roof.
Top left: the family spreads a picnic blanket on the grass, with fruit, sandwiches and drinks; a kite lies beside the boy; the sky is clear.
Top right: dark clouds have come; rain begins to fall on the picnic and the family hurriedly gathers the food.
Bottom left: the family runs through the rain towards the farmhouse, where the old couple wave them in from the doorway.
Bottom right: inside the farmhouse, everyone sits around a wooden table drinking tea and laughing, rain still falling outside the window.
```

## 8. Pictures That Help Understanding

A learner alone has no teacher to show what a 柳 or a 驿站 is, or where a poem takes place. The courses therefore show four more kinds of picture, listed in `content/chinese/src/pictures.ts`:

| Kind | Name | Shown |
| :--- | :--- | :--- |
| A recited poem or passage | `text-<topic>` | At the top of its whole text, as a textbook shows it (§9) |
| A concrete word or character of a list in grades 1 and 2, the levels and the HSK | `word-<code points>`, such as `word-9c7c` for 鱼 | At the end of its line in every list of its topic (§10) |
| A reading unit | `cover-<unit>` | Above each of its passages (§11) |
| A task of writing about a picture in grade 2 | `scene-grade-2-<place>`, such as `scene-grade-2-01` | With its task (§12) |

The pictures are drawn in batches, in the order of the learners who most need them: grades 1 and 2, level 1 and HSK 1 come first (`PICTURE_BATCHES`). A picture belongs to the first batch that teaches its text or word, and a word shared by several courses has one picture. Content is shown without its picture until the picture exists, so a batch can be committed in parts.

Work in this order:

1. From the root of the repository, print the next twenty pictures to draw:

   ```bash
   mise exec -- node content/chinese/scripts/pictures.ts --limit 20
   ```

   The command prints each picture with its name, its kind and what its content says:
   - for a text, its title, its lines and the meaning of each line;
   - for a word, the word and its meaning;
   - for a unit, its title and the beginning of each passage;
   - for a scene, the words of its task.

   Add `--kind text`, `--kind word`, `--kind cover` or `--kind scene` to print one kind only.
2. For each picture:
   - write its prompt (§9, §10, §11 or §12);
   - generate it;
   - review it against §5, leaving out its points on panels, and against the points of its kind;
   - make its web files (§13).

   A word that names nothing to draw goes into `notDrawn` instead (§10).
3. When twenty are done:
   - add their names to `illustrations` (§13);
   - format and run the tests of `content/chinese` from the root of the repository, and fix anything they report:

     ```bash
     mise exec -- pnpm biome check --write content/chinese/src
     VITEST_MAX_WORKERS=2 mise exec -- pnpm nx run content-chinese:test
     ```

   - commit;
   - print the next twenty.

   When the command prints that none are left in a batch, raise `finishedBatches` in `content/chinese/src/pictures-data.ts` by one. A test then checks that every picture of that batch exists.
4. After each batch, report to the user:
   - the files made;
   - the words not drawn;
   - any picture you gave up on, and why.

The image tool keeps no memory between calls, so every prompt is complete in itself. As §2 says, pass the first picture of each kind that passed review as a reference image with every later one.

## 9. Texts and Poems

A prompt joins three parts, in this order:

1. The style block of §3, with its first sentence replaced by one of these:
   - for a classical text, any written before 1912: *Picture-book illustration of a classical Chinese poem or passage, set in the dynasty its author lived in.*
   - for a modern text: *Picture-book illustration of a modern Chinese text.*
2. The block below.
3. The scene you write from what the command prints.

```text
One landscape image, 3:2, of one scene that the text describes, as the illustration above it in a textbook. Show only what the text says: its place, its season and time of day, its weather and the people, animals and things it names, doing what it says. Where the text is classical, every building, boat, piece of clothing and object belongs to its dynasty, and nothing of today appears. Leave out anything the text does not mention.
```

Write the scene in English, in two to four sentences, from the lines and their meanings:

- Choose the moment that holds most of the text. For 古朗月行, that is the moon, taken for a white jade plate, in the night sky above a child.
- Name only what the lines name. Where the lines only suggest something, such as a mood, show it through the light and the colors, not by adding people or things.
- When a poet speaks of himself, draw a man of his dynasty seen from behind or from afar, never a portrait.

Review the picture against §5, and also check:

- It shows nothing the text does not say: no extra people, animals, buildings or boats.
- A classical scene has nothing of today. Its clothes and buildings belong to the right dynasty, not to another or to a costume drama.
- It has the text's season, time of day and weather.

## 10. Words

A picture of a word shows the thing the word names, so that a learner knows a 柳 at a glance.

Draw a word only if a picture can show it plainly:

- an animal, a plant, a thing, a food or a place;
- a part of the body;
- a person by role or by family, such as 妈妈 or 医生;
- weather and nature;
- an action anyone can see, such as 跑 or 洗.

Do not draw a word that names nothing to see:

- a particle, a measure word, a pronoun, a number or a time;
- a quality, such as 好 or 重要;
- a feeling seen only in a face;
- an idea.

Put such a word in `notDrawn` in `content/chinese/src/pictures-data.ts`, in the order the command prints it. When unsure, do not draw the word: a picture that could mean several words teaches the wrong one.

A prompt joins three parts:

1. The style block of §3, unchanged.
2. The block below.
3. *Draw:* followed by the word's meaning in English, as the command prints it. Where a word has several meanings, use the one its list teaches.

```text
One square image, 1:1, of a single subject in the middle on a plain warm cream background, as in a picture dictionary for children: the thing the word names, whole and easy to recognize, or for an action one person doing it. No other things, no scene behind it, no frame.
```

Review the picture against §5, and also check that it shows the word's meaning and no other: a 鸡 that is plainly a chicken, not any bird; a 跑 that is plainly running, not walking.

## 11. Reading Covers

A reading unit has one cover, shown above each of its passages, as in English. A prompt joins three parts:

1. The style block of §3, unchanged.
2. The block below.
3. A scene you write from the unit's title and passages, in two or three sentences, showing what the passages share, such as a home, the animals of a farm or the seasons.

```text
One landscape image, 3:2, the cover of a unit of reading for children: one warm, simple scene with the place and the things its stories share, and people or animals large enough to read their faces. Nothing from a single story that the others do not share.
```

## 12. Scenes of Writing About a Picture

Each task of writing about a picture in grade 2 (`writing-2-picture`) has one scene, the picture the child writes about; the task's words say what it shows. Like the stories, the picture carries the task: every person, animal and thing the words name is in it, doing what they say. A prompt joins three parts:

1. The style block of §3, unchanged.
2. The block below.
3. The scene in English, from the words of the task, in two to four sentences: the time and place, each person, animal and thing it names, and what each one does. Where the words tell what happens after, as *later the two walk home under one umbrella*, show that last moment, with what came before clear from it.

```text
One landscape image, 3:2, of one scene for a child of seven to write about: a simple, clear moment with large figures, their actions and feelings easy to read. Show only what the scene below describes, every person, animal and thing it names, and nothing else.
```

Review it against §5, leaving out its points on panels, and check also that a child who reads the task finds each thing it names in the picture, and that nothing in the picture is not in the task.

## 13. Files of These Pictures

Save each image as generated to `content/chinese/illustrations/originals/<name>.png`. Then, from the root of the repository, make its web files, with `<name>` replaced by the image's name:

```bash
mise exec -- uv run --no-project --with pillow==11.3.0 python - <name> <<'EOF'
import os, sys
from PIL import Image
folder, name = "content/chinese/illustrations", sys.argv[1]
original = Image.open(f"{folder}/originals/{name}.png").convert("RGB")
sizes = {"word": ((320, 320, 24_000, ".webp"),), "text": ((960, 640, 80_000, ".webp"),), "cover": ((960, 640, 80_000, ".webp"), (480, 320, 30_000, ".thumb.webp")), "scene": ((960, 640, 80_000, ".webp"),)}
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
| `word-…` | `<name>.webp`, 320 × 320, 24 KB | Small, at the end of the word's line |
| `text-…` | `<name>.webp`, 960 × 640, 80 KB | Above the text, as wide as it |
| `cover-…` | `<name>.webp`, 960 × 640, 80 KB; `<name>.thumb.webp`, 480 × 320, 30 KB | Above each passage; small in lists |
| `scene-…` | `<name>.webp`, 960 × 640, 80 KB | With its task |

Add each name to `illustrations` in `content/chinese/src/illustrations.ts`. Its tests check the list against the files and against the pictures the content shows.

Commit each part of a batch in one commit: its web files, the list and `notDrawn`. Follow [AGENTS.md](../AGENTS.md), as in `feat(content-chinese): pictures of batch 1, words of level 1`. Do not commit the originals.
