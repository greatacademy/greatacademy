# By Heart Development Plan

> English | [简体中文](by-heart-development-plan.zh-CN.md)

This document turns the design in [By Heart](by-heart.md) into milestones: what to build, in which files, how each is checked, and what lets the next begin. The design says what By Heart is; this says in what order it is built. It follows [Chinese Development Plan](chinese-development-plan.md) in form.

## 1. How the Work Is Organized

| Stage | Delivers | Ends at |
| :--- | :--- | :--- |
| 1 Items | Items in the content model and the compiler; the items of Chinese characters and recited texts | Gate BG1 |
| 2 Memory | Item memory, grades, sessions, the `recall` event, credit and XP in the engine; the simulator | Gate BG2 |
| 3 Storage and API | Item state stored and replayed; the service and the session runner | Its tests |
| 4 Web | The By Heart page, the session, the card on Learn | Gate BG3 |
| 5 More items | Chinese words and idioms, the words of the levels, English words | Each meets stage 1's checks |
| 6 Apps | The same page and session in the Native Shell app | Its tests, and a run on the phones |
| 7 Resources | Recordings, phonetic spellings, British recordings, the missing recited texts | Each as it is made |
| 8 Fitting | The memory's parameters fitted to real answers | Roadmap P10 |

```text
B1 items ─► BG1 ─► B2 memory ─► BG2 ─► B3 storage, API ─► B4 web ─► BG3 ─┬─► B5 more items
                                                                         ├─► B6 apps
                                                                         └─► B7 resources ─► B8 fitting
```

**Rules for every milestone.**

- Topics behave as before: no topic's lessons, quizzes or diagnostic change, and mathematics is untouched. The changes to topics are those of [By Heart §5](by-heart.md#5-with-the-rest-of-the-engine), the implicit credit and the reviews By Heart stands in for, and they are measured in the simulator before they ship (BG2).
- The core stays subject-agnostic: `libs/content` and `libs/engine` know items and faces, never characters or poems.
- Nothing is written twice: a face is a knowledge point's generator held to one item.
- Published item ids never change, as topic ids.
- Work is sized as elsewhere: **S** a few commits in one package, **M** several packages, **L** a large body of content or a new input.
- Each milestone updates the documents it changes, in both languages; a finished stage updates [Roadmap](roadmap.md).

## 2. Stage 1: Items

| Id | Work | Size | Done when |
| :--- | :--- | :--- | :--- |
| B1.1 | `libs/content`: `ItemDef` (id, kind, faces, what it shows), `SubjectDef.items`, the compiled index by id and by topic; the compiler rejects a face naming no knowledge point and a repeated id | S | Compiler tests cover both rejections; a subject without items compiles as before |
| B1.2 | `libs/content`: a generator may be held to one item, so that a face's problem asks that item and no other of its batch | M | For every face of a sample of items, 50 seeds give a problem about that item, with its wrong answers listed |
| B1.3 | `content/chinese`: items for the characters, `recognize` and `recall` from the recognition batches and `produce` from the writing batches | M | Every character of the native grades is one item; every face passes B1.2's check |
| B1.4 | `content/chinese`: items for the recited texts, with `recall` over lines and `produce` over the whole text | M | 283 items; a text's `produce` asks each of its lines once, in order |
| B1.5 | `tools/audit`: item ids recorded beside topic ids and checked by the package's tests | S | A changed or removed item id fails the test |

**Gate BG1.** The items compile, every face of every item yields a sound problem, and their ids are recorded.

## 3. Stage 2: Memory

