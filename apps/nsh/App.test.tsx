import { expect, open, test } from "nsh/test";

const url = "http://localhost:4700/api/rpc/ga.catalog.v1.CatalogService";
const learningUrl = "http://localhost:4700/api/rpc/ga.learning.v1.LearningService";
const json = (body: unknown) => ({ status: 200, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
const text = (en: string, zh: string) => ({ values: { en, "zh-CN": zh } });

const network = {
  [`POST ${url}/ListCourses`]: json({
    subjects: [{ id: "math", title: text("Mathematics", "数学"), mark: "M", hue: 250 }],
    courses: [
      {
        id: "algebra",
        subjectId: "math",
        title: text("Algebra", "代数"),
        description: text("Solve equations", "解方程"),
        subjectTitle: text("Mathematics", "数学"),
        topicCount: 2,
      },
    ],
  }),
  [`POST ${url}/GetCourse`]: json({
    course: {
      id: "algebra",
      title: text("Algebra", "代数"),
      units: [
        {
          title: text("Unit one", "第一单元"),
          modules: [{ title: text("Module one", "第一模块"), topics: [{ id: "linear", title: text("Linear equations", "一次方程") }] }],
        },
      ],
    },
  }),
};

test("opens a course from the list", async () => {
  const app = await open("./App.tsx", { network });
  await app.press("text:Browse the courses");
  await app.waitFor("text:2 topics · 0 XP");
  await app.press("text:Solve equations");
  await app.waitFor("text:· Linear equations");
  expect(app.texts()).toContain("Unit one");
});

test("shows a course opened again from what it read before, without asking the server", async () => {
  let reads = 0;
  const app = await open("./App.tsx", {
    network: {
      ...network,
      [`POST ${url}/GetCourse`]: () => {
        reads += 1;
        return network[`POST ${url}/GetCourse`];
      },
    },
  });
  await app.press("text:Browse the courses");
  await app.press("text:Solve equations");
  await app.waitFor("text:· Linear equations");
  await app.back();
  await app.press("text:Solve equations");
  expect(app.texts()).toContain("Unit one");
  expect(reads).toBe(1);
});

test("follows a Chinese device", async () => {
  const app = await open("./App.tsx", { network, locale: "zh-Hans-CN" });
  await app.press("text:先看看课程");
  await app.waitFor("text:2 个知识点 · 0 XP");
  expect(app.texts()).toContain("代数");
});

test("offers a retry when the call fails", async () => {
  const app = await open("./App.tsx", { network: { [`POST ${url}/ListCourses`]: { status: 503, body: "{}" } } });
  await app.press("text:Browse the courses");
  await app.waitFor("text:The server could not answer just now. Try again in a moment.");
  await app.waitFor("text:Retry");
});

test("says when no plan covers a subject, without prices or a way to pay", async () => {
  const denied = {
    status: 403,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ code: "permission_denied", message: "no plan covers math" }),
  };
  const app = await open("./App.tsx", { network: { [`POST ${url}/ListCourses`]: denied } });
  await app.press("text:Browse the courses");
  await app.waitFor("text:No plan of this account covers this subject.");
  expect(app.texts().join(" ")).not.toMatch(/\$|Buy|Plans/);
});

test("says when there is no connection, and loads once it is back", async () => {
  let down = true;
  const app = await open("./App.tsx", {
    network: { ...network, [`POST ${url}/ListCourses`]: () => (down ? { error: "offline" } : network[`POST ${url}/ListCourses`]) },
  });
  await app.press("text:Browse the courses");
  await app.waitFor("text:No connection");
  await app.waitFor("text:Offline. Trying again when the connection is back.");
  down = false;
  await app.press("text:Retry");
  await app.waitFor("text:2 topics · 0 XP");
  expect(app.texts()).not.toContain("Offline. Trying again when the connection is back.");
});

const privacyUrl = "http://localhost:4700/api/rpc/ga.privacy.v1.PrivacyService";
// The home page reads the learner's profile beside the catalog; a test that signs in answers it, as the server does,
// or the one failing and the other answering would take the app off line and back without end.
const profile = { [`POST ${learningUrl}/GetProfile`]: json({ enrollments: [], xp: {} }) };
const authUrl = "http://localhost:4700/api/auth";
const countries = { [`POST ${privacyUrl}/ListCountries`]: json({ countries: ["US", "CN"] }) };
const accessIs = (status: string) => ({ [`POST ${privacyUrl}/GetAccess`]: json({ status }) });

async function answerAge(app: Awaited<ReturnType<typeof open>>, year: string) {
  await app.press("label:Country or region");
  await app.press("text:United States");
  await app.press("label:Month and year of birth");
  await app.press(`text:${year}`);
  await app.press("label:March");
  await app.press("text:Continue");
}

test("signs in, keeps the token and sends it", async () => {
  const app = await open("./App.tsx", {
    network: {
      ...network,
      ...profile,
      ...accessIs("ACCESS_STATUS_OK"),
      [`POST ${authUrl}/sign-in/email`]: {
        status: 200,
        headers: { "content-type": "application/json", "set-auth-token": "tok.sig" },
        body: JSON.stringify({ token: "tok" }),
      },
    },
  });
  await app.press("text:I have an account");
  await app.type("label:Email or username", "a@example.test");
  await app.type("label:Password", "correct horse");
  await app.press("role:button[Sign in]");
  await app.waitFor("text:Choose a course in Mathematics");
  expect(app.storage()["ga.session"]).toBe("tok.sig");
  const call = app.requests().find((r) => r.url.endsWith("/GetAccess"));
  expect(call?.headers.authorization ?? call?.headers.Authorization).toBe("Bearer tok.sig");
});

test("words a wrong password", async () => {
  const app = await open("./App.tsx", {
    network: {
      ...network,
      [`POST ${authUrl}/sign-in/username`]: {
        status: 401,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: "INVALID_USERNAME_OR_PASSWORD", message: "Invalid" }),
      },
    },
  });
  await app.press("text:I have an account");
  await app.type("label:Email or username", "kid");
  await app.type("label:Password", "wrong-password");
  await app.press("role:button[Sign in]");
  await app.waitFor("text:That email, username or password isn't right.");
  expect(app.storage()["ga.session"]).toBeUndefined();
});

