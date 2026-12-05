import type { CriterionDraft } from "@ga/content";

/** EXAM_CRITERIA are the criteria of the writing topics of the exam courses (IELTS, TOEFL, Cambridge, Gaokao, Zhongkao, CET), with starting questions to be calibrated. */
export const EXAM_CRITERIA: readonly CriterionDraft[] = [
  // IELTS Writing Task 1: a report on a table or chart.
  {
    id: "ielts-t1-overview",
    version: "1",
    question:
      "Does the response include an overview: a sentence or two that states the main trends, the biggest differences or the most important features of the data, rather than only listing figures?",
    quoteWhenMet: true,
  },
  {
    id: "ielts-t1-key-features",
    version: "1",
    question:
      "Does the response report the key features of the data with figures that match the data given in the task, without misreading any number it mentions?",
    quoteWhenMet: false,
  },
  {
    id: "ielts-t1-comparisons",
    version: "1",
    question:
      "Does the response compare figures where the data invites it, such as the largest and smallest or two years, rather than describing each figure on its own?",
    quoteWhenMet: true,
  },
  {
    id: "ielts-t1-objective",
    version: "1",
    question:
      "Does the response report only what the data shows, without giving the writer's opinions or reasons for the figures that the task does not provide?",
    quoteWhenMet: false,
  },
  // IELTS Writing Task 2: an essay.
  {
    id: "ielts-t2-all-parts",
    version: "1",
    question:
      "Does the essay answer every part of the question, such as both views when it asks to discuss both, or both the causes and the solutions when it asks for both?",
    quoteWhenMet: false,
  },
  {
    id: "ielts-t2-position",
    version: "1",
    question:
      "Does the essay present a clear position on the question, in the introduction or early in the essay, and keep the same position to the end?",
    quoteWhenMet: true,
  },
  {
    id: "ielts-t2-developed",
    version: "1",
    question:
      "Is each main idea of the essay explained and supported with a reason, an example or a consequence, rather than only stated or listed?",
    quoteWhenMet: false,
  },
  // IELTS: both tasks.
  {
    id: "ielts-organized",
    version: "1",
    question:
      "Is the response organized in paragraphs, each with one central point, with ideas linked by appropriate linking words and references so that a reader can follow it?",
    quoteWhenMet: false,
  },
  // IELTS at bands 7 to 8: the range the public band descriptors ask of lexical resource and of grammar.
  {
    id: "ielts-lexical-range",
    version: "1",
    question:
      "Does the response use a range of vocabulary that lets the writer say things precisely, including some less common words and phrases used in natural combinations and a suitable style, rather than repeating the same general words?",
    quoteWhenMet: true,
  },
  {
    id: "ielts-grammatical-range",
    version: "1",
    question:
      "Does the response use a variety of complex structures, such as subordinate and relative clauses, conditionals, passives and participle phrases, with most of its sentences free of grammatical errors?",
    quoteWhenMet: true,
  },
  // Zhongkao writing: a short text of about 80 words on points given in the task.
  {
    id: "zhongkao-points",
    version: "1",
    question: "Does the text cover every point the task lists, each with at least a sentence that gives a detail, an example or a reason?",
    quoteWhenMet: false,
  },
  {
    id: "zhongkao-clear",
    version: "1",
    question:
      "Is the text easy to follow: it begins by saying what it is about, links its sentences with words such as first, also, but and because, uses the tense the subject needs, and ends with a closing sentence?",
    quoteWhenMet: true,
  },
  // CET translation: a Chinese passage put into English.
  {
    id: "cet-translation-meaning",
    version: "1",
    question:
      "Does the translation give the meaning of every sentence of the Chinese passage, leaving nothing out and adding nothing, with terms that have no English equivalent explained in plain words?",
    quoteWhenMet: false,
  },
  {
    id: "cet-translation-language",
    version: "1",
    question:
      "Is the translation written in correct, natural English, with a subject and a verb in the right tense in every sentence, long Chinese sentences split or joined as English needs, and few errors of grammar or word choice?",
    quoteWhenMet: true,
  },
  // CET writing: a short essay on a given subject.
  {
    id: "cet-essay-task",
    version: "1",
    question:
      "Does the essay answer the task as set, state a clear view, and support each of its points with an example or a reason, in an opening, a body and a conclusion?",
    quoteWhenMet: false,
  },
  {
    id: "cet-essay-language",
    version: "1",
    question:
      "Is the essay written in clear English, with its ideas linked by suitable connecting words, a range of sentence patterns, and few errors of grammar, word choice or spelling?",
    quoteWhenMet: true,
  },
  // TOEFL Writing: an email.
  {
    id: "toefl-email-all-tasks",
    version: "1",
    question:
      "Does the email do each of the things that the task lists, with enough detail for the reader to understand or act on each one, rather than leaving one out or only mentioning it?",
    quoteWhenMet: false,
  },
  {
    id: "toefl-email-register",
    version: "1",
    question:
      "Does the email suit the person it is written to, polite and suitably formal for a professor or an office and friendly for a classmate, with a fitting greeting and closing?",
    quoteWhenMet: true,
  },
  {
    id: "toefl-email-clear",
    version: "1",
    question:
      "Does the email make its purpose clear near the beginning, and is it organized so that the reader can find each point and knows what the writer wants?",
    quoteWhenMet: false,
  },
  // TOEFL Writing: a post to an academic discussion.
  {
    id: "toefl-discussion-opinion",
    version: "1",
    question: "Does the post answer the professor's question with a clear opinion that a reader can identify?",
    quoteWhenMet: true,
  },
  {
    id: "toefl-discussion-support",
    version: "1",
    question: "Is the opinion supported with at least one reason, example or explanation that is developed, rather than only stated?",
    quoteWhenMet: false,
  },
  {
    id: "toefl-discussion-contribution",
    version: "1",
    question:
      "Does the post add something of its own to the discussion, such as a new reason, an example or a response to a point that a classmate made, rather than only repeating what the classmates said?",
    quoteWhenMet: true,
  },
  // Cambridge B2 First Writing Part 1: the essay.
  {
    id: "fce-essay-notes",
    version: "1",
    question:
      "Does the essay discuss both notes given in the task and add a third idea of the writer's own that the notes do not mention, each with at least a reason or an example?",
    quoteWhenMet: false,
  },
  {
    id: "fce-essay-answer",
    version: "1",
    question:
      "Does the essay answer the question with a clear point of view, stated in the introduction or the conclusion and kept the same throughout?",
    quoteWhenMet: true,
  },
  // Cambridge B2 First Writing Part 2: an article, an email or letter, a report or a review.
  {
    id: "fce-part2-content",
    version: "1",
    question:
      "Does the text do everything the task asks, covering each of the points or questions it lists with enough detail for the reader?",
    quoteWhenMet: false,
  },
  {
    id: "fce-part2-form",
    version: "1",
    question:
      "Is the text written in the form the task asks for: an article with a title that interests its readers, an email or letter with a greeting and a closing, a report with headings and recommendations, or a review that describes, judges and recommends?",
    quoteWhenMet: true,
  },
  {
    id: "fce-register",
    version: "1",
    question:
      "Does the language suit the reader throughout: friendly and informal for a friend or the readers of a magazine, and polite and neutral or formal for a teacher, a manager or an organization?",
    quoteWhenMet: true,
  },
  // Cambridge B2 First Writing: both parts.
  {
    id: "fce-organized",
    version: "1",
    question:
      "Is the text organized in paragraphs, each with a clear purpose, with linking words and references that connect the ideas so that a reader can follow it?",
    quoteWhenMet: false,
  },
  // Gaokao practical writing: an email, a notice, an invitation or a letter of about 80 words.
  {
    id: "gaokao-practical-points",
    version: "1",
    question:
      "Does the text cover every point the task lists, each clearly enough for the reader to act on, without adding long parts the task does not ask for?",
    quoteWhenMet: false,
  },
  {
    id: "gaokao-practical-form",
    version: "1",
    question:
      "Is the text in the form and tone the task asks for: a letter or email with a greeting, a reason for writing and a closing with the name given in the task; a notice with a title and the facts its readers need; polite to a teacher or a stranger and friendly to a friend?",
    quoteWhenMet: true,
  },
  // Gaokao continuation writing: two paragraphs that continue a story, each beginning with a given sentence.
  {
    id: "gaokao-continuation-plot",
    version: "1",
    question:
      "Do the two paragraphs continue the story in a way that follows from it: each picks up from the sentence given to begin it, the characters act as the story has shown them, and the story reaches an ending?",
    quoteWhenMet: false,
  },
  {
    id: "gaokao-continuation-detail",
    version: "1",
    question:
      "Does the continuation show what happens through actions, feelings and a few words spoken by the characters, rather than only telling the events in short general sentences?",
    quoteWhenMet: true,
  },
  // Cambridge A2 Key Writing Part 6: a short email or note of 25 words or more on three points.
  {
    id: "key-message-points",
    version: "1",
    question:
      "Does the message deal with all three points that the task lists, each clearly enough for the reader to understand what the writer means?",
    quoteWhenMet: false,
  },
  // Cambridge A2 Key Writing Part 7: a story of 35 words or more about three pictures.
  {
    id: "key-story-pictures",
    version: "1",
    question:
      "Does the story tell what happens in all three pictures, in their order, so that the events connect as one story rather than three separate descriptions?",
    quoteWhenMet: false,
  },
  // Cambridge A2 Key Writing: both parts.
  {
    id: "key-clear",
    version: "1",
    question:
      "Is the text easy to understand, written in simple sentences joined with words such as and, but, because, so and then, with only small mistakes that do not stop the reader understanding it?",
    quoteWhenMet: true,
  },
  // Cambridge B1 Preliminary Writing Part 1: an email of about 100 words that answers four notes.
  {
    id: "pet-email-notes",
    version: "1",
    question:
      "Does the email deal with all four notes that the task lists, each with enough detail that the reader learns what the note asks for, such as a day when the note says to say when?",
    quoteWhenMet: false,
  },
  // Cambridge B1 Preliminary Writing Part 2: an article or a story of about 100 words.
  {
    id: "pet-part2-task",
    version: "1",
    question:
      "If the task is an article, does the response answer every question of the announcement for its readers; if it is a story, does it begin with the given sentence and go on from it to an ending?",
    quoteWhenMet: false,
  },
  // Cambridge B1 Preliminary Writing: both parts.
  {
    id: "pet-organized",
    version: "1",
    question:
      "Is the text organized in paragraphs or clear stages, with ideas joined by linking words such as because, however, then and in the end, and with mistakes that do not stop the reader understanding it?",
    quoteWhenMet: true,
  },
  // Cambridge C1 Advanced Writing Part 1: an essay of 220 to 260 words on two of three points.
  {
    id: "cae-essay-points",
    version: "1",
    question:
      "Does the essay discuss exactly two of the three points in the notes, each developed with reasons or examples, and say which of the two is more important or more effective, with a reason for that choice?",
    quoteWhenMet: false,
  },
  // Cambridge C1 Advanced Writing Part 2: a letter or email, a proposal, a report or a review.
  {
    id: "cae-part2-task",
    version: "1",
    question:
      "Does the text do everything the task asks, covering each of its points in enough depth, in the form it asks for: a letter or email with a greeting, a purpose and a closing; a proposal or report with a title, headings and recommendations; a review that describes, evaluates and recommends?",
    quoteWhenMet: false,
  },
  // Cambridge C1 Advanced Writing: both parts.
  {
    id: "cae-register-and-range",
    version: "1",
    question:
      "Is the register right for the reader throughout, and does the writer use a range of vocabulary and structures, such as precise words, varied sentence openings and complex sentences, rather than repeating simple ones?",
    quoteWhenMet: true,
  },
  {
    id: "cae-organized",
    version: "1",
    question:
      "Is the text organized in paragraphs with a clear purpose each, linked by a variety of cohesive devices, such as referring words, linking phrases and topic sentences, so that the argument or description flows?",
    quoteWhenMet: false,
  },
];
