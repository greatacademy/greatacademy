import { type CriterionSpec, judgedBy } from "@ga/content";

/**
 * TALK_CRITERIA are the criteria of the native talks, one set for each standard of presenting, from describing with
 * details in grade 1 (CCSS SL.1.4) to presenting a perspective and using digital media in grades 11 and 12 (SL.11-12.4,
 * SL.11-12.5) (docs/english-curriculum.md §9.1). A talk is judged from what speech recognition heard, on what it says
 * and how it is built: grammar counts only where it stops the talk from being understood. The talk judge answers them.
 */
export const TALK_CRITERIA: readonly CriterionSpec[] = judgedBy("talk", [
  // Grade 1, SL.1.4: describe people, places, things and events with relevant details, expressing ideas and feelings.
  {
    id: "talk-g1-names",
    version: "1",
    question: "Does the talk say which person, place, thing or event it describes?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g1-details",
    version: "1",
    question: "Does the talk give at least two details about it, such as how it looks, sounds, feels or what it does?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g1-feeling",
    version: "1",
    question: "Does the talk say how the speaker feels about it or what they think of it?",
    quoteWhenMet: true,
  },
  // Grade 2, SL.2.4: recount an experience with appropriate facts and relevant, descriptive details, in coherent sentences.
  {
    id: "talk-g2-experience",
    version: "1",
    question: "Does the talk tell about one experience of the speaker's, saying what happened?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g2-order",
    version: "1",
    question: "Are the events told in the order they happened, so that a listener can follow them?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g2-details",
    version: "1",
    question: "Does the talk give descriptive details, such as who was there, where it was, or what something looked or sounded like?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g2-ending",
    version: "1",
    question: "Does the talk end by saying how the experience ended or how the speaker felt about it?",
    quoteWhenMet: true,
  },
  // Grade 3, SL.3.4: report on a topic or text with appropriate facts and relevant, descriptive details.
  { id: "talk-g3-topic", version: "1", question: "Does the talk name its topic near the start?", quoteWhenMet: true },
  {
    id: "talk-g3-facts",
    version: "1",
    question: "Does the talk give at least three facts about the topic, true to the notes it was given?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g3-details",
    version: "1",
    question: "Does the talk add a detail or an example that explains at least one of its facts?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g3-close",
    version: "1",
    question: "Does the talk end with a closing sentence about the topic as a whole?",
    quoteWhenMet: true,
  },
  // Grade 4, SL.4.4: report in an organized manner, with facts and details that support main ideas.
  { id: "talk-g4-main-idea", version: "1", question: "Does the talk state its main idea near the start?", quoteWhenMet: true },
  {
    id: "talk-g4-organized",
    version: "1",
    question: "Is the talk organized in parts a listener can follow, one point at a time, with words that move from one part to the next?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g4-support",
    version: "1",
    question: "Is each point supported by a fact or a descriptive detail, true to the notes the talk was given?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g4-conclusion",
    version: "1",
    question: "Does the talk end with a conclusion that comes back to the main idea?",
    quoteWhenMet: true,
  },
  // Grade 5, SL.5.4: present an opinion, sequencing ideas logically, with facts and details that support it.
  { id: "talk-g5-opinion", version: "1", question: "Does the talk state an opinion clearly near the start?", quoteWhenMet: true },
  {
    id: "talk-g5-reasons",
    version: "1",
    question: "Does the talk give at least two different reasons for the opinion, each supported by a fact or a detail?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g5-sequence",
    version: "1",
    question:
      "Are the reasons given one after another in a logical order, linked by words or phrases such as for example, also or in addition?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g5-conclusion",
    version: "1",
    question: "Does the talk end with a conclusion that states the opinion again?",
    quoteWhenMet: true,
  },
  // Grade 6, SL.6.4: present claims and findings, sequencing ideas logically, with pertinent descriptions, facts and details.
  {
    id: "talk-g6-claim",
    version: "1",
    question: "Does the talk state a claim or a finding clearly near the start?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g6-evidence",
    version: "1",
    question: "Is the claim supported by pertinent facts, descriptions or details, true to the notes the talk was given?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g6-sequence",
    version: "1",
    question: "Are the ideas sequenced logically, so that each part builds on the one before?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g6-conclusion",
    version: "1",
    question: "Does the talk end with a conclusion that follows from what it presented?",
    quoteWhenMet: true,
  },
  // Grade 7, SL.7.4: present claims, emphasizing salient points in a focused, coherent manner with pertinent facts and examples.
  {
    id: "talk-g7-claim",
    version: "1",
    question: "Does the speech state a clear claim that it tries to persuade listeners to accept?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g7-salient",
    version: "1",
    question: "Does the speech make its most important points stand out, each with a pertinent fact, detail or example?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g7-focused",
    version: "1",
    question: "Does every part of the speech serve its claim, with nothing that wanders away from it?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g7-conclusion",
    version: "1",
    question: "Does the speech end by bringing listeners back to its claim, such as by asking them to agree or to act?",
    quoteWhenMet: true,
  },
  // Grade 8, SL.8.4: present claims with relevant evidence, sound valid reasoning and well-chosen details.
  { id: "talk-g8-claim", version: "1", question: "Does the talk state a clear claim near the start?", quoteWhenMet: true },
  {
    id: "talk-g8-evidence",
    version: "1",
    question: "Does the talk support the claim with relevant evidence, true to the notes it was given?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g8-reasoning",
    version: "1",
    question: "Does the talk explain how its evidence supports the claim, with reasoning that holds together?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g8-conclusion",
    version: "1",
    question: "Does the talk end with a conclusion that follows from its argument?",
    quoteWhenMet: true,
  },
  // Grades 9 and 10, SL.9-10.4: present findings and evidence clearly, concisely and logically, suited to purpose and audience.
  {
    id: "talk-g10-findings",
    version: "1",
    question: "Does the talk state its findings clearly near the start?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g10-evidence",
    version: "1",
    question: "Is each finding supported by evidence from the notes, such as a fact, a figure or a source named?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g10-reasoning",
    version: "1",
    question: "Can a listener follow the line of reasoning from the evidence to the findings?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g10-audience",
    version: "1",
    question: "Are the organization and style of the talk suited to the purpose and the audience the task names?",
    quoteWhenMet: false,
  },
  // Grades 11 and 12, SL.11-12.4: convey a clear and distinct perspective, addressing alternative or opposing perspectives.
  {
    id: "talk-g11-perspective",
    version: "1",
    question: "Does the talk convey a clear and distinct perspective of its own on the question?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g11-evidence",
    version: "1",
    question: "Is the perspective supported by evidence from the notes, with a line of reasoning a listener can follow?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g11-opposing",
    version: "1",
    question: "Does the talk address an alternative or opposing perspective and say why its own still holds?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g11-audience",
    version: "1",
    question: "Are the organization and style of the talk suited to the purpose and the audience the task names?",
    quoteWhenMet: false,
  },
  // Grades 11 and 12, SL.11-12.5: make strategic use of digital media to enhance understanding of findings, reasoning and evidence.
  {
    id: "talk-g12-findings",
    version: "1",
    question: "Does the talk present findings and the evidence for them, with a line of reasoning a listener can follow?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g12-media",
    version: "1",
    question:
      "Does the talk bring in at least two pieces of media, such as a chart, a map, an image or a clip, saying what each one shows?",
    quoteWhenMet: true,
  },
  {
    id: "talk-g12-media-purpose",
    version: "1",
    question:
      "Does each piece of media the talk brings in help listeners understand a finding, a reason or a piece of evidence, rather than only decorate?",
    quoteWhenMet: false,
  },
  {
    id: "talk-g12-audience",
    version: "1",
    question: "Are the organization and style of the talk suited to the purpose and the audience the task names?",
    quoteWhenMet: false,
  },
]);