test("holds an unanswered account on the age question until it answers", async () => {
  let answered = false;
  const app = await open("./App.tsx", {
    storage: { "ga.session": "tok.sig" },
    network: {
      ...network,
      ...profile,
      ...countries,
      [`POST ${privacyUrl}/GetAccess`]: () => json({ status: answered ? "ACCESS_STATUS_OK" : "ACCESS_STATUS_NEEDS_AGE" }),
      [`POST ${privacyUrl}/SetAge`]: () => {
        answered = true;
        return json({ band: "BAND_ADULT" });
      },
    },
  });
  await app.waitFor("text:Before you start");
  await answerAge(app, "1990");
  await app.waitFor("text:Choose a course in Mathematics");
});

test("explains a market that is closed and can sign out", async () => {
  const app = await open("./App.tsx", {
    storage: { "ga.session": "tok.sig" },
    network: { ...network, ...accessIs("ACCESS_STATUS_MARKET_CLOSED"), [`POST ${authUrl}/sign-out`]: json({ success: true }) },
  });
  await app.waitFor("text:Not available yet");
  await app.press("text:Sign out");
  await app.waitFor("text:Get started");
  expect(app.storage()["ga.session"]).toBeUndefined();
});

test("drops a session the server no longer accepts", async () => {
  const app = await open("./App.tsx", {
    storage: { "ga.session": "old.sig" },
    network: {
      ...network,
      [`POST ${privacyUrl}/GetAccess`]: {
        status: 401,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: "unauthenticated", message: "sign in first" }),
      },
    },
  });
  await app.waitFor("text:Get started");
  await app.waitUntil(() => app.storage()["ga.session"] === undefined);
});

test("stops a child at sign-up, keeps no answer, and stays stopped", async () => {
  const child = { ...network, ...countries, [`POST ${privacyUrl}/CheckAge`]: json({ band: "BAND_CHILD" }) };
  const app = await open("./App.tsx", { network: child });
  await app.press("text:Get started");
  await app.press("label:Me");
  await answerAge(app, "2018");
  await app.waitFor("text:Please ask an adult");
  expect(Object.keys(app.storage())).toEqual(["ga.sign-up-stopped"]);
  const again = await open("./App.tsx", { network: child, storage: app.storage() });
  await again.press("text:Get started");
  await again.press("label:Me");
  await again.waitFor("text:Please ask an adult");
});

test("lets a parent or guardian sign up from the stop page", async () => {
  const app = await open("./App.tsx", {
    network: { ...network, ...countries, [`POST ${privacyUrl}/CheckAge`]: json({ band: "BAND_CHILD" }) },
    storage: { "ga.sign-up-stopped": String(Date.now()) },
  });
  await app.press("text:Get started");
  await app.press("label:Me");
  await app.waitFor("text:Please ask an adult");
  await app.press("text:A parent or guardian signs up here");
  await app.waitFor("text:About you");
});

test("forgets a stop after a day", async () => {
  const app = await open("./App.tsx", {
    network: { ...network, ...countries },
    storage: { "ga.sign-up-stopped": String(Date.now() - 25 * 60 * 60 * 1000) },
  });
  await app.press("text:Get started");
  await app.press("label:Me");
  await app.waitFor("text:Before you start");
});

test("stops a parent path that is not answered by an adult", async () => {
  const app = await open("./App.tsx", {
    network: { ...network, ...countries, [`POST ${privacyUrl}/CheckAge`]: json({ band: "BAND_TEEN" }) },
  });
  await app.press("text:Get started");
  await app.press("label:My children");
  await answerAge(app, "2011");
  await app.waitFor("text:Please ask an adult");
});

test("takes a parent who signs up on to their learners", async () => {
  let answered = false;
  const app = await open("./App.tsx", {
    network: {
      ...network,
      ...countries,
      [`POST ${privacyUrl}/CheckAge`]: json({ band: "BAND_ADULT" }),
      [`POST ${privacyUrl}/GetAccess`]: () => json({ status: answered ? "ACCESS_STATUS_OK" : "ACCESS_STATUS_NEEDS_AGE" }),
      [`POST ${privacyUrl}/SetAge`]: () => {
        answered = true;
        return json({ band: "BAND_ADULT" });
      },
      [`POST ${authUrl}/sign-up/email`]: {
        status: 200,
        headers: { "content-type": "application/json", "set-auth-token": "tok.sig" },
        body: JSON.stringify({ token: "tok" }),
      },
      [`POST ${learningUrl}/GetProfile`]: json({ enrollments: [], xp: {} }),
      [`POST ${accountUrl}/GetSettings`]: json({}),
      [`POST ${privacyUrl}/GetVerification`]: json({ status: "none" }),
      [`POST ${accountUrl}/ListGuardedLearners`]: json({ learners: [] }),
    },
  });
  await app.press("text:Get started");
  await app.press("label:My children");
  await app.waitFor("text:About you");
  await answerAge(app, "1985");
  await app.type("label:Name", "Parent");
  await app.type("label:Username", "parent-1");
  await app.type("label:Email", "p@example.test");
  await app.type("label:Password", "correct horse");
  await app.type("label:Confirm password", "correct horse");
  await app.press("role:button[Create account]");
  await app.waitFor("text:You are not following anyone yet.");
  expect(app.shows("Offline. Trying again when the connection is back.")).toBe(false);
});

test("asks for the password twice and shows it on request", async () => {
  const app = await open("./App.tsx", {
    network: { ...network, ...countries, [`POST ${privacyUrl}/CheckAge`]: json({ band: "BAND_ADULT" }) },
  });
  await app.press("text:Get started");
  await app.press("label:Me");
  await answerAge(app, "1990");
  await app.type("label:Name", "Test");
  await app.type("label:Email", "a@example.test");
  await app.type("label:Password", "correct horse");
  await app.type("label:Confirm password", "correct hose");
  await app.waitFor("text:The two passwords are not the same.");
  await app.press("label:Show password >> nth=0");
  await app.waitFor("label:Hide password");
});

test("asks a teen for a name and a username too", async () => {
  const app = await open("./App.tsx", {
    network: { ...network, ...countries, [`POST ${privacyUrl}/CheckAge`]: json({ band: "BAND_TEEN" }) },
  });
  await app.press("text:Get started");
  await app.press("label:Me");
  await answerAge(app, "2011");
  await app.waitFor("label:Email");
  await app.waitFor("label:Name");
  await app.waitFor("label:Username");
});