| Id | Work | Size | Done when |
| :--- | :--- | :--- | :--- |
| B2.1 | `libs/engine/src/recall.ts`: the forgetting curve, the stability and difficulty updates of FSRS-6 with its default parameters, as pure functions | M | Tests against values worked out from the formulas and weights of the reference implementation's source, apart from this code, to four places |
| B2.2 | Grades from answers; which face is asked; open and due items | S | Unit tests for each row of the grade table and each boundary of the faces |
| B2.3 | The session plan: due items, the likeliest forgotten first; a miss returning on another face, ungraded; a text's lines | M | Tests with explicit times and seeds; no item is graded twice in a session |
| B2.4 | The `recall` event, the item state as a fold over events, implicit credit to topics, XP and its share, blown-off sessions | M | Replaying a log gives the same item state; a session's credit and XP match the design's rules |
| B2.5 | `tools/simulate`: students who use By Heart and who do not; the counts of [By Heart §9](by-heart.md#9-checks) | M | The counts are reported, and the tests hold the two "never" counts at 0 |

**Gate BG2.** On Chinese grade 1, a simulated student with two sessions a day is asked nothing untaught and nothing twice in a day, keeps every item of the course, has a third fewer reviews of batches, and meets more due items than the sessions hold on a day now and then at most. *Met, with what the first form of the gate got wrong recorded:* it asked that the course finish no later and that one session a day hold everything due. Neither is so, and neither can be: keeping each item is more work than sampling batches ([By Heart §5](by-heart.md#5-with-the-rest-of-the-engine)). The first simulation also showed the credit of a few items at a time saving almost no reviews, which is why a topic whose items are all kept is no longer reviewed besides, and the retention aimed at fell from 0.9 to 0.85.

## 4. Stage 3: Storage and API

| Id | Work | Size | Done when |
| :--- | :--- | :--- | :--- |
| B3.1 | `libs/db`: the item state stored beside the learner state, one snapshot per learner and subject, rebuilt by replay; a migration | M | Repository tests on PGlite; a snapshot equals the replay of its events |
| B3.2 | `libs/proto`, `libs/api`: the summary of By Heart (due, held, the week ahead), the collection by kind, one item to look at, and a session's start, answers and end | M | Service tests: a learner sees only open items; a session interrupted and resumed keeps its answers |
| B3.3 | The session runner serves a face's problem as it serves a review's, with the item's picture and recordings in the feedback | S | The feedback of a character, a word and a text each carries what the design lists |
| B3.4 | Guardians: the counts in the learner's progress; the admin console's content reports accept a report from a By Heart step | S | A guardian's read passes its test; a report names the item and the face |

## 5. Stage 4: Web

| Id | Work | Size | Done when |
| :--- | :--- | :--- | :--- |
| B4.1 | `apps/web`: the By Heart page of a subject with items, in both locales | M | The page shows due, held and the week ahead, and the collection by kind |
| B4.2 | The session: one item at a time, the verdict with the whole item, the recording played, the retry of a miss, the end | M | A session of characters, words and texts runs to its end in the browser |
| B4.3 | The card on Learn, after the tasks and marked optional | S | It appears at 10 due items, or 8 new ones a session would hold, and not below |
| B4.4 | An item opened from the collection: all it shows, and when it is next due | S | A character shows its stroke order, a text its lines and recording |

**Gate BG3.** A learner uses By Heart on the live site for two weeks. From their events: sessions take about five minutes; no item was asked that was not taught; the share of first answers right is between 80% and 95%. Outside that range the retention or the faces' boundaries are changed before stage 5.

## 6. Stages 5 to 8

| Id | Work | Size | Done when |
| :--- | :--- | :--- | :--- |
| B5.1 | `content/chinese`: items for the native words and idioms and the words of the levels | L | Stage 1's checks; the levels' items use their recordings and pictures |
| B5.2 | `content/english`: items for the words of the levels and the native courses | L | Stage 1's checks |
| B6.1 | `apps/nsh`: the page, the session and the card, as on the web | M | Its tests pass; a session runs on the iPhone and the Android phone |
| B7.1 | `content/chinese`: recordings for the native words and idioms and for characters. 44 recordings already made for listening problems are given to the items that lack them; `tools/audio` makes the other 347 words and idioms, all from the third grade on (about 11 minutes), and the word each character item reads, 1,356 not yet made (about 42 minutes), in the subject's Azure voice | S | A test finds a recording on every Chinese word and character item |
| B7.2 | `libs/content` and `content/english`: an item card shows a reading and a recording per accent, American and British. The spellings of the 5,402 words that [Word Atlas](https://github.com/designfuchen/word-atlas) shares are taken from it (CC BY 4.0, credited in `content/english/SOURCES.md`); the other 4,781 (phrases, inflected forms, American spellings, the words it leaves out) are made by one model in the same form and checked by a second; each of the 80 words read two ways has a spelling per meaning. A data file records where each spelling came from | M | A test finds both spellings on every English word item; the second model accepts each made spelling; [Content](content.md) describes the card |
| B7.3 | After B7.2, British recordings of English words: the 5,402 recordings of Word Atlas (ElevenLabs, voice Alice) for its words, and an Azure en-GB voice for the other 4,781 (one to two hours). A list records each recording's vendor and voice, so that the subject can be recorded again in one voice later. The web and the app play either accent | M | Every English word item that has an American recording has a British one; the list names the source of each |
| B7.4 | `content/chinese`: the 43 recited texts the standard asks for and the courses lack, all in primary school: 23 for grades 1 and 2, 11 for grades 3 and 4, 9 for grades 5 and 6. Each is a text the unified textbook of its grade asks to recite and in the public domain, chosen once the textbook's own list is checked; each is a topic like the others, with its item and its recording (8 to 13 minutes in all) | L | [Chinese Curriculum §18](chinese-curriculum.md) lists none missing; the new ids are in `published-ids.txt` |
| B8.1 | The memory's parameters fitted to real `recall` events, by log loss on splits in time order ([FSRS §4](fsrs.md#4-what-to-take-from-it)) | M | Fitted parameters predict held-out answers better than the defaults, and replace them by replay |

## 7. Risks

- **Two memories for one thing.** A character has an item's memory and its batches' memory. A batch whose items are all kept is not reviewed besides, and sessions credit their topics; whether a batch's review should also grade its items is decided from stage 4's events, not before.
- **A habit of keeping instead of learning.** The share of XP caps what By Heart earns; BG3 reads whether lessons fell after it shipped.
- **Choices passed by elimination.** `recognize` is only an item's first days; holding is shown on `recall` and `produce`.
- **The size of the state.** A learner of Chinese has thousands of open items. The snapshot is one row per learner and subject; if it grows past what a request should read, it is split by kind.

## 8. Status

| Stage | State |
| :--- | :--- |
| 1 Items | Done. Chinese declares 3,499 characters, 283 recited texts (316 since B7.4) and 11,481 words; every face of every item sampled asks that item |
| 2 Memory | Done; gate BG2 met in the form given above |
| 3 Storage and API | Done: the item state is stored beside the learner's (migration 0028), and the service's tests pass |
| 4 Web | Built and checked in a browser against a local server, with characters and a text; gate BG3, two weeks of a learner's use on the live site, is still to come |
| 5 More items | Done: the Chinese words and idioms, the words of the levels, and 10,183 English words |
| 6 Apps | Done: the app's tests pass, and the page and a session were run on the Android phone and on the iPhone against a local server |
| 7 Resources | B7.1 to B7.3 done: a recording on every Chinese word and character item, and two readings and recordings on every English word. B7.4 adds 33 of the 43 texts; grades 1 and 2 stay 10 short, since nothing else their textbook asks to recite is a text of lines in the public domain. Pictures for the native Chinese words are decided once the pictures now being drawn are done |
| 8 Fitting | Waits for real `recall` events |

Three things differ from the plan as first written. A word that two courses teach is one item with a face from each ([By Heart §2](by-heart.md#2-items)), where the plan had one face of a kind. The app opens By Heart from Learn rather than from a tab of its own, since its tab bar holds four. And By Heart was redesigned after it shipped ([By Heart §4, §5](by-heart.md#5-with-the-rest-of-the-engine)): it no longer credits topics, keeps them from review or earns XP of its own; it reviews a topic due for review when its answers cover the topic's items well, which earns the review's XP; it runs beside a task; and it has no daily cap on new items. The credit, the kept topics and the share of XP of B2.4, and the third fewer reviews of BG2, are of the first design.
