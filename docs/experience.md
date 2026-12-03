# Experience

> English | [简体中文](experience.zh-CN.md)

This document describes how Great Academy presents itself to learners and guardians: what belongs to a subject and what to the account, how pages are arranged on the web and in the apps, and who makes which decisions. The algorithms behind the pages are in [Learning Engine](learning-engine.md); the content in [Content](content.md).

## 1. Principles

1. **A subject is a space of its own.** Mathematics and English are studied apart: each has its current course, tasks, progress, history, goals and knowledge profile. Every page that belongs to a subject shows which one, so a learner always knows where they are.
2. **The account is shared.** Profile, plan, privacy, appearance, language, guardians and the league are the same in every subject.
3. **Learners study; supervisors decide.** Which course to take, when to retake the diagnostic, whether to reset the knowledge profile, the weekly goals and the end date are decisions of the learner's supervisor (§5). A learner who is not their own supervisor sees them and who makes them, and does not change them.
4. **A decision says when it is the right one.** Each decision explains what it changes and when it helps. One that cannot be undone asks again.
5. **A page opens at its top.** Arriving on a page neither focuses a field nor scrolls: the learner first sees its title and what it asks. Focus moves, and the page scrolls, only in answer to what the learner does, such as a new caption in a conversation or a question asked about a choice they made.

## 2. Subjects