test("signs up and goes straight to the courses once the answer is stored", async () => {
  let answered = false;
  const app = await open("./App.tsx", {
    network: {
      ...network,
      ...profile,
      ...countries,
      [`POST ${privacyUrl}/CheckAge`]: json({ band: "BAND_ADULT" }),
      [`POST ${privacyUrl}/GetAccess`]: () => json({ status: answered ? "ACCESS_STATUS_OK" : "ACCESS_STATUS_NEEDS_AGE" }),
      [`POST ${privacyUrl}/SetAge`]: () => {
        answered = true;
        return json({ band: "BAND_ADULT" });
      },
      [`POST ${authUrl}/sign-up/email`]: {
        status: 200,
        headers: { "content-type": "application/json", "set-auth-token": "tok.sig" },
        body: JSON.stringify({ token: "tok" }),
      },
    },
  });
  await app.press("text:Get started");
  await app.press("label:Me");
  await answerAge(app, "1990");
  await app.waitFor("label:Name");
  await app.type("label:Name", "Test");
  await app.type("label:Username", "tester");
  await app.type("label:Email", "a@example.test");
  await app.type("label:Password", "correct horse");
  await app.type("label:Confirm password", "correct horse");
  await app.press("role:button[Create account]");
  await app.waitFor("text:Choose a course in Mathematics");
  expect(app.shows("Before you start")).toBe(false);
});

const lessonTask = { lesson: { topicId: "linear", title: text("Linear equations", "一次方程"), xp: 10, knowledgePoints: 1 } };
const choiceProblem = {
  prompt: text("Pick the even number", "选出偶数"),
  input: { choice: { options: [text("Three", "三"), text("Four", "四")] } },
};

function signedIn(extra: Record<string, unknown>) {
  return {
    network: {
      ...network,
      [`POST ${privacyUrl}/GetAccess`]: json({ status: "ACCESS_STATUS_OK" }),
      [`POST ${learningUrl}/GetProfile`]: json({
        enrollments: [{ courseId: "algebra", subjectId: "math", stats: { learned: 1, total: 2 } }],
        xp: {},
        canDecide: true,
      }),
      [`POST ${accountUrl}/GetSettings`]: json({ username: "learner" }),
      [`POST ${accountUrl}/ListGuardedLearners`]: json({ learners: [] }),
      [`POST ${learningUrl}/ListFixedReports`]: json({ reports: [] }),
      ...extra,
    },
    storage: { "ga.session": "tok.sig" },
  };
}

test("studies a lesson from the course list to its result", async () => {
  let done = false;
  const session = { id: "s1", courseId: "algebra", task: lessonTask };
  const app = await open(
    "./App.tsx",
    signedIn({
      [`POST ${learningUrl}/GetDashboard`]: () =>
        json({ courseId: "algebra", diagnosed: true, tasks: done ? [] : [lessonTask], stats: { learned: done ? 2 : 1, total: 2 }, xp: {} }),
      [`POST ${learningUrl}/ListCourseProgress`]: json({
        currentCourseId: "algebra",
        courses: [
          {
            courseId: "algebra",
            title: text("Algebra", "代数"),
            stats: { learned: 2, total: 2, strengths: [2, 0, 0, 0, 0, 0] },
            units: [{ title: text("Linear equations", "一次方程"), learned: 2, total: 2, strengths: [2, 0, 0, 0, 0, 0] }],
          },
          {
            courseId: "algebra-ii",
            title: text("Algebra II", "代数 II"),
            stats: { learned: 0, total: 3 },
            units: [{ title: text("Quadratics", "二次方程"), learned: 0, total: 3 }],
          },
        ],
      }),
      [`POST ${learningUrl}/StartTask`]: json({
        session: {
          ...session,
          question: {
            index: 0,
            intro: {
              index: 0,
              count: 1,
              title: text("Even numbers", "偶数"),
              explanation: text("Even numbers split in two.", "偶数能对半分。"),
              example: { problem: choiceProblem, solution: text("Four splits in two.", "四能对半分。"), answer: "1" },
            },
            problem: choiceProblem,
            feedback: true,
            lesson: { knowledgePoint: 0, knowledgePoints: 1, streak: 0, needed: 1 },
          },
        },
      }),
      [`POST ${learningUrl}/GetSession`]: json({
        session: {
          ...session,
          question: {
            index: 0,
            intro: {
              index: 0,
              count: 1,
              title: text("Even numbers", "偶数"),
              explanation: text("Even numbers split in two.", "偶数能对半分。"),
              example: { problem: choiceProblem, solution: text("Four splits in two.", "四能对半分。"), answer: "1" },
            },
            problem: choiceProblem,
            feedback: true,
            lesson: { knowledgePoint: 0, knowledgePoints: 1, streak: 0, needed: 1 },
          },
        },
      }),
      [`POST ${learningUrl}/SubmitAnswer`]: () => {
        done = true;
        return json({
          feedback: { correct: true, solution: text("Four splits in two.", "四能对半分。"), answer: "1" },
          session: { ...session, answered: 1, result: { passed: true, correct: 1, asked: 1, xp: 10, fullXp: 10 } },
        });
      },
    }),
  );
  await app.waitFor("text:Next up");
  await app.press("role:button[Start]");
  await app.waitFor("text:Even numbers split in two.");
  // The explanation and the worked example are steps of their own; the example shows its solution at once.
  await app.press("role:button[Continue]");
  await app.waitFor("text:Four splits in two.");
  // The steps run in one stream: the explanation stays above the worked example, and its segment of the bar scrolls
  // back to it while the step now stays as it is.
  expect(app.shows("Even numbers split in two.")).toBe(true);
  await app.press("role:button[Explanation]");
  await app.waitFor("text:Four splits in two.");
  await app.press("text:Start practicing");
  // B picks the second option on a keyboard; Return alone, easily pressed by mistake, checks nothing, and ⌘ or Ctrl
  // with Return checks it.
  await app.keyboard.press("b");
  await app.keyboard.press("Enter");
  expect(app.shows("Correct!")).toBe(false);
  await app.keyboard.press("mod+Enter");
  await app.waitFor("text:Correct!");
  // Leaving asks first; staying keeps the answer where it was.
  const asked: string[] = [];
  app.onDialog((dialog) => {
    asked.push(dialog.title ?? "");
    return "Keep going";
  });
  await app.press("label:Close");
  await app.keyboard.press("escape");
  expect(asked).toEqual(["Leave this task?", "Leave this task?"]);
  expect(app.shows("Correct!")).toBe(true);
  await app.press("role:button[Continue]");
  await app.waitFor("text:Lesson complete");
  await app.waitFor("text:+10 XP");
  await app.press("text:Continue learning");
  await app.waitFor("text:100%");
  expect(app.shows("Nothing to do right now: every topic is learned and no review is due. Come back tomorrow.")).toBe(true);
  // The bar opens the course sequence, the current course's units numbered with their own bars.
  await app.press("label:100%");
  await app.waitFor("text:Linear equations");
  expect(app.texts()).toContain("Current");
  expect(app.texts()).toContain("Algebra II");
  expect(app.texts()).toContain("1");
  await app.press("label:Next: Algebra II 0%");
  await app.waitFor("text:Quadratics");
});

