/** DAY is one day in milliseconds; the engine measures time in milliseconds since the epoch. */
export const DAY = 86_400_000;

/**
 * Params are the tunable constants of the engine. They are documented, with
 * their rationale, in docs/learning-engine.md §8.
 */
export interface Params {
  /** baseIntervalDays is the review interval after a first successful lesson (repNum 0). */
  readonly baseIntervalDays: number;
  /** intervalGrowth is the factor by which the interval grows per repetition. */
  readonly intervalGrowth: number;
  /** maxIntervalDays caps the review interval. */
  readonly maxIntervalDays: number;
  /** dueMemory is the memory at or below which a topic is due for review. */
  readonly dueMemory: number;
  /** failPenalty is the number of repetitions an explicit failure removes. */
  readonly failPenalty: number;
  /** implicitPenaltyScale scales the penalty that flows from a failed topic to the topics that encompass it. */
  readonly implicitPenaltyScale: number;
  /** minCoverWeight is the smallest encompassing weight for which a review counts as covering a due topic. */
  readonly minCoverWeight: number;
  /** minSpeed and maxSpeed bound a learner's speed on a topic. */
  readonly minSpeed: number;
  readonly maxSpeed: number;
  /** placedRepNum is the repetition number of topics the diagnostic places as known. */
  readonly placedRepNum: number;
  /** supplementalMinTopics is how many gaps below what a diagnosed learner knows call for a supplemental diagnostic. */
  readonly supplementalMinTopics: number;
  /**
   * diagnosticMinQuestions and diagnosticMaxQuestions bound the length of a diagnostic, the size of its pool, as Math
   * Academy's 20 to 60 questions.
   */
  readonly diagnosticMinQuestions: number;
  readonly diagnosticMaxQuestions: number;
  /** diagnosticReach is how many prerequisite edges away a question of the diagnostic's pool covers a topic. */
  readonly diagnosticReach: number;
  /** inferFoundationsMinAnswers is the fewest answers on foundations from which a diagnostic may infer the foundations it did not resolve. */
  readonly inferFoundationsMinAnswers: number;
  /** inferFoundationsRate is the fraction of those answers that must be correct for it to place them as known. */
  readonly inferFoundationsRate: number;
  /**
   * inferFoundationsMoreQuestions is how many questions on foundations may follow a diagnostic's others while the
   * evidence falls short of inferring the foundations but could still reach it.
   */
  readonly inferFoundationsMoreQuestions: number;
  /** recallWeights are the 21 weights of FSRS-6 that item memory is updated by (docs/by-heart.md §3). */
  readonly recallWeights: readonly number[];
  /** recallRetention is the chance of recall at which an item falls due. */
  readonly recallRetention: number;
  /** recallMinGapHours is the least time between two gradings of an item. */
  readonly recallMinGapHours: number;
  /** recallRecognizeDays and recallProduceDays are the stabilities below which an item is recognized, then recalled; at the second and beyond it is given whole. */
  readonly recallRecognizeDays: number;
  readonly recallProduceDays: number;
  /** recallSlowSeconds and recallSlowProduceSeconds are the seconds a question beyond which a right answer is hard; recallFastSeconds, those within which an item given whole is easy. */
  readonly recallSlowSeconds: number;
  readonly recallSlowProduceSeconds: number;
  readonly recallFastSeconds: number;
  /** recallSessionItems is the most items a By Heart session holds; recallNewPerSession, the most of them never asked before. */
  readonly recallSessionItems: number;
  readonly recallNewPerSession: number;
  /** recallNewPerDay is the most items met for the first time in a day, over all sessions. */
  readonly recallNewPerDay: number;
  /** recallRetryAfter is how many items later a missed item comes back in its session; recallRetries, how often at most. */
  readonly recallRetryAfter: number;
  readonly recallRetries: number;
  /** recallCredit is the implicit credit a session gives a topic all of whose items it answered right. */
  readonly recallCredit: number;
  /** recallItemsPerXp is how many items first answered right earn one XP; recallXpShare, the share of the subject's XP beyond which By Heart earns none. */
  readonly recallItemsPerXp: number;
  readonly recallXpShare: number;
  /** recallOfferDue is how many due items put By Heart's card on the Learn page; recallOfferFresh, how many items never asked a session would hold. */
  readonly recallOfferDue: number;
  readonly recallOfferFresh: number;
  /** adviceMinTopics is the fewest topics of an earlier course a diagnostic must have resolved before it may point the learner to that course. */
  readonly adviceMinTopics: number;
  /** adviceWeakShare is the share of that XP the answers showed unknown that makes an earlier course the better start. */
  readonly adviceWeakShare: number;
  /** adviceAheadShare is the share of a course's XP placed as known that makes the course after it the better start. */
  readonly adviceAheadShare: number;
  /** standingLessons is how many of the latest lessons of the current course a learner's standing in it reads. */
  readonly standingLessons: number;
  /** standingMinLessons is the fewest of those lessons from which the standing is known. */
  readonly standingMinLessons: number;
  /** fastMinSpeed is the mean learning speed of the topics recently learned that keeps a learner on a fast sequence. */
  readonly fastMinSpeed: number;
  /** fastMaxFailRate is the largest share of recent lessons failed that keeps a learner on a fast sequence. */
  readonly fastMaxFailRate: number;
  /** slowSpeed is the mean learning speed below which a learner falls clearly short of a fast sequence. */
  readonly slowSpeed: number;
  /** slowFailRate is the share of recent lessons failed above which a learner falls clearly short of a fast sequence. */
  readonly slowFailRate: number;
  /** kpPass is the fewest correct answers that pass a knowledge point; they must also outnumber the wrong ones. */
  readonly kpPass: number;
  /** kpMaxWrong is the number of wrong answers on one knowledge point that fails the lesson. */
  readonly kpMaxWrong: number;
  /**
   * reteachAfterFailures is the number of lessons in a row failed at one knowledge point after which its key
   * prerequisites are taught again, and of remedial reviews of one prerequisite failed in a row after which it is.
   */
  readonly reteachAfterFailures: number;
  /**
   * setAsideAfterFailures is the number of lessons in a row failed at one knowledge point after which the lesson is set
   * aside: offered after every other lesson until setAsideLessons other lessons are learned since it last failed.
   */
  readonly setAsideAfterFailures: number;
  readonly setAsideLessons: number;
  /** reviewQuestions is how many questions a review asks when every answer is right. */
  readonly reviewQuestions: number;
  /** referenceCredit is the share of a correct review answer's credit and XP that one given after looking at the reference earns. */
  readonly referenceCredit: number;
  /** reviewPass is how many correct answers pass a review; each wrong answer adds a question, up to reviewMaxQuestions. */
  readonly reviewPass: number;
  readonly reviewMaxQuestions: number;
  /** quizEveryXp is the XP earned between quizzes. */
  readonly quizEveryXp: number;
  /** quizQuestions is the number of questions of a quiz; quizMinTopics the learned topics needed before the first. */
  readonly quizQuestions: number;
  readonly quizMinTopics: number;
  /** quizSecondsPerQuestion sets a quiz's time limit: this many seconds per question. */
  readonly quizSecondsPerQuestion: number;
  /** quizGraceSeconds is how late after the time limit an answer still counts, for the time it takes to arrive. */
  readonly quizGraceSeconds: number;
  /** quizTargetAccuracy is the share of correct answers a quiz's difficulty steers toward. */
  readonly quizTargetAccuracy: number;
  /** quizCredit is the explicit credit of one correct quiz answer, as a fraction of a full review. */
  readonly quizCredit: number;
  /** quizXp is the XP of a perfect quiz. */
  readonly quizXp: number;
  /** minLessonShare is the smallest fraction of offered tasks that are lessons when lessons are available. */
  readonly minLessonShare: number;
  /** maxReviewStreak is how many reviews in a row put a lesson, when one is available, first among the offered tasks. */
  readonly maxReviewStreak: number;
  /** xpPerfectBonus is the XP added to a task with every answer correct. */
  readonly xpPerfectBonus: number;
  /** xpNearlyPerfect is the accuracy from which a passed lesson earns its full XP. */
  readonly xpNearlyPerfect: number;
  /** xpNearlyPassable is the accuracy from which a failed lesson still earns xpNearlyPassableShare of its XP. */
  readonly xpNearlyPassable: number;
  readonly xpNearlyPassableShare: number;
  /** rushSeconds is the time under which a wrong answer counts as rushed, from serving the question to receiving the answer. */
  readonly rushSeconds: number;
  /** rushMinAnswers is the fewest rushed wrong answers that make a task blown off. */
  readonly rushMinAnswers: number;
  /** blowOffStep is how many blown-off tasks raise the penalty by one XP; the first of them cost nothing. */
  readonly blowOffStep: number;
  /** blowOffMaxPenalty caps the XP one blown-off task can cost. */
  readonly blowOffMaxPenalty: number;
  /** blowOffDecay is how much each passed task reduces the count of recent blown-off tasks. */
  readonly blowOffDecay: number;
  /** readingKnownShare is the share of a passage's running words a learner must know for it to be offered; contested in the literature, so to calibrate. */
  readonly readingKnownShare: number;
  /** readingXpShare is the most of a learner's XP that reading tasks are offered up to, so that reading never crowds out lessons. */
  readonly readingXpShare: number;
  /** readingCredit is the repetition a passage understood gives a topic it practices with weight 1. */
  readonly readingCredit: number;
  /** readingFailedXpShare is the share of a passage's XP earned when its check is failed: the time was spent reading all the same. */
  readonly readingFailedXpShare: number;
  /** readingRushWpm is the speed in words per minute above which a passage with a failed check counts as blown off. */
  readonly readingRushWpm: number;
  /** forecastOverhead is the XP of reviews and quizzes per XP of lessons, for estimating what a course still takes. */
  readonly forecastOverhead: number;
}

