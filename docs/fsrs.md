# FSRS: Study Notes for Great Academy

> **Source:** [The Algorithm](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm), the wiki of open-spaced-repetition, read on 2026-12-03 through a summary of the page, not line by line. It covers FSRS-7, the latest, back to v0.
>
> **Purpose:** Record what the Free Spaced Repetition Scheduler does, how it differs from the memory model of our engine ([Learning Engine §2](learning-engine.md#2-memory)), and what to take from it when the engine's parameters are fitted to real answers (Roadmap P10). Nothing here is adopted yet. Everything is paraphrased; consult the page for the formulas' exact form. Chinese version: [fsrs.zh-CN.md](fsrs.zh-CN.md).

## 1. What FSRS is

FSRS is the scheduler of flashcard programs such as Anki. It answers one question, when to show a card again, and nothing about what to learn next. Each card carries three numbers:

| Variable | Meaning |
| :--- | :--- |
| **R**, retrievability | The probability the card is recalled now |
| **S**, stability | The interval after which R falls to 90% |
| **D**, difficulty | From 1 to 10 |

After each review the learner rates their recall as Again, Hard, Good or Easy, S and D are updated, and the next interval is the time at which R will fall to the retention the user wants, 90% by default.

## 2. The model

- **Forgetting curve.** A power function of time over stability, not an exponential: in FSRS-4.5, `R(t) = (1 + (19/81) · t/S)^(−0.5)`. From FSRS-6 the exponent is fitted. FSRS-7 blends a short-term and a long-term curve, each with its own stability, so that reviews hours apart and reviews months apart are one model.
- **Stability after a recalled review** grows by a factor that is at least 1 and is smaller the harder the card (larger D), the more stable it already is (larger S, so growth saturates) and the less it had been forgotten (larger R at the review). A Hard rating lowers the factor and an Easy one raises it.
- **Stability after a lapse** has its own formula and never exceeds the stability before.
- **Difficulty** moves with each rating, less as it nears 10, and reverts a little toward a default at every review, so that one bad day does not mark a card as hard for good.
- **Same-day reviews.** Before FSRS-7 they had a separate, small update; FSRS-7's short-term stability models them directly. Repeating a card within a day adds little to long-term memory.
- **Parameters.** 17 in FSRS-4.5, 21 in FSRS-6, 34 in FSRS-7, with defaults fitted to Anki users' reviews. A user's own are fitted by minimizing the log loss of predicted recall against what happened, evaluated on splits in time order. The page claims a lower log loss for each version than the one before on its benchmark, and gives no figures against SM-2.

## 3. Against our engine

| | Our engine | FSRS |
| :--- | :--- | :--- |
| Forgetting curve | Exponential, `2^(−t / interval)` | Power function with a fitted exponent |
| Growth of the interval | × 2.5 per repetition, scaled by the learner's speed on the topic | Depends on difficulty, stability and retrievability at the review |
| When a review is due | Memory at 0.5, a scale of the model and not a measured chance of recall | A chosen retention, 90% by default, on a curve fitted to recall |
| After a failure | One repetition less | A separate stability after a lapse |
| Difficulty | A speed per learner and topic, 0.5 to 1.5 | A difficulty per card, 1 to 10, with mean reversion |
| Where the numbers come from | The book and our judgment | Fitted to reviews |
| Several repetitions in a day | Not told apart | Their own component (FSRS-7) |
| Related items | A repetition of a topic is a fraction of one for the topics it encompasses (FIRe) | Cards are independent |
| The answer | Judged: three to five questions, right or wrong, timed | The learner's own rating, one of four |

## 4. What to take from it

1. **The growth of an interval should not be a constant.** Slower for hard topics, slower as stability grows, greater when the topic was nearly forgotten. We have only the last, as the discount for early repetitions.
2. **A power-law forgetting curve**, which every version of FSRS keeps because it fits recall better than an exponential.
3. **A retrievability that is a real probability.** With it the engine can say how likely a learner is to answer now, which a quiz's difficulty and the time of a review could both be set from, and the retention aimed at becomes a choice per subject or per learner.
4. **The method of fitting.** Log loss of predicted against observed recall, on splits in time order, is how P10 should judge any memory model, ours included.
5. **Same-day repetitions count for little.** This bears on a lesson coming back several times in a day ([Field Notes §3](engine-field-notes.md#3-what-the-changes-leave-open)).

## 5. What does not carry over

- **Independence.** FSRS has no knowledge graph. Our efficiency comes from FIRe, where a repetition of an advanced topic is a partial repetition of the topics below it. An FSRS-like update would have to accept a fraction of a review, credit and penalty both, and the page has no answer for that; it is ours to design.
- **Ratings.** We judge answers and do not ask the learner how it felt. A review's outcome (how many right of how many, how fast, whether the reference was opened) would have to be mapped to something like a rating.
- **Data.** Thirty-four parameters need many reviews to fit. With few learners they would fit noise, and the defaults were fitted to flashcards, not to solving problems.
- **Scope.** FSRS says nothing of placement, prerequisites, remediation or the choice of tasks, which is where learners have met the engine's faults ([Field Notes](engine-field-notes.md)).

## 6. When and how

Not before there are enough real reviews to compare models. Then, offline and in the simulator: the engine's model as it is against one with stability and difficulty in FSRS's manner that keeps FIRe's fractions, judged by log loss on real answers and by what the simulator counts. Start from the structure of FSRS-4.5 or FSRS-6, which have fewer parameters, not FSRS-7. The engine is event-sourced ([Learning Engine §1](learning-engine.md#1-state-and-events)), so a change of memory model is a replay of the events and loses nothing; there is no cost in waiting.
