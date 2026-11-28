# Gaokao Chinese

> This is Great Academy's own outline. Its design is in the [Chinese curriculum](../chinese-curriculum.md) §8.5. [简体中文](chinese-gaokao.zh-CN.md).

- **Course:** `chinese-gaokao`, in the group Chinese Exams
- **Level:** The Chinese paper of China's university entrance examination, native speakers
- **Prerequisite(s):** [Chinese, Grade 9](chinese-grade-9.md)
- **Language of explanation:** Chinese
- **Size:** 13 units · 117 topics (12 new, all practice-only) · 316 knowledge points

## The Test

The paper's basis is level 4 of the academic quality of the senior standard. Its parts are the reading of modern texts, the reading of classical texts and poems with lines of recited texts written from memory, the use of language, and an essay; the papers of each year and region are to be checked before more exam topics are written. This course practises the parts judged by rules, idioms in context, lines of recited texts from their meaning, the words of classical Chinese, faulty sentences and rhetorical devices, and the choice questions on modern texts and classical poems, and the parts judged by a model against yes-or-no criteria, the short answers on modern texts and classical poems, the gaps filled and the sentences rewritten in the use of language, and the essay. Questions and texts of past papers are never copied: the recited texts are classical and in the public domain, and every passage, description, sentence and wrong answer is written for this subject.

## Aim

The course turns the two senior courses into test practice. It holds the units of [Chinese, Senior Required](chinese-hs-required.md) and [Chinese, Senior Selective Required](chinese-hs-selective.md), and then twelve exam topics at the level of the paper, which practise what grades 7 to 11 teach on items none of them asks, mixed as the paper mixes them rather than one set at a time. It teaches nothing new. Its own topics are practice-only: a lesson starts with practice, and the explanation appears only after a failed attempt. The topics it reuses keep their place in the graph, so a learner who has learned them in the grade courses is credited and moves on.

## Units

1 to 12. The units of [Chinese, Senior Required](chinese-hs-required.md) and [Chinese, Senior Selective Required](chinese-hs-selective.md), unchanged.

13. **Exam Practice**

- `gaokao-idioms` Gaokao: Idioms in Context (practice-only; after the last idiom set). 33 idioms the paper likes because they are misused, none taught before: (1) the right explanation among four, the three others what their characters seem to say; (2) the one sentence among four that uses its idiom rightly, the three others misusing theirs.
- `gaokao-recitation` Gaokao: Lines from Their Meaning (practice-only; after the last recited text). The lines of the recited texts of grades 7 to 11: (1) the line of a description of meaning among four lines of other texts, without the title; (2) the line written in characters, given its author, title and meaning.
- `gaokao-classical-words` Gaokao: Words of Classical Chinese (practice-only; after the last drill of classical Chinese). The meaning or use of a character in brackets in a classical sentence not met before, among four, the wrong ones its other senses or a modern word it resembles: (1) 25 sentences of fables and anecdotes; (2) 24 sentences of the histories.
- `gaokao-language` Gaokao: Use of Language (practice-only; after the last faulty-sentence and rhetoric topics). Sentences written for the subject at the level of the paper: (1) the one sentence without a fault among four, of 30 long sentences of the seven kinds of fault, mended; (2) the device of one of 30 sentences, among four it is easily taken for.
- `gaokao-language-writing` Gaokao: Writing in the Use of Language (practice-only; after the topic before). Answers written and judged by a model against three yes-or-no criteria each, on items written for the subject: (1) the sentences that fill the two or three gaps of a short passage, each within a limit of characters, fitting what comes before and after; (2) a sentence or passage rewritten as asked, such as a long sentence as several short ones, short ones as one, a passage pressed into one sentence, or a sentence imitated.
- `gaokao-informational-reading` Gaokao: Informational Texts (practice-only; after the last idiom set). Twenty arguments and expositions of about a thousand characters, written for the subject, each with four choice questions of four options: (1) what the passage says; (2) how it reasons.
- `gaokao-informational-answers` Gaokao: Short Answers on Informational Texts (practice-only; after the topic before). Two questions a passage answered in a few sentences, judged by a model: the points asked for, each drawn from the passage, set out concisely.
- `gaokao-literary-reading` Gaokao: Literary Texts (practice-only; after the last idiom set). Twenty short stories and literary essays written for the subject, asked as the informational texts are: (1) content and feeling; (2) craft.
- `gaokao-literary-answers` Gaokao: Short Answers on Literary Texts (practice-only; after the topic before). Two questions a passage answered in a few sentences, judged by a model: the technique named, its effect explained, and both tied to the words of the passage.
- `gaokao-poetry-reading` Gaokao: Classical Poems (practice-only; after the last recited text). Twenty poems and ci, none of them a recited text, asked as the modern texts are: (1) content and feeling; (2) craft.
- `gaokao-poetry-answers` Gaokao: Short Answers on Classical Poems (practice-only; after the topic before). Two questions a poem answered in a few sentences, judged by a model with the criteria of the literary texts: the technique named, its effect explained, and both tied to the words of the poem.
- `gaokao-essay` Gaokao: The Essay (practice-only). An essay of at least 800 characters on original material written in the manner of the paper, judged by a model: (1) an apt thesis and a well-organised whole; (2) an argument of substance.

## Simulated Students

`pnpm nx run simulate:simulate -- chinese-gaokao`, the mean of 20 runs of each student. A placed student already knows the course's foundations.

| Student | Finished | Days | Lessons | Failed lessons | Reviews | Reviews per topic | Quizzes | Passages |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| strong | 20/20 | 125.40 | 169.60 | 1.15 | 614.40 | 3.65 | 33.85 | 0.00 |
| typical | 20/20 | 145.45 | 182.20 | 13.75 | 691.00 | 4.10 | 30.80 | 0.00 |
| struggling | 20/20 | 198.35 | 253.45 | 85.00 | 976.90 | 5.80 | 30.10 | 0.00 |
| placed | 20/20 | 92.60 | 120.00 | 10.30 | 452.75 | 4.13 | 19.40 | 0.00 |
| struggling, placed | 20/20 | 130.15 | 164.20 | 54.50 | 626.00 | 5.70 | 19.35 | 0.00 |
