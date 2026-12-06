# By Heart

> English | [简体中文](by-heart.zh-CN.md)

This document designs **By Heart**: how a learner keeps what a subject asks to be known outright, the characters, the words and the texts recited, after its lessons have taught them. It is designed and being built; [By Heart Development Plan](by-heart-development-plan.md) says in what order it is built. It adds to [Learning Engine](learning-engine.md) and [Content](content.md) and changes neither's rules for topics.

## 1. Why

Most of what the engine teaches is skill: a topic is learned by solving, and solving a later topic practices the earlier ones, which is where the engine's efficiency comes from ([Learning Engine §4](learning-engine.md#4-repetitions-and-fire)). Some of a language is not like that. A character, a word, a poem is known or not, one by one; knowing 花 does nothing for 草, and no later topic recites an earlier poem. The research notes foresaw it: such material is "close to flashcards" ([The Math Academy Way §9](the-math-academy-way.md#9-implications-for-great-academy)).

Today these are taught in batches, each batch a topic: twelve characters to recognize, ten to write, eight to twelve words, one text to recite. The engine remembers the batch. A review of a batch asks three to five questions, so most of its items are not asked; a learner who forgets two characters of twelve is seen to hold the batch or to have lost it, and neither is true. Recited texts encompass nothing and are encompassed by nothing, so every review of one is explicit.

By Heart gives each of these its own memory, and the learner a short, pleasant way to keep them.

**The name.** In Chinese it is 积累, the curriculum standard's own word for what a learner gathers and keeps (积累与运用, 日积月累). What is kept is an **item**, 条目, so that "knowledge point" keeps its meaning.

## 2. Items

An **item** is one thing known by heart: a character, a word or idiom, or a text to recite. A subject declares its items; mathematics has none.

| Field | Meaning |
| :--- | :--- |
| `id` | Kebab case, unique in the subject, never changed once published, as a topic's id |
| `kind` | `character`, `word` or `text` |
| `faces` | The ways it is asked, each naming the topic and knowledge point that teach it |
| What it shows | Its text, reading, meaning, sentences, picture and recordings, as its topics already hold them |

**Faces.** An item is asked from three sides, easier to harder:

| Face | Asks | Character | Word | Text |
| :--- | :--- | :--- | :--- | :--- |
| `recognize` | To know it on meeting it | Its reading, from its form | Its meaning, or the word for a picture or a recording | Which line has a meaning; which is written right |
| `recall` | To bring it back from a cue | Its form among near ones, from its reading and a word | The word for a meaning, typed or spelled | The next line, the line before, the rest of a half line |
| `produce` | To give it whole | Written by hand from memory | Written by hand or spelled with nothing shown | Every line in order, typed |

A face is a knowledge point's generator held to one item, so its problems, checkers, wrong answers and feedback are the ones the lessons use, and nothing is written twice. Each face belongs to the topic that teaches it: a character's `recognize` to its recognition batch, its `produce` to its writing batch, often a different grade. A word that two courses teach, as a native batch and a level of the language as a foreign one, is one item with a face from each, and a learner is asked from the topic they have learned. A generator that walks through its bank by seed asks an item at the seeds its place in the bank gives, which is how a face holds it to the item.

**Open items.** A face is **open** once its topic is learned, in a lesson or by a diagnostic; an item is open when any face is. By Heart teaches nothing: what is not yet taught is not asked.