test("answers a quiz as an exam: in any order, changing answers, and hands it in after asking", async () => {
  const quizTask = { quiz: { questions: 2, minutes: 4 } };
  const session = { id: "q1", courseId: "algebra", task: quizTask };
  const slot = (index: number, answered: boolean[], saved = "") => ({
    ...session,
    question: { index, total: 2, problem: choiceProblem, sheet: { slots: answered.map((a) => ({ answered: a })) }, saved },
  });
  const saves: { index?: number; response?: string; open?: number }[] = [];
  const opened: number[] = [];
  let finished = 0;
  const app = await open(
    "./App.tsx",
    signedIn({
      [`POST ${learningUrl}/GetDashboard`]: json({
        courseId: "algebra",
        diagnosed: true,
        tasks: [quizTask],
        stats: { learned: 1, total: 2 },
        xp: {},
      }),
      [`POST ${learningUrl}/StartTask`]: json({ session: slot(0, [false, false]) }),
      [`POST ${learningUrl}/GetSession`]: json({ session: slot(0, [false, false]) }),
      [`POST ${learningUrl}/SubmitAnswer`]: (request: { body?: string | null }) => {
        const body = JSON.parse(request.body ?? "{}") as { index?: number; response?: string; open?: number };
        saves.push(body);
        return json({ session: body.open === 1 ? slot(1, [true, false]) : slot(body.index ?? 0, [true, false], body.response) });
      },
      [`POST ${learningUrl}/OpenQuestion`]: (request: { body?: string | null }) => {
        const index = (JSON.parse(request.body ?? "{}") as { index?: number }).index ?? 0;
        opened.push(index);
        return json({ session: slot(index, [true, false], index === 0 ? "1" : "") });
      },
      [`POST ${learningUrl}/FinishQuiz`]: () => {
        finished += 1;
        return json({
          session: { ...session, answered: 1, result: { passed: false, correct: 1, asked: 1, unanswered: 1, xp: 2, fullXp: 4 } },
        });
      },
    }),
  );
  await app.waitFor("text:Next up");
  await app.press("role:button[Start]");
  await app.waitFor("text:0 of 2 answered");
  expect(app.shows("Answers are checked when you hand the quiz in; until then you may change them.")).toBe(true);
  // An answer is saved, not judged, and the next question opens.
  await app.keyboard.press("b");
  await app.waitFor("text:1 of 2 answered");
  await app.press("role:button[Save and next]");
  await app.waitFor("label:Question 2, not answered");
  expect(saves.map((s) => [s.index ?? 0, s.response, s.open])).toEqual([[0, "1", 1]]);
  expect(app.shows("Correct!")).toBe(false);
  // ← goes back to the first question, its answer as saved.
  await app.keyboard.press("left");
  await app.waitFor("label:Question 1, answered");
  expect(opened).toEqual([0]);
  // Handing in asks first, naming the question with no answer; keeping on works stays.
  const asked: string[] = [];
  let answer = "Keep working";
  app.onDialog((dialog) => {
    asked.push(`${dialog.title ?? ""} ${dialog.message ?? ""}`);
    return answer;
  });
  await app.press("role:button[Hand in]");
  expect(asked[0]).toContain("Hand in the quiz?");
  expect(asked[0]).toContain("1 question has no answer; it counts wrong.");
  expect(finished).toBe(0);
  answer = "Hand in";
  await app.press("role:button[Hand in]");
  await app.waitFor("text:One question had no answer; it counts wrong.");
  expect(finished).toBe(1);
});

test("takes math as plain text and skips in the diagnostic without feedback", async () => {
  const diagnostic = { diagnostic: { maxQuestions: 5 } };
  const session = { id: "s2", courseId: "algebra", task: diagnostic };
  const answers: unknown[] = [];
  const question = (index: number) => ({
    index,
    canSkip: true,
    problem: { prompt: text(`Add ${index + 1}`, `加 ${index + 1}`), input: { math: {} } },
  });
  const app = await open(
    "./App.tsx",
    signedIn({
      [`POST ${learningUrl}/GetDashboard`]: json({
        courseId: "algebra",
        diagnosed: false,
        tasks: [diagnostic],
        stats: { learned: 0, total: 2 },
        xp: {},
      }),
      [`POST ${learningUrl}/StartTask`]: json({ session: { ...session, question: question(0) } }),
      [`POST ${learningUrl}/GetSession`]: json({ session: { ...session, question: question(0) } }),
      [`POST ${learningUrl}/SubmitAnswer`]: (request: { body?: string | null }) => {
        const body = JSON.parse(request.body ?? "{}") as { index?: number };
        answers.push(body);
        return (body.index ?? 0) === 0
          ? json({ session: { ...session, answered: 1, question: question(1) } })
          : json({ session: { ...session, answered: 2, result: { placed: 1, asked: 2 } } });
      },
    }),
  );
  await app.press("role:button[Start]");
  await app.waitFor("text:Add 1");
  await app.press("text:Type it as plain text");
  await app.type("label:Your answer", "3/4");
  await app.press("role:button[Check]");
  await app.waitFor("text:Add 2");
  expect(app.shows("Correct!")).toBe(false);
  await app.press("role:button[I don't know]");
  await app.waitFor("text:Placement done: 1 topic marked as known.");
  expect(answers).toEqual([
    { sessionId: "s2", response: "3/4" },
    { sessionId: "s2", index: 1, skip: true },
  ]);
});

test("sends a link to reset a forgotten password", async () => {
  const app = await open("./App.tsx", { network: { ...network, [`POST ${authUrl}/request-password-reset`]: json({ status: true }) } });
  await app.press("text:I have an account");
  await app.press("text:Forgot your password?");
  await app.type("label:Email", "a@example.test");
  await app.press("text:Send the link");
  await app.waitFor("text:Check your email");
  const call = app.requests().find((r) => r.url.endsWith("/request-password-reset"));
  expect(JSON.parse(call?.body ?? "{}").email).toBe("a@example.test");
});

const accountUrl = "http://localhost:4700/api/rpc/ga.account.v1.AccountService";
const settingsNetwork = {
  ...network,
  ...accessIs("ACCESS_STATUS_OK"),
  [`POST ${accountUrl}/GetSettings`]: json({ username: "learner" }),
  [`POST ${learningUrl}/GetProfile`]: json({ enrollments: [], xp: {}, canDecide: true }),
  [`POST ${authUrl}/delete-user`]: json({ success: true }),
};