/** defaultParams are the engine's parameters until calibration (roadmap P10). */
export const defaultParams: Params = {
  baseIntervalDays: 1,
  intervalGrowth: 2.5,
  maxIntervalDays: 365,
  dueMemory: 0.5,
  failPenalty: 1,
  implicitPenaltyScale: 0.5,
  minCoverWeight: 0.5,
  minSpeed: 0.5,
  maxSpeed: 1.5,
  placedRepNum: 1,
  supplementalMinTopics: 2,
  diagnosticMinQuestions: 20,
  diagnosticMaxQuestions: 60,
  diagnosticReach: 3,
  inferFoundationsMinAnswers: 8,
  inferFoundationsRate: 0.85,
  inferFoundationsMoreQuestions: 12,
  recallWeights: [
    0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729,
    0.5425, 0.0912, 0.0658, 0.1542,
  ],
  recallRetention: 0.85,
  recallMinGapHours: 12,
  recallRecognizeDays: 2,
  recallProduceDays: 21,
  recallSlowSeconds: 10,
  recallSlowProduceSeconds: 25,
  recallFastSeconds: 8,
  recallSessionItems: 20,
  recallNewPerSession: 8,
  recallNewPerDay: 16,
  recallRetryAfter: 4,
  recallRetries: 2,
  recallCredit: 1,
  recallItemsPerXp: 4,
  recallXpShare: 0.2,
  recallOfferDue: 10,
  recallOfferFresh: 8,
  adviceMinTopics: 5,
  adviceWeakShare: 0.3,
  adviceAheadShare: 0.8,
  standingLessons: 20,
  standingMinLessons: 10,
  fastMinSpeed: 1.1,
  fastMaxFailRate: 0.1,
  slowSpeed: 1,
  slowFailRate: 0.2,
  kpPass: 2,
  kpMaxWrong: 3,
  reteachAfterFailures: 2,
  setAsideAfterFailures: 3,
  setAsideLessons: 2,
  reviewQuestions: 3,
  referenceCredit: 0.5,
  reviewPass: 3,
  reviewMaxQuestions: 5,
  quizEveryXp: 150,
  quizQuestions: 8,
  quizMinTopics: 4,
  quizSecondsPerQuestion: 120,
  quizGraceSeconds: 5,
  quizTargetAccuracy: 0.8,
  quizCredit: 0.5,
  quizXp: 15,
  minLessonShare: 0.25,
  maxReviewStreak: 4,
  xpPerfectBonus: 2,
  xpNearlyPerfect: 0.8,
  xpNearlyPassable: 0.5,
  xpNearlyPassableShare: 0.15,
  rushSeconds: 6,
  rushMinAnswers: 2,
  blowOffStep: 3,
  blowOffMaxPenalty: 10,
  blowOffDecay: 0.2,
  readingKnownShare: 0.98,
  readingXpShare: 0.2,
  readingCredit: 0.25,
  readingFailedXpShare: 0.5,
  readingRushWpm: 600,
  forecastOverhead: 1,
};
