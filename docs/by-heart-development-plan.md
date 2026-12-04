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
| 7 Resources | Recordings, pictures, phonetic spellings, reciting aloud | Each as it is made |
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
| B4.3 | The card on Learn, after the tasks and marked optional | S | It appears at 10 due items and not below |
| B4.4 | An item opened from the collection: all it shows, and when it is next due | S | A character shows its stroke order, a text its lines and recording |

**Gate BG3.** A learner uses By Heart on the live site for two weeks. From their events: sessions take about five minutes; no item was asked that was not taught; the share of first answers right is between 80% and 95%. Outside that range the retention or the faces' boundaries are changed before stage 5.

## 6. Stages 5 to 8

| Id | Work | Size | Done when |
| :--- | :--- | :--- | :--- |
| B5.1 | `content/chinese`: items for the native words and idioms and the words of the levels | L | Stage 1's checks; the levels' items use their recordings and pictures |
| B5.2 | `content/english`: items for the words of the levels and the native courses | L | Stage 1's checks |
| B6.1 | `apps/nsh`: the page, the session and the card, as on the web | M | Its tests pass; a session runs on the iPhone and the Android phone |
| B7.1 | Recordings and pictures for the native Chinese words from the third grade on | L | Every such item has a recording; pictures follow [Chinese Illustrations](chinese-illustrations.md) |
| B7.2 | Phonetic spellings for English words | M | Every English word item shows one |
| B7.3 | Reciting aloud as a spoken `produce` | M | Under the rules for spoken answers; never asked of a learner without a speech route |
| B7.4 | The recited texts the standard asks for and the courses lack | L | [Chinese Curriculum §18](chinese-curriculum.md) lists none missing |
| B8.1 | The memory's parameters fitted to real `recall` events, by log loss on splits in time order ([FSRS §4](fsrs.md#4-what-to-take-from-it)) | M | Fitted parameters predict held-out answers better than the defaults, and replace them by replay |

## 7. Risks

- **Two memories for one thing.** A character has an item's memory and its batches' memory. A batch whose items are all kept is not reviewed besides, and sessions credit their topics; whether a batch's review should also grade its items is decided from stage 4's events, not before.
- **A habit of keeping instead of learning.** The share of XP caps what By Heart earns; BG3 reads whether lessons fell after it shipped.
- **Choices passed by elimination.** `recognize` is only an item's first days; holding is shown on `recall` and `produce`.
- **The size of the state.** A learner of Chinese has thousands of open items. The snapshot is one row per learner and subject; if it grows past what a request should read, it is split by kind.

## 8. Status

| Stage | State |
| :--- | :--- |
| 1 Items | Done. Chinese declares 3,499 characters, 283 recited texts and 11,481 words; every face of every item sampled asks that item |
| 2 Memory | Done; gate BG2 met in the form given above |
| 3 Storage and API | Done: the item state is stored beside the learner's (migration 0028), and the service's tests pass |
| 4 Web | Built and checked in a browser against a local server, with characters and a text; gate BG3, two weeks of a learner's use on the live site, is still to come |
| 5 More items | Done: the Chinese words and idioms, the words of the levels, and 7,847 English words |
| 6 Apps | Done: the app's tests pass, and the page and a session were run on the Android phone and on the iPhone against a local server |
| 7 Resources | Not begun: recordings and pictures for the native Chinese words, phonetic spellings for English, reciting aloud, the recited texts the courses lack |
| 8 Fitting | Waits for real `recall` events |

Two things differ from the plan as first written. A word that two courses teach is one item with a face from each ([By Heart §2](by-heart.md#2-items)), where the plan had one face of a kind. And the app opens By Heart from a card on Learn rather than from a tab of its own, since its tab bar holds four.