/** openSettings opens the settings from the account menu at the sidebar's foot, as on the web. */
async function openSettings(app: Awaited<ReturnType<typeof open>>): Promise<void> {
  await app.press("role:button[, account menu]");
  await app.press("role:menuitem[Settings]");
}

test("keeps the language chosen in the settings", async () => {
  const app = await open("./App.tsx", {
    storage: { "ga.session": "tok.sig" },
    network: settingsNetwork,
    platform: "macos",
    width: 1200,
    height: 800,
  });
  await openSettings(app);
  await app.press("text:简体中文");
  await app.waitFor("text:语言");
  expect(app.storage()["ga.language"]).toBe("zh-CN");
  const again = await open("./App.tsx", { storage: app.storage(), network: settingsNetwork, platform: "macos", width: 1200, height: 800 });
  await again.waitFor("text:更多");
});

test("deletes the account after its password and a confirmation", async () => {
  const app = await open("./App.tsx", {
    storage: { "ga.session": "tok.sig" },
    network: settingsNetwork,
    platform: "macos",
    width: 1200,
    height: 800,
  });
  app.onDialog(() => "Delete my account");
  await openSettings(app);
  await app.scroll("text:Contrast", 1500);
  await app.press("text:Delete my account");
  await app.type("label:Password", "correct horse");
  await app.press("role:button[Delete my account]");
  await app.waitFor("text:Get started");
  expect(app.storage()["ga.session"]).toBeUndefined();
});

test("puts the task in progress first on Learn, with the weekly goals", async () => {
  const app = await open(
    "./App.tsx",
    signedIn({
      [`POST ${learningUrl}/GetDashboard`]: json({
        courseId: "algebra",
        subjectId: "math",
        diagnosed: true,
        tasks: [lessonTask],
        active: { id: "s9", task: lessonTask },
        stats: { learned: 1, total: 2 },
        xp: { today: 20, goalToday: 30, week: 50, goalWeek: 150, total: 200, days: [10, 20] },
      }),
      [`POST ${learningUrl}/ListSessions`]: json({ sessions: [] }),
    }),
  );
  await app.waitFor("text:Resume");
  expect(app.texts().indexOf("Resume")).toBeLessThan(app.texts().indexOf("Weekly goals"));
  expect(app.texts()).toContain("Total earned");
  expect(app.texts()).toContain("200 XP");
  expect(app.texts()).toContain("20 / 30 XP");
  expect(app.texts()).toContain("50 / 150 XP");
  expect(app.texts()).toContain("10 XP to today's goal");
  expect(app.texts()).toContain("Resume");
});

test("chooses a first course from Learn, then answers the diagnostic's report", async () => {
  let chosen = false;
  let kept = false;
  const app = await open(
    "./App.tsx",
    signedIn({
      [`POST ${learningUrl}/GetProfile`]: () =>
        json({
          enrollments: chosen ? [{ courseId: "algebra", subjectId: "math", stats: { learned: 1, total: 2 } }] : [],
          xp: {},
          canDecide: true,
        }),
      [`POST ${learningUrl}/ChooseCourse`]: () => {
        chosen = true;
        return json({});
      },
      [`POST ${learningUrl}/KeepCourse`]: () => {
        kept = true;
        return json({});
      },
      [`POST ${learningUrl}/GetDashboard`]: () =>
        json({
          courseId: "algebra",
          diagnosed: true,
          tasks: [lessonTask],
          stats: { learned: 1, total: 2 },
          xp: {},
          remainingXp: 30,
          canDecide: true,
          ...(!kept && { report: { placed: 1, total: 2 } }),
        }),
    }),
  );
  await app.press("role:button[Choose a course]");
  await app.press("role:button[Start this course]");
  await app.waitFor("text:What the diagnostic found");
  expect(app.texts()).toContain("This course is the right place to start.");
  await app.press("role:button[Start learning]");
  await app.waitFor("role:button[Start]");
  expect(kept).toBe(true);
});

test("sets the weekly goals of the subject from Learn", async () => {
  const app = await open("./App.tsx", {
    ...signedIn({
      [`POST ${learningUrl}/GetDashboard`]: json({ courseId: "algebra", subjectId: "math", stats: {}, xp: {}, canDecide: true }),
      [`POST ${learningUrl}/SetGoals`]: json({}),
    }),
    platform: "macos",
  });
  await app.waitFor("text:No weekly goal yet. A goal sets how much to do each day, and the forecast follows it.");
  await app.press("text:Set goals");
  await app.waitFor("text:150 XP a week");
  expect(app.texts()).toContain("Weekly goals · Mathematics");
  await app.press("label:More on Mon");
  await app.press("text:Save");
  await app.waitFor("text:Saved");
  const call = app.requests().find((r) => r.url.endsWith("/SetGoals"));
  expect(JSON.parse(call?.body ?? "{}").subjectId).toBe("math");
  expect(JSON.parse(call?.body ?? "{}").goals.weekdays).toEqual([35, 30, 30, 30, 30, 0, 0]);
});

test("switches tabs and opens the settings from the sidebar and its shortcuts on a desktop", async () => {
  const app = await open("./App.tsx", {
    ...signedIn({ [`POST ${learningUrl}/GetDashboard`]: json({ courseId: "algebra", stats: {}, xp: {} }) }),
    platform: "macos",
  });
  await app.waitFor("text:Weekly goals");
  await app.keyboard.press("mod+2");
  await app.waitFor("text:The last 14 days");
  await app.press("label:Course");
  await app.waitFor("text:Outline of the course");
  expect(app.texts()).toContain("50%");
  await app.keyboard.press("mod+,");
  await app.waitFor("text:Language");
  // Goals belong to a subject, on its pages, not to the settings.
  expect(app.texts()).not.toContain("Weekly goals");
});

test("shows a tab's key on hover and resizes the sidebar by its edge on a desktop", async () => {
  const app = await open("./App.tsx", {
    ...signedIn({ [`POST ${learningUrl}/GetDashboard`]: json({ courseId: "algebra", stats: {}, xp: {} }) }),
    platform: "macos",
    width: 1200,
    height: 800,
  });
  await app.waitFor("text:Weekly goals");
  expect(app.texts()).not.toContain("⌘2");
  await app.hover("label:Progress");
  await app.waitFor("text:⌘2");
  expect(app.texts()).not.toContain("⌘1");
  // The sidebar starts at its narrowest; dragging its edge widens it, no further than its widest, and the width is kept.
  expect(app.storage()["ga.sidebar-width"]).toBeUndefined();
  await app.drag("label:Resize the sidebar", { x: 60, y: 0 });
  await app.waitUntil(() => app.storage()["ga.sidebar-width"] === "220");
  await app.drag("label:Resize the sidebar", { x: 300, y: 0 });
  await app.waitUntil(() => app.storage()["ga.sidebar-width"] === "320");
  expect(app.count("label:Collapse the sidebar")).toBe(0);
});