**Identity.** A subject declares a `mark`, one or two characters (`∑` for mathematics, `Aa` for English), and a `hue` from 0 to 360 ([Content §1](content.md#1-concepts)). `subjectColors(hue, scheme, contrast)` in `libs/design` turns the hue into the colors of the subject's chip, tint and progress bars, held to the same contrast targets as the palettes and kept at least 20 degrees from the verdict colors. The subject's color marks where a learner is; the palette's accent stays the color of actions.

**The subject chip** is the mark on a tinted square beside the subject's name. It stands at the start of every subject page's header, on a session's bar, in the subject switcher, and before any course or topic shown outside its subject.

**What belongs to a subject:**

| Per subject | Per account |
| :--- | :--- |
| Current course and past courses | Profile, password, email |
| Tasks, sessions and their history | Plan and billing |
| Topic map and knowledge profile | Privacy, age and data |
| Diagnostic | Appearance and language |
| Weekly goals, pace and forecast | Guardians |
| End date | League, on the XP of all subjects |

XP is earned in a subject and counted there. The account's total is the sum, which the league and the account page show. The league page ranks the week's learners of the tier, with a line where the promotion zone ends and one where the demotion zone starts, and says how many days the week has left.

**Names.** Every account, a child's included, has a name and a username, both asked at sign-up or when a guardian adds a child, and both changed in Profile. The name is private: only the person and their guardians see it. The username signs in, as the email address does, and is the only name the league shows; a child's account, which has no email address, signs in with it alone. The league's settings hold only whether to take part.

**The current subject.** A learner who signs in or opens the app starts in the subject last studied, on any device: the one whose course had the latest task or was chosen last. A subject opened after that stays current until the page is reloaded, the app is closed or the learner signs out; the web catalog opens on the subject last opened in that browser.

## 3. Pages of a subject

Each subject has three pages, the same on the web and in the apps:

- **Learn** — what to do now: the course and how far it is, a path that starts with the task in progress or the next task lit up and goes on to the tasks after it, numbered in order, each card naming its kind and a lesson with the topics it builds on folded away, then apart from it the last few finished tasks, the latest first, each with the XP it earned out of its full XP, as 10/8 XP; the diagnostic or its report, the offer to start with an earlier course when the course needs more of them than its own ([Learning engine §9](learning-engine.md#9-diagnostic)); beside them the subject's total XP with today's, the weekly goals with the last 14 days, the forecast with other paces to compare, and the week's league.
- **Progress** — how far the learner is: the course's topic map, and beside it the same goals and forecast cards as Learn; the history of finished tasks opens from its head.
- **Course** — what is being learned: the current course and its outline, the other courses of the subject, and the decisions about them: changing course, retaking the diagnostic and resetting the knowledge profile.

A topic's page and a session belong to the subject of their course and show its chip.

**A session** has the same bar of steps on the web and in the apps, beside the way out. A session fills the screen without the header, sidebar or tab bar: its bar, with an × back to the subject, stays at the top while the learner scrolls, and below it stand the subject's chip, the kind of task, the step and the task's title. A lesson's bar has a group per knowledge point, each with its explanation, its worked example and its questions as segments, the questions still needed to pass it shown as to come and one asked again after a wrong answer added only once asked; other sessions have a segment per question. A segment is green or red once judged, a multistep problem's split into its parts. Each step gone through opens again, read only, from the bar, its arrows or ← and →: an explanation, a worked example with its full solution, or a question with the answer given and its verdict; the step in progress keeps what was written meanwhile. The explanation and the worked example are steps of their own, and the example shows its solution at once. The verdict on an answer appears in the question's card, in its color, with the message, the right answer and the solution, open after a wrong answer; Continue, or Return, moves on; it stands at the end of the card, in the flow of the content, as every action does. A right answer's mark springs in, a wrong one's shakes, unless the device asks for reduced motion. Check, or ⌘ or Ctrl with Return, checks an answer; Return alone does not, since it is easily pressed by mistake before an answer is finished. A finished session shows whether it passed, the accuracy in a ring and the XP earned counting up; the motion greets only the learner who has just finished, and a result opened again later, by the learner or a guardian, stands still. A review question's reference sits behind a "?" in its card, which says what it costs. A multistep problem's scenario stays pinned above its parts and folds away; each part asks only its own question, under the parts already answered.

**A quiz** is answered as an exam: a numbered sheet of its questions, any of which opens with a tap, the arrows or ← and →, the count answered and the time left. Each answer is saved, not judged, and may be changed until the quiz is handed in, except a multistep problem once its parts are begun. Handing in asks first, saying how many questions have no answer and how much time is left; when the time runs out, what is written is saved and the quiz handed in. The result then shows each question with its difficulty and its verdict.

**A task's result** shows the score and the XP earned against the task's full XP, then each question: its topic, its knowledge point (a lesson's questions stand under their knowledge points' titles), the time taken, whether it was late on a quiz, the answer given and, when wrong, the correct one and the solution. A review question offers its lesson as a reference, saying that a right answer after it earns half the credit; once opened, the reference stays above the question. A multistep problem shows "Part 2 of 3" while it is asked and is listed part by part, each part under the topic it practices. A lesson's result lists the topics it builds on, each marked known or not; a failed lesson's result names, as links, the key prerequisites to be reviewed before it comes back. The history opens the same results.

**Reporting a problem.** Under each step, a small flag, Report a problem, opens a form, the same on the web and in the apps: an explanation, a worked example, a question or the part of a multistep one being asked, a step gone through, a reading passage, each question of a result, the explanation and example of a topic's page, and, once a conversation has ended, each line of the tutor, or the conversation as a whole when its transcript was not kept. The learner picks what is wrong and may add a comment of up to 500 characters, with a reminder to leave out personal details, and is thanked. When a report is fixed, the Learn page says so above the path, with the steps fixed, until the learner dismisses it. A guardian's view of a learner offers neither ([Admin §7](admin.md#7-content-reports)).

**The history** groups finished tasks by day, newest first, each day with the XP it earned, and shows each task's XP against its full XP, a negative one in red. **A lesson's card** lists the topics it builds on, each marked known or not. **The topic map** shades each learned topic by how firmly it is held: six shades of the palette's accent, from just learned to many spaced reviews passed, so the map reads like a heat map; a topic not learned is a hollow dot, edged in the accent when it can be learned next and in red when its lesson waits on a review. A learned topic is either up to date or due for review, never both, and both count as learned; a due one is ringed in amber and carries a chip, as do the topics to learn next and those waiting, while a topic's memory shows on hover. Each unit is headed by how many of its topics are learned and a bar with one segment per topic, the firmest first and the ones not learned left empty, as long as the unit is next to the course's largest. The legend gives the count of learned topics with the scale of shades, then the other statuses. Each entry explains what it means: on hover where there is a pointer, and on a tap or press of its name in the legend, so a phone shows it too; a topic's own page states it under its title. Each unit is numbered 1, 2, 3 and each of its modules 1.1, 1.2. The course's bar on the learn and course pages is shaded the same way, the firmest first, with the share of the course learned beside it, rounded down so that 100% means every topic; the learn page shows nothing more under it, and its course title opens the progress page. Hovering the bar explains it; tapping or clicking it opens, over the page so that nothing below moves, a popover on a wide screen and a sheet from the bottom on a phone, with the course sequence as tabs and for the course picked, how many topics sit at each shade and its units, numbered, each with its own shaded bar and share. Below them and on the Progress page, a button opens the course's **knowledge graph**, as Math Academy's percentage does: over the whole screen, each topic of the course is a box above the topics of the course it builds on, shaded and marked as on the progress map, with a line to each topic that builds on it directly; a prerequisite outside the course is passed through to the nearest topics of the course below it. The graph opens fitted to the screen; it is dragged to move, zoomed with the wheel, a pinch or the buttons in its corner, and pointing at a topic, or tapping it on a phone, lights the topics it builds on. On the web a topic of the current course opens its page; the apps have no topic pages. The course sequence lists up to three courses taken before, oldest first, the current course, then up to three that follow it on the learner's route, which is inferred and not shown, the course set out for among them when the learner moved back from it ([Learning engine §9](learning-engine.md#9-diagnostic)); the progress page has it too above the map, and picking another course shows that course's map from the same learner state, its topics not linked, since a topic's page speaks of the current course. A finished course leads on by itself, as in Math Academy: the learner is promoted into the next course on their route, and the learn page says which course they finished until they start a task in the new one; reviews go on. Only a course that nothing follows stays, and the learn page then congratulates and points whoever chooses the course to the catalog.

**The subject switcher** opens from the chip in the header. It lists the learner's subjects, each with its current course and today's XP against its goal, and offers the subjects not yet started, which lead to their catalog. Its last entry is the **Course catalog**, so named to tell it apart from a subject's Course page.

## 4. Arrangement

**Web.**

| Path | Page |
| :--- | :--- |
| `/` | Signed out, the landing page; signed in, the current subject's Learn page |
| `/{subject}` | Learn |
| `/{subject}/progress` | Progress |
| `/{subject}/history` | History of finished tasks |
| `/{subject}/course` | Course |
| `/{subject}/topics/{topic}` | A topic to reread |
| `/session/{id}` | A task |
| `/landing` | The landing page, for everyone |
| `/subjects/{subject}` | A subject's public page |
| `/about` | Our approach: the vision and the principles |
| `/how-it-works` | How a course works: the diagnostic, tasks, lessons, reviews, quizzes, goals, and how it decides |
| `/science` | The research the courses are built on, with references |
| `/adults` | For adults coming back to a subject |
| `/families` | For guardians and homeschooling |
| `/faq` | Questions and answers, by topic |
| `/pricing` | The plans and their prices |
| `/blog`, `/blog/{post}` | The blog |
| `/docs/…` | The documentation for learners and guardians |
| `/courses` | The public catalog, one tab per subject |
| `/courses/{course}` | A course's public page |
| `/settings` | The account |
| `/guardian`, `/guardian/{learner}` | A guardian's learners, and one learner |
| `/league` | The league |

The header holds the logo, the subject chip with the switcher, the subject's three pages, and at the right the league and the account menu. Outside a subject (the catalog, the account, the league) the chip is replaced by the page's name. On a screen at least 1024 pixels wide a signed-in learner gets a sidebar instead, as in the desktop apps: the logo, with the name beside it once the sidebar is wide enough, the subject chip with the switcher, the subject's three pages, then the league and the learners followed, and at its foot the learner's name, which opens the account menu with the course catalog; the language sits at the page's top right. Dragging the sidebar's edge widens or narrows it between 160 and 320 pixels, the browser remembers the width, and it starts at, and a double click returns it to, the narrowest.

**Apps.** On a desktop the window has no title bar of the system's and the sidebar is laid out as the web's, the window controls in place of its logo: the subject chip, which opens the switcher, then the subject's three pages; More, with the league and the learners followed when there are any; at its foot the learner's name opens the account menu, as the web's does (the name and email beside the theme's switch, then the course catalog, the learners followed, the settings, signing out). As on the web it always shows in full, its edge resizes it between 160 and 320 points from the narrowest, which a double click returns it to, and the language sits at the window's top right. The subject's pages have no header, as on the web, and lay their content out as its pages do: the course across the top, the cards in a column beside the path below it; a page opened over them has a back button and its title at its top, on its own background beside the sidebar, with no bar across it. On a phone the top bar's title is the subject chip, the tab bar holds Learn, Progress, Course and Me, and Me holds the account. The settings' Account security lists changing the password, signing out and deleting the account; each of the two forms opens as its own page, on the web as in the apps.

**Catalog.** The catalog shows one subject at a time, chosen by tabs at its top; its shelves (grades, exams, university) are the subject's own. Every course in it opens its course page, the learner's current ones too. A course page names its subject with the chip.

**Course roadmap.** Below the shelves, on the web and in the apps, the catalog draws the subject's courses as a map: the first courses at the bottom, each course one row above the highest course it builds on, and a line from each course to the courses that build on it directly. A course is joined to one it reaches through another only through that one. Each box opens the course's page; pointing at a box lights the courses it builds on, and the learner's current courses are filled in. On a phone, which has no pointer, the first tap on a box lights it and a second opens the course. A map wider than the screen scrolls sideways inside its frame.

**Landing pages.** Great Academy presents itself as a faster way to learn: learn faster and remember what you learn, the fundamentals learned quickly and kept, with time left to go further. It speaks to children and to adults, who are welcome and encouraged to learn here too, whether on their own, homeschooling or alongside school; AI is mentioned only where it does something, as in reading writing. The landing page speaks to guardians and to learners who study alone, and says little about money. In order: the promise, with the main action and whom it serves, beside a Learn page in miniature; the number of courses and subjects, read from the live catalog, the subjects counted as so far; how much study time is usually lost, with a picture of the same subject learned the usual way and on Great Academy, a card for each kind of learner (on their own, adults learning again, homeschooling, alongside school) and a link to the approach; a card per subject with what it teaches, leading to its page, and a line that more subjects are on the way; how a course decides for each learner; a question of each subject to answer, with what each answer shows; what a guardian sees and decides, beside a guardian's card in miniature; the courses of each subject on their shelves; questions and answers, beside a picture on screens wider than a phone; and a last call to begin. The prices, read from the server, and the refund of the first month (the only trial, [Billing §5](billing.md)) are on `/pricing`, with questions about paying. `/about` sets out the vision, beside a picture of knowledge built on its fundamentals, what AI does and does not do for a learner, the principles every course follows, whom it serves, the research it builds on, Math Academy's among it, with a picture of each of its four ideas, and what Great Academy will not do. Four more pages explain the product in depth, each with its own picture: `/how-it-works` follows a course from the diagnostic through tasks, lessons, reviews (with a picture of memory fading and restored, the reviews spreading out), quizzes, XP, goals and the forecast, and ends with how a course decides, beside a picture of a course's graph with its frontier; `/science` sets out eight ideas from research, each with what research found and what the courses do with it, three ways of studying research finds of little help, and the works cited, in the language they were published in; `/adults` says why adults learn quickly here, where they start in each subject, and how learning fits a working week; `/families` covers children's and teens' accounts, what a guardian decides and sees, homeschooling and learning alongside school, and a child's data. `/faq` gathers the questions in groups, with the groups listed to jump to. Its facts are the engine's and billing's, and the pages say nothing those documents do not. The blog lists a featured post, the next ones and all of them by category, each with a cover drawn from its category's colors; the documentation explains the product to learners and guardians, in fumadocs' layout with its own search. Every claim is one the product keeps: no reviews, ratings or figures it does not have. A subject's public page, `/subjects/{subject}`, says what the subject teaches and which standards it follows, offers its question, lists its courses, and repeats how a course teaches; it has its own title and description for search engines. The landing pages wear the logo's burgundy in place of the palette's accent, in both schemes; their header, and a signed-out visitor's on every page, offers the subjects in a menu, a menu of the method (how it works, the science, the approach, the questions) and one of whom it is for (adults, families), pricing, the blog and the docs, folded into one menu below the width of a laptop, and holds the language, beside it for a signed-out visitor the theme (a button that opens system, light and dark), and Get started, which leads to sign-up, or for a signed-in visitor Go to my learning. The legal pages share the landing pages' header, colors, last call to begin and footer, whose Learn more column lists the explaining pages. The public pages, the documentation and the pages of signing up, signing in and resetting a password included, always wear the default palette with the logo's burgundy: of the settings of Appearance only light or dark reaches them, the rest apply to a learner's own pages, and the footer offers no Appearance link. In the dark their text and links take a lighter burgundy, and buttons keep the logo's. They use no colors but the burgundy, the subjects' own colors and grays: what is learned or right is burgundy, what is missed or wrong is gray, in the pictures as in the answer to the landing page's question. The pictures show ideas, never figures.

## 5. Supervision

**The supervisor** of a learner decides for them:

- an adult supervises themselves;
- a minor is supervised by their guardians, any of whom decides;
- a teen with no guardian supervises themselves until a guardian follows them. A child always has a guardian, who made their account.

**Decisions of a subject:**

| Decision | Where | When it helps |
| :--- | :--- | :--- |
| Change course | Course | The course is too easy or too hard, or a new goal (a grade, an exam). Progress is kept; the confirmation shows which of the new course's topics are already known and the forecast. |
| Retake the diagnostic | Course | After a break of more than ten weeks, or learning outside Great Academy. The topics the diagnostic placed are asked again; topics taught in lessons stay, and their reviews correct them. It asks again before it acts. |
| Reset the knowledge profile | Course | When the record cannot be trusted: work done with outside help or tools, or a profile far from what the learner knows. Inference starts again from the reset; the history and XP stay. It asks again before it acts. |
| Weekly goals | Learn, Progress | The XP to earn on each weekday in this subject. |
| End date | Learn, Progress | When the course should be finished; the forecast then says whether the pace is enough and what daily XP would be. |

A guardian makes these decisions on the learner's page, which has the same subject switcher and shows the learner's Learn, Progress and Course pages read-only, with the decisions enabled. A learner who is not their own supervisor sees each decision's current value and the words "Your guardian decides", without a control; the diagnostic report, which only asks for a decision, is not shown to them at all.

## 6. Guardians

The guardian's list shows each learner with their subjects' chips and, per subject, today's and this week's XP against the goals. A learner's page opens on the subject most recently worked in.

From the learner's recent tasks, whose See all turns to the history on their Progress page, and from that history a guardian opens any finished task, read-only, with only a way back: its result as the learner saw it, and for a diagnostic each question with the answer given and the solution, which the learner's own result does not list ([Learning engine §9](learning-engine.md#9-diagnostic)). A task in progress does not open.