The compiler lists the items in the compiled subject and rejects an item whose face names no knowledge point, or two items with one id. Each content package records its item ids beside its topic ids ([Content §7](content.md#7-the-compiler)).

## 3. Memory

Each open item has its own memory, apart from its topics'. Items are independent of one another, which is the case the Free Spaced Repetition Scheduler is made for ([FSRS](fsrs.md)); the reasons that keep it from topics, the knowledge graph and FIRe, do not hold here.

| Field | Meaning |
| :--- | :--- |
| `stability` | The days after which the chance of recall falls to 90% |
| `difficulty` | From 1 to 10 |
| `last` | When it was last asked and graded |
| `lapses` | How often it was forgotten after being held |

The chance of recall falls with time by FSRS's power curve; stability and difficulty are updated by FSRS-6's rules with its published default parameters (`recallWeights`), implemented in `libs/engine/src/recall.ts` as pure functions over time in days, fractions included. An item asked before is **due** when its chance of recall falls to `recallRetention`, and never within `recallMinGapHours` of its last grading, so that no item is graded twice in a day. An item never asked is **fresh**: it is not due, and enters a few at a time (§4).

**The grade** is read from the answer, never asked of the learner, as everywhere in the product:

| Answer | Grade |
| :--- | :--- |
| Wrong, or "I don't know" | Again |
| Right after a hint, or slower than the face's `recallSlowSeconds` | Hard |
| Right on `produce` within `recallFastSeconds` | Easy |
| Otherwise right | Good |

Only an item's first answer in a session is graded.

**The face asked** follows the memory: `recognize` while stability is under `recallRecognizeDays`, `recall` under `recallProduceDays`, `produce` after, each only if open; a harder face not yet open leaves the hardest open one. So an item is first met the easy way and is in the end asked whole, and a choice among four, which can be passed by elimination, is never what shows that an item is held.

These values come from FSRS's defaults and our judgment. Roadmap P10 fits them to real answers, and since the state is a fold over events, a change applies to every learner by replaying.

## 4. A session

A By Heart session is short, is always the learner's choice, and may be had at any time, beside the path: a learner who finished a course long ago may still open its words again, as one opens a word book years after school.

- **What it holds.** Up to `recallSessionItems` items, in this order:
  1. **Topics due for review.** For each topic the path would review now, the likeliest forgotten first, its open items, each asked from a face of that topic, those asked before first, while enough of them fit to review it in the room the due items leave: answered well, they review the topic (§5). Its new items count against the session's new ones, so a review never makes the due items wait or brings in more new ones than a session holds.
  2. **Due items,** the likeliest forgotten first.
  3. **New items,** up to `recallNewPerSession`, those lessons taught before those a diagnostic placed, in the order learned. There is no cap over a day: a learner may run session after session, and a learner placed past a thousand characters still meets them eight at a time.
- **A chosen set.** The learner may instead start a session over what the collection shows: a kind, a standing, the due items, or a search. It holds those items: the due ones, then the new ones, then the rest, the likeliest forgotten first, whether due or not.
- **Never twice in a day.** An item graded within `recallMinGapHours` is not asked, in either kind of session.
- **Beside a task.** Items of the topics of the task in progress are left out, as its questions ask them already. A task started while a session is in progress drops the items of its topics that the session has still to ask; the session goes on with the rest.
- **An answer.** The verdict comes at once, with the whole item: its picture, its recording played, its meaning and sentences, a character's stroke order, a line's neighbors. This is where the pictures and recordings already made are used, and where new ones go.
- **A miss.** An item answered wrongly comes back `recallRetryAfter` items later on another face, or at the end when fewer are left, up to `recallRetries` times, ungraded: the session ends with it said right, and the memory keeps the first answer.
- **A text** is one item. Its `recall` asks a few of its lines, its `produce` all of them; the grade is Again when under half are right, Hard when not all are.
- **The end.** How many items were first answered right, of those graded, the returns of a miss not counted; the reviews the session made, each with its XP; the missed items, each to open whole; and either another round, when items are still due or new, or when the next fall due. The headline says the day's keeping is done only when nothing is left to ask.

Nothing here is timed against the learner, and nothing is lost by stopping: the answers given are kept.

## 5. With the rest of the engine

- **Events.** A session ends as one `recall` event: each item, its face and its grade. Item memory is a fold over these events as topic memory is over the others ([Learning Engine §1](learning-engine.md#1-state-and-events)). A `recall` event changes no topic and earns no XP.
- **Reviews by By Heart.** XP belongs to learning, so By Heart earns it only by doing what the path would ask: reviewing a topic. When a session ends, each topic due for review in the course's scope whose items it asked from the topic's own faces is reviewed if the first answers cover at least `reviewQuestions` items and `recallReviewCover` of the topic's items, and at least `recallReviewPass` of them are right. The review is a `review` event marked as by By Heart, its answers those first answers, folded as any passed review: a repetition of the topic with its implicit credit, a quiz's follow-up done, a conditional placement held. It earns a review's XP. Short of that it is nothing: a miss is one item's lapse, which its own memory answers for, and the topic stays on the path as it was. A session blown off reviews nothing.
- **Beside the path.** By Heart is not among the tasks the engine offers, never precedes a lesson, is not quizzed or asked by a diagnostic, and no course's completion or promotion waits for it. The engine still chooses what is learned; By Heart only keeps it. One task and one By Heart session may be in progress at once, and neither ends the other.
- **What it costs.** Keeping every item is more work than reviewing batches, which sample, and the work earns nothing but the reviews it makes. That is the price of knowing each character rather than most of each batch, and why By Heart is the learner's choice.

## 6. Parameters

| Parameter | Value | Rationale |
| :--- | :--- | :--- |
| `recallRetention` | 0.85 | The low end of what FSRS recommends: at 0.9 a course's items are more than two sessions a day hold; at 0.85 they fit, and four answers in five are still right |
| `recallMinGapHours` | 12 | No item is graded twice in a day; a miss is mended within its session, ungraded |
| `recallNewPerSession` | 8 | About a lesson's items, so that new items do not crowd out due ones |
| `recallRecognizeDays`, `recallProduceDays` | 2, 21 | An item just met is recognized; one held three weeks is asked whole |
| `recallSlowSeconds`, `recallSlowProduceSeconds`, `recallFastSeconds` | 10, 25, 8 | A known item comes quickly; writing takes longer |
| `recallSessionItems` | 20 | About five minutes, and room for a batch of twelve with the due items |
| `recallRetryAfter`, `recallRetries` | 4, 2 | Far enough not to be an echo, near enough to mend |
| `recallReviewCover`, `recallReviewPass` | 0.5, 0.8 | Half of a batch is more than a review's three to five questions ask; four in five right is above a review's bar, as one item is easier than a review's question |

## 7. What the learner sees

A subject with items has a fourth page, **By Heart** (积累), beside Learn, Progress and Course ([Experience §3](experience.md#3-pages-of-a-subject)):

- how many items are due and how many are new, and a button to begin, or to go on with the session in progress;
- what has been gathered, by kind: characters, words, texts, each item lit by how firmly it is held, to open and look at whole, with its picture and recording, and when it is due, or that it is due now. A line says what each standing means: new is learned and not yet asked, kept is asked and coming back on schedule, held is stable for `recallProduceDays` or more and asked whole. The collection can be searched by an item or its reading, tone marks aside, and narrowed to the due items or one standing; it shows a few hundred items at first and more on request. A button practices what it shows, as a chosen set (§4);
- how many are held, and how many are due on each of the coming seven days, each day named;
- the recent sessions: when, how many items were first answered right, and the reviews each made.

On the web and on a desktop, By Heart is a page of the subject's own menu or sidebar, beside its other pages (⌘4 on a desktop), whenever the subject has items; Learn does not show it again. A phone's tab bar holds four, so there Learn shows By Heart as a section of its own after the path, marked optional, well apart from it under a heading of the path's size, whenever the subject has open items: its card, marked with a heart, offers the session in progress to go on with; or how many items are due and new, with a button to begin; or that everything is kept, and when the next item falls due. The phone opens the page from there and shows it with no tab bar.

The recently completed tasks do not list By Heart sessions, which are not tasks; they list the reviews By Heart made, marked as by By Heart, with their XP. A guardian sees the counts with the rest of the learner's progress.

## 8. Subjects

**Chinese.** Characters, one item each, with `recognize` and `recall` from the recognition batches and `produce` from the writing batches; the words and idioms of the native courses and the words of the levels; the recited texts. The standard's lists decide what is an item, as they decide the batches ([Chinese Curriculum](chinese-curriculum.md)).

**English.** The words of the level courses and of the native courses. No standard the subject follows lists texts to learn by heart, so it has none; rhymes may be added if one does.

**Resources.** Every Chinese word and character item plays a recording: a word said alone, a character the first word that uses it. Every English word card shows an American and a British phonetic spelling, each with its recording; the spellings come from [Word Atlas](https://github.com/designfuchen/word-atlas) where it has the word, and are otherwise made by one model and checked by a second, each recording its source. An English word card shows the word's picture once it is drawn; the concrete words after A1 and grade 3 get theirs batch by batch ([English Illustrations §8](english-illustrations.md#8-pictures-that-help-understanding)). Grades 1 and 2 hold 10 recited texts fewer than the standard asks, as nothing else their textbook asks to recite is a text of lines in the public domain ([Chinese Curriculum §18](chinese-curriculum.md)). Pictures for the native Chinese words are still to be decided, once the pictures now being drawn are done.

A recording may come from another vendor or voice than its neighbors; each records where it came from, so that a subject can be recorded again in one voice later. Texts are recited by typing: typing every line in order already shows that a text is held, so By Heart never asks one aloud.

## 9. Checks

`tools/simulate` runs students who use By Heart and who do not, and counts, beside what it counts already ([Field Notes §4](engine-field-notes.md#4-what-the-simulator-sees)): the reviews By Heart made and those the path still asked, the items kept and held, the most items due on a day, and what a learner should never meet here: an item asked that was never taught, and the same item graded twice in a day. It also counts the days whose due items were more than the day's sessions hold, which two sessions a day keep to a day now and then.