test("shows the progress map and the history of a course from Progress", async () => {
  const app = await open("./App.tsx", {
    ...signedIn({
      [`POST ${learningUrl}/GetDashboard`]: json({
        courseId: "algebra",
        diagnosed: true,
        tasks: [],
        stats: { learned: 1, total: 2 },
        xp: {},
      }),
      [`POST ${learningUrl}/GetCourseProgress`]: json({ topics: [{ topicId: "linear", status: "TOPIC_STATUS_LEARNED", memory: 0.8 }] }),
      [`POST ${learningUrl}/ListSessions`]: json({
        sessions: [{ id: "s1", task: lessonTask, completedAt: "1767225600000", passed: true, correct: 3, asked: 3, xp: 10, fullXp: 10 }],
      }),
    }),
    platform: "macos",
    width: 1200,
    height: 800,
  });
  await app.press("label:Progress");
  await app.waitFor("text:Learned 1");
  expect(app.texts()).toContain("Progress map");
  expect(app.texts()).toContain("Linear equations");
  expect(app.texts()).toContain("Just learned");
  // A legend entry explains itself when pressed, as a phone cannot hover, and hides the note on a second press.
  const note = "Learned topics are shaded by how firmly they are held: the darker, the more spaced reviews they have passed.";
  await app.press("label:Learned 1");
  await app.waitFor(`text:${note}`);
  await app.press("label:Learned 1");
  expect(app.texts()).not.toContain(note);
  await app.press("text:History");
  await app.waitFor("text:10/10 XP");
  expect(app.texts()).toContain("3 of 3 correct");
  expect(app.texts()).toContain("10 XP");
});

test("lists the courses by shelf as the web does, the learner's with how far they are, searches them, and draws their roadmap", async () => {
  const course = (id: string, title: string, group?: string) => ({
    id,
    subjectId: "math",
    title: text(title, title),
    description: text("About it", "简介"),
    subjectTitle: text("Mathematics", "数学"),
    topicCount: 3,
    ...(group ? { group: text(group, group) } : {}),
  });
  const app = await open("./App.tsx", {
    ...signedIn({
      [`POST ${url}/ListCourses`]: json({
        subjects: [{ id: "math", title: text("Mathematics", "数学"), mark: "M", hue: 250 }],
        courses: [course("algebra", "Algebra", "School"), course("geometry", "Geometry", "School"), course("logic", "Logic")],
      }),
      [`POST ${learningUrl}/GetDashboard`]: json({ courseId: "algebra", stats: {}, xp: {} }),
    }),
    platform: "macos",
  });
  await app.press("label:Mathematics, switch subject");
  await app.press("text:Course catalog");
  await app.waitFor("text:Learned 1 / 2");
  // The shelves come first; the roadmap of the subject's courses follows them.
  const all = app.texts();
  const shown = all.slice(0, all.indexOf("Course roadmap"));
  for (const title of ["Algebra", "Geometry", "Logic"]) expect(all.slice(all.indexOf("Course roadmap"))).toContain(title);
  expect(shown).not.toContain("My courses");
  expect(shown.indexOf("School")).toBeLessThan(shown.indexOf("Algebra"));
  expect(shown.indexOf("Algebra")).toBeLessThan(shown.indexOf("Geometry"));
  expect(shown.indexOf("Geometry")).toBeLessThan(shown.lastIndexOf("Other courses"));
  expect(shown.filter((t) => t === "Algebra")).toHaveLength(1);
  await app.type("label:Search courses", "geo");
  const shelved = () => app.texts().slice(0, app.texts().indexOf("Course roadmap"));
  await app.waitUntil(() => !shelved().includes("Algebra"));
  expect(shelved()).toContain("Geometry");
  expect(shelved()).not.toContain("Logic");
});

test("switches subject, opens a new one's catalog, keeps the choice, and asks before changing course with a preview", async () => {
  const course = (id: string, title: string, subjectId: string) => ({
    id,
    subjectId,
    title: text(title, title),
    description: text("About it", "简介"),
    topicCount: 3,
  });
  const app = await open("./App.tsx", {
    ...signedIn({
      [`POST ${url}/ListCourses`]: json({
        subjects: [
          { id: "math", title: text("Mathematics", "数学"), mark: "M", hue: 250 },
          { id: "english", title: text("English", "英语"), mark: "E", hue: 20 },
        ],
        courses: [course("algebra", "Algebra", "math"), course("geometry", "Geometry", "math"), course("reading", "Reading", "english")],
      }),
      [`POST ${learningUrl}/GetDashboard`]: json({ courseId: "algebra", subjectId: "math", stats: {}, xp: {}, canDecide: true, pace: 0 }),
      [`POST ${learningUrl}/GetCourseProgress`]: json({
        topics: [
          { topicId: "a", status: "TOPIC_STATUS_LEARNED" },
          { topicId: "b", status: "TOPIC_STATUS_AVAILABLE" },
          { topicId: "c", status: "TOPIC_STATUS_LEARNED", foundation: true },
        ],
        remainingXp: 40,
      }),
      [`POST ${learningUrl}/ChooseCourse`]: json({}),
    }),
    platform: "macos",
  });
  await app.waitFor("text:Algebra");
  await app.press("label:Mathematics, switch subject");
  await app.waitFor("text:Not started");
  // A subject not started leads to its catalog, and is the one shown after.
  await app.press("label:English");
  await app.waitFor("text:Start this course");
  expect(app.texts()).not.toContain("Geometry");
  await app.back();
  await app.waitFor("text:Choose a course in English");
  await app.press("label:English, switch subject");
  await app.press("label:Mathematics");
  await app.keyboard.press("mod+3");
  await app.press("text:Change course");
  await app.waitFor("text:Geometry");
  // Only the subject's courses are offered.
  expect(app.texts()).not.toContain("Reading");
  const asked: string[] = [];
  app.onDialog((dialog) => {
    asked.push(dialog.title ?? "", dialog.message ?? "");
    return "Cancel";
  });
  await app.press("role:button[Switch to this course]");
  // The preview is read before the question is asked.
  for (let i = 0; i < 100 && asked.length === 0; i++) await new Promise((done) => setTimeout(done, 20));
  expect(asked[0]).toBe("Switch to Geometry?");
  // The new course's topics already known, without those it builds on from before, and what it still takes.
  expect(asked[1]).toContain("You already know 1 of its 2 topics.");
  expect(asked[1]).toContain("About 40 XP to go");
  expect(app.requests().some((r) => r.url.endsWith("/ChooseCourse"))).toBe(false);
});

test("starts a subject over from the Course tab, after asking", async () => {
  const app = await open("./App.tsx", {
    ...signedIn({
      [`POST ${learningUrl}/GetDashboard`]: json({
        courseId: "algebra",
        subjectId: "math",
        diagnosed: true,
        stats: {},
        xp: {},
        canDecide: true,
      }),
      [`POST ${learningUrl}/RetakeDiagnostic`]: json({}),
      [`POST ${learningUrl}/ResetKnowledge`]: json({}),
    }),
    platform: "macos",
  });
  await app.keyboard.press("mod+3");
  await app.waitFor("text:Start over");
  // The decisions are folded away until opened.
  await app.press("text:Start over");
  const answers = ["Cancel", "Retake the diagnostic", "Reset the knowledge profile"];
  const asked: string[] = [];
  app.onDialog((dialog) => {
    asked.push(dialog.title ?? "");
    return answers.shift() ?? "Cancel";
  });
  const sent = (rpc: string) => app.requests().filter((r) => r.url.endsWith(`/${rpc}`)).length;
  await app.press("text:Retake the diagnostic");
  expect(sent("RetakeDiagnostic")).toBe(0);
  await app.press("text:Retake the diagnostic");
  await app.waitUntil(() => sent("RetakeDiagnostic") === 1);
  await app.press("text:Reset the knowledge profile");
  await app.waitUntil(() => sent("ResetKnowledge") === 1);
  expect(asked).toEqual(["Retake the diagnostic?", "Retake the diagnostic?", "Reset the knowledge profile?"]);
});

test("turns a purpose on and, after asking, off on the privacy page", async () => {
  const granted: string[] = [];
  let on = false;
  const app = await open("./App.tsx", {
    storage: { "ga.session": "tok.sig" },
    platform: "macos",
    width: 1200,
    height: 800,
    network: {
      ...settingsNetwork,
      [`POST ${privacyUrl}/ListConsents`]: () =>
        json({
          band: "BAND_TEEN",
          scopes: [
            { scope: "basic", inForce: true },
            { scope: "writing", inForce: on, canGrant: !on },
          ],
        }),
      [`POST ${privacyUrl}/GrantConsent`]: (request: { body?: string | null }) => {
        granted.push((JSON.parse(request.body ?? "{}") as { scope: string }).scope);
        on = true;
        return json({});
      },
      [`POST ${privacyUrl}/WithdrawConsent`]: () => {
        on = false;
        return json({});
      },
    },
  });
  await openSettings(app);
  await app.scroll("text:Contrast", 600);
  await app.press("text:Privacy and your data");
  await app.waitFor("text:AI-judged writing");
  expect(app.texts()).toContain("Under 18");
  await app.press("text:Turn on");
  await app.waitUntil(() => granted.includes("writing"));
  const asked: string[] = [];
  app.onDialog((dialog) => {
    asked.push(dialog.title ?? "");
    return "Turn off";
  });
  await app.press("text:Turn off >> nth=1");
  expect(asked).toEqual(["Turn this off?"]);
  await app.waitFor("text:Turn on");
});

test("makes an invitation code while a guardian has to agree", async () => {
  const app = await open("./App.tsx", {
    storage: { "ga.session": "tok.sig" },
    network: {
      ...network,
      ...accessIs("ACCESS_STATUS_NEEDS_GUARDIAN"),
      [`POST ${accountUrl}/CreateGuardianInvite`]: json({ code: "ABCD1234", expiresAt: "1767225600000" }),
    },
  });
  await app.waitFor("text:A guardian needs to agree first");
  await app.press("text:Invite a guardian");
  await app.waitFor("text:ABCD1234");
});

test("verifies a guardian with a signed form, then adds a child", async () => {
  let verification = "none";
  const forms: { contentType: string }[] = [];
  const children: { username: string; country: string }[] = [];
  const options = {
    storage: { "ga.session": "tok.sig" },
    platform: "macos" as const,
    network: {
      ...settingsNetwork,
      ...countries,
      [`POST ${privacyUrl}/GetAccess`]: json({ status: "ACCESS_STATUS_OK", band: "BAND_ADULT" }),
      [`POST ${accountUrl}/ListGuardedLearners`]: json({ learners: [] }),
      [`POST ${privacyUrl}/GetVerification`]: () => json({ status: verification }),
      [`POST ${privacyUrl}/SubmitVerification`]: (request: { body?: string | null }) => {
        forms.push(JSON.parse(request.body ?? "{}") as { contentType: string });
        verification = "pending";
        return json({});
      },
      [`POST ${privacyUrl}/AddChild`]: (request: { body?: string | null }) => {
        children.push(JSON.parse(request.body ?? "{}") as { username: string; country: string });
        return json({ learnerId: "kid2" });
      },
    },
  };
  const app = await open("./App.tsx", options);
  app.onPick((pick) =>
    pick.kind === "files" ? [{ name: "form.pdf", type: "application/pdf", data: new Uint8Array([37, 80, 68, 70]) }] : null,
  );
  await openSettings(app);
  await app.scroll("text:Contrast", 1500);
  await app.press("text:Learners you follow");
  await app.waitFor("text:Verify that you're a guardian");
  await app.press("text:Choose the signed form (PDF, PNG or JPEG)");
  await app.waitFor("text:Your form is waiting for a person to check it.");
  expect(forms.map((f) => f.contentType)).toEqual(["application/pdf"]);

  // Once a person approves the form, the page offers to add a child.
  verification = "approved";
  const later = await open("./App.tsx", options);
  await openSettings(later);
  await later.scroll("text:Contrast", 1500);
  await later.press("text:Learners you follow");
  await later.waitFor("text:Add a child");
  await later.type("label:Name", "Kid");
  await later.type("label:Username", "kid-2");
  await later.type("label:Password", "correct horse");
  await later.type("label:Confirm password", "correct horse");
  await later.press("label:Country or region");
  await later.press("text:United States");
  await later.press("label:Month and year of birth");
  await later.press("text:2016");
  await later.press("label:March");
  await later.press("role:button[Add child]");
  await later.waitFor("text:Added. Open the child's card to agree to lessons.");
  expect(children.map((c) => c.username)).toEqual(["kid-2"]);
});

test("lists a followed learner's courses on the learners page after the sidebar read the learners", async () => {
  const app = await open("./App.tsx", {
    storage: { "ga.session": "tok.sig" },
    platform: "macos",
    network: {
      ...settingsNetwork,
      [`POST ${privacyUrl}/GetAccess`]: json({ status: "ACCESS_STATUS_OK", band: "BAND_ADULT" }),
      [`POST ${accountUrl}/ListGuardedLearners`]: json({
        learners: [
          { learnerId: "kid1", name: "Kid", enrollments: [{ subjectId: "math", courseId: "algebra", stats: { learned: 1, total: 2 } }] },
        ],
      }),
    },
  });
  // The sidebar shows Learners once it has read that the account follows someone.
  await app.press("text:Learners");
  await app.waitFor("text:Kid");
  await app.waitFor("text:Algebra");
});

test("follows a learner with a code, opens on their Learn page and sets their daily limit", async () => {
  const limits: number[] = [];
  const app = await open("./App.tsx", {
    storage: { "ga.session": "tok.sig" },
    platform: "macos",
    network: {
      ...settingsNetwork,
      [`POST ${privacyUrl}/GetAccess`]: json({ status: "ACCESS_STATUS_OK", band: "BAND_ADULT" }),
      [`POST ${accountUrl}/ListGuardedLearners`]: json({ learners: [] }),
      [`POST ${accountUrl}/AcceptGuardianInvite`]: json({ learnerId: "kid1" }),
      [`POST ${accountUrl}/GetGuardedLearner`]: json({ learner: { learnerId: "kid1", name: "kid", xp: { today: 5 } }, enrollments: [] }),
      [`POST ${privacyUrl}/ListConsents`]: json({ band: "BAND_CHILD", managed: true, scopes: [{ scope: "basic", inForce: true }] }),
      [`POST ${privacyUrl}/SetTimeLimit`]: (request: { body?: string | null }) => {
        limits.push((JSON.parse(request.body ?? "{}") as { minutes: number }).minutes);
        return json({});
      },
    },
  });
  await openSettings(app);
  await app.scroll("text:Contrast", 1500);
  await app.press("text:Learners you follow");
  await app.waitFor("text:You are not following anyone yet.");
  await app.type("label:Invitation code", "ABCD1234");
  await app.press("role:button[Follow]");
  // The learner's page opens on their Learn page, where a guardian chooses the course of a subject not started.
  await app.waitFor("text:Choose a course in Mathematics");
  await app.press("text:Permissions and data");
  await app.waitFor("text:Child account");
  await app.scroll("text:Child account", 600);
  await app.press("text:30");
  await app.waitFor("text:Saved.");
  expect(limits).toEqual([30]);
});

test("reports a question from the player, says when today's reports are used up, then thanks", async () => {
  let reports = 0;
  const app = await open(
    "./App.tsx",
    signedIn({
      [`POST ${learningUrl}/GetDashboard`]: json({
        courseId: "algebra",
        subjectId: "math",
        diagnosed: true,
        tasks: [],
        active: { id: "s9", task: lessonTask },
        stats: { learned: 1, total: 2 },
        xp: {},
      }),
      [`POST ${learningUrl}/ListSessions`]: json({ sessions: [] }),
      [`POST ${learningUrl}/GetSession`]: json({
        session: {
          id: "s9",
          courseId: "algebra",
          task: lessonTask,
          question: {
            index: 2,
            problem: choiceProblem,
            feedback: true,
            lesson: { knowledgePoint: 0, knowledgePoints: 1, streak: 0, needed: 2 },
          },
        },
      }),
      [`POST ${learningUrl}/ReportContent`]: () => {
        reports += 1;
        return reports === 1
          ? {
              status: 429,
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ code: "resource_exhausted", message: "too many reports today" }),
            }
          : json({ reportId: "r1" });
      },
    }),
  );
  await app.press("text:Resume");
  await app.waitFor("text:Pick the even number");
  await app.press("role:button[Report a problem]");
  await app.waitFor("text:Don't write your name, email or other personal details.");
  // Nothing is sent before a kind is chosen.
  await expect(app.press("role:button[Send report]")).rejects.toMatchObject({ code: "ERR_NSH_TEST_DISABLED" });
  await app.press("label:My answer was marked wrongly");
  await app.type("label:What is wrong? (optional)", "Four is even");
  expect(app.texts()).toContain("488 characters left");
  await app.press("role:button[Send report]");
  await app.waitFor("text:You have sent the most reports allowed today. Thank you; come back tomorrow.");
  await app.press("role:button[Send report]");
  await app.waitFor("text:Thank you. We will look at it, and tell you here once it is fixed.");
  const sent = app.requests().filter((r) => r.url.endsWith("/ReportContent"));
  expect(sent.length).toBe(2);
  expect(JSON.parse(sent[1]?.body ?? "{}")).toEqual({
    courseId: "algebra",
    step: "question",
    sessionId: "s9",
    index: 2,
    kind: "wrong-verdict",
    comment: "Four is even",
  });
  await app.press("text:Close");
  expect(app.shows("Don't write your name, email or other personal details.")).toBe(false);
  expect(app.shows("Pick the even number")).toBe(true);
});

test("thanks the learner on Learn for reports that were fixed, until dismissed", async () => {
  let dismissed = false;
  const app = await open(
    "./App.tsx",
    signedIn({
      [`POST ${learningUrl}/GetDashboard`]: json({
        courseId: "algebra",
        subjectId: "math",
        diagnosed: true,
        tasks: [lessonTask],
        stats: { learned: 1, total: 2 },
        xp: {},
      }),
      [`POST ${learningUrl}/ListSessions`]: json({ sessions: [] }),
      [`POST ${learningUrl}/ListFixedReports`]: () =>
        json({
          reports: dismissed ? [] : [{ id: "f1", courseId: "algebra", step: "question", place: text("Linear equations", "一次方程") }],
        }),
      [`POST ${learningUrl}/DismissFixedReports`]: () => {
        dismissed = true;
        return json({});
      },
    }),
  );
  await app.waitFor("text:A problem you reported is fixed");
  expect(app.texts()).toContain("• a question in Linear equations");
  expect(app.texts()).toContain("Thank you for helping make the lessons better.");
  await app.press("label:Dismiss");
  expect(app.shows("A problem you reported is fixed")).toBe(false);
  const call = app.requests().find((r) => r.url.endsWith("/DismissFixedReports"));
  expect(JSON.parse(call?.body ?? "{}")).toEqual({ ids: ["f1"] });
});
