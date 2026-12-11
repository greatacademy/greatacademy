# Math Content Progress

Several coding agents write mathematics content at the same time. This file is how they claim work and hand it over. It is a convention, not a lock: read it before starting, keep your own row current, and commit changes to it promptly.

The course catalog and outlines are in [docs/math-curriculum.md](../../docs/math-curriculum.md) and [docs/math-courses/](../../docs/math-courses/). Follow [AGENTS.md](../../AGENTS.md) for everything else.

## Rules

1. **Claim by course.** Pick an open row in the board below. Write your agent name in *Owner*, set *Status* to `in progress`, and commit only that change (`docs: claim <course> in content progress`) before you write any content. Never take a row someone else owns. If an owner seems gone, ask the user.
2. **Own your files.** Put a course's topics in `content/math/src/topics/<course-id>-*.ts`, for example `linear-algebra-matrices.ts`. Edit only your own topic files. If you need a helper from another file, export it with a minimal change and commit that change on its own.
3. **Topic ids are global.** Before you create a topic, search for its id (`grep -rn 'id: "<id>"' content/math/src`). Many topics appear in several courses: reuse the existing topic in your course definition instead of writing it again. Outline topics that are missing from the code are listed in the course outlines.
4. **Missing prerequisites.** If a topic you need belongs to another course:
   - If that course is claimed, add a line under *Requests*. Until it lands, point at the closest existing topic.
   - If that course is open, write the topic yourself in a file named after that course, and add a line under *Handoffs*.
5. **Shared files: small edits, committed at once.** These files are shared:
   - `content/math/src/shards/<shard>.ts`: add one import and one spread per topic file, in the shard of its stretch of the curriculum. Added knowledge points go through a map in the map list of each shard it touches.
   - `content/math/src/courses.ts`: add your `CourseDef` at the end.
   - `docs/content*.md` and `docs/roadmap*.md`.
   - This file.

   Change only your own lines, and commit right after the edit together with the content it registers. Never reformat or reorder other agents' lines.
6. **Commit only your own paths.** Stage files by name (`git add content/math/src/topics/linear-algebra-*.ts …`), never `git add -A` or `git add .`.
   - Run `pnpm nx affected -t typecheck test lint` before each commit.
   - If a check fails only because of another agent's uncommitted file, do not touch that file. Note it under *Requests* and wait.
   - If agents work in separate clones or worktrees, run `git pull --rebase` before committing and pushing.
7. **Finish a course.** A course is done when all of these are in place:
   - Its topics are written.
   - Its `CourseDef` is in `courses.ts`.
   - `pnpm nx run-many -t typecheck test lint` passes.
   - `docs/content.md` and `docs/roadmap.md` (and their `.zh-CN.md` versions) mention it.

   Then set *Status* to `done`, clear *Owner*, and claim the next row whose prerequisites are done.

## Improving Written Courses

All courses on the board are written; most remaining work improves them. To find it, run the audit:

```bash
pnpm nx run audit:audit -- /tmp/audit.md
```

The report lists outline topics missing from each course and the findings of heuristic checks, such as explanations under 15 words of prose, terse solutions, knowledge points with no `wrong` responses and visual topics without a figure. Findings are leads, not errors: confirm each one before changing content. Regenerate the report before starting rather than reusing an old one.

- Claim improvement work by course and check in *Notes* (for example "explanations"), and follow the rules above for files and commits.
- Every knowledge point explains its idea in at least 15 words of prose, and `content/math/src/content.test.ts` enforces this for every course; new knowledge points must meet it too.
- Every topic written by hand has at least two knowledge points; topics built by factories (`proofKp`, `placeValueKPs` and the like) get theirs from the factory. Solutions say why each step is taken, not only the result.
- *Two-option choice*: Abstract Algebra and Methods of Proof turn these into questions over four cases through `oneOfFourTopic`, except for questions with a Cayley table. The 45 that remain are questions about a figure, questions with long prompts and questions whose options are named things, where a yes-or-no check of one fact is reasonable; review them only where they dominate a course.
- *Exam lessons*: every SAT and ACT exam topic has a lesson of its own in `topics/exam-lessons-sat.ts` or `exam-lessons-act.ts`, on the method of its two kinds of questions; a test requires one for each topic, so a new exam topic needs one too.
- *Solution with no relation and under 10 words of prose*: a worked example shows the steps a learner cannot see yet, so a solution that only names the result, or says "compute" without computing, is a lead to fill in. The early grades and naming questions keep short solutions on purpose, such as "One of $10$ equal parts is $\\frac{1}{10}$"; read the rest.
- `tools/audit/src/aliases.ts` lists outline titles that a topic covers under another title. A course with one of those topics covers the entry, so the report lists only real gaps; add an entry only after reading the topic.
- These findings are known false positives; review them only after a content change:
  - *visual topic without a figure*: titles that say "graphing calculator" or "significant figures", where the problems use tables or no picture. Also exam topics where a figure adds nothing or gives the answer away: the equations of circles, Classifying Triangles, Describing Behavior of a Function Graph, and Finding a Net Cost or Profit, whose title only contains "net".
  - *canonical answer appears in the prompt*: questions where the answer is an equal quantity named in the prompt, such as $\sin T = \cos S$ or $\varnothing$ in the input instructions.
  - *topic in no course*: older topics whose ids must stay. Most are computed foundations, because course topics list them as prerequisites.
  - *duplicate topic titles*: an exam topic shares its outline title with the Fundamentals topic it builds on (about 60 findings). Also `units-of-time` and `units-of-time-and-elapsed-time`, and `mean-of-a-data-set` and `the-mean-of-a-data-set`, are different topics with one outline title, and no course contains both.

## Teaching Standard

Every topic of the subject is rewritten to the teaching standard of [docs/content.md §4](../../docs/content.md#4-knowledge-points-and-generators): a topic introduction, explanations that teach why and end with a callout on the typical mistake, and solutions worked step by step, with figures where the picture changes and a check. A topic is done when its id is in `taughtTopics` (`src/teaching-standard.ts`), whose test holds it to the standard, together with the knowledge points other files add to it; add the ids of a file's topics there as they are rewritten. When a whole course is done, its id goes into `taughtCourses`, the test then holds every topic of the course, and its topics leave `taughtTopics`. Solutions are written with the helpers of `src/solution-kit.ts` (signs, terms, chains of equations, value tables, prompts that list solutions); a helper that two files need goes there rather than into a second copy.

Work is claimed by file, with the same rules as the board. Helpers do not commit: whoever coordinates reads each file's work, redoes the mathematics of sampled solutions, and commits a file's topics together with only their ids, so that every commit passes the gate.

### Stages

Counts are topics not already counted in an earlier course of the same row; courses made only of other courses' topics (Integrated Math, Mathematical Foundations, Mathematical Methods for the Physical Sciences) are done when those are.

| Stage | Courses | Topics | Standard adapted |
| :--- | :--- | ---: | :--- |
| 0 | Algebra I | 234 | Pilot. Before stage 1: merge the helpers written along the way (`signed`, `paren`, checks of equations and the like) into one shared module; make the gate hold whole courses; walk a few lessons on the web and the phones against Math Academy, and revise the standard |
| 1 | Geometry, Algebra II, Precalculus | 610 | Geometry draws every step of an argument |
| 2 | AP Calculus AB and BC, Calculus I and II | 341 | A check differentiates an antiderivative, puts a derivative back on the graph, or estimates a limit numerically |
| 3 | 1st to 8th Grade, Prealgebra | 887 | The introduction is a small scene, sentences are short, every knowledge point has a picture (number line, area or bar model), and a callout names one mistake |
| 4 | University courses | 1,283 | A solution gives the reason for each step (definition, theorem); a check tries a special case or that every hypothesis was used |
| 5 | SAT and ACT | 813 | The 597 practice-only topics get no introduction; solutions are worked in steps with a check, and callouts give strategy, such as when trying the options is faster; the gate has a variant for them |

Two helpers work at a time through stage 1; stage 4, whose courses share few files, may take more.

### Algebra I

| File | Algebra I topics | Status | Owner | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `lines.ts` | 20 | done | | `point-slope-form` is the model |
| `exponential-functions.ts` | 22 | done | |  |
| `quadratic-functions.ts` | 18 | done | |  |
| `functions.ts` | 18 | done | |  |
| `quadratic-equations.ts` | 17 | done | |  |
| `sequences.ts` | 16 | done | |  |
| `compound-inequalities.ts` | 14 | done | |  |
| `absolute-value.ts` | 14 | done | |  |
| `units.ts` | 13 | done | |  |
| `two-variable-models.ts` | 13 | done | |  |
| `radical-expressions.ts` | 12 | done | |  |
| `polynomials.ts` | 12 | done | |  |
| `linear-equations.ts` | 12 | done | |  |
| `factoring.ts` | 8 | done | |  |
| `rational-expressions.ts` | 7 | done | |  |
| `bivariate-statistics.ts` | 7 | done | |  |
| `algebra-i-approximating-systems.ts` | 2 | done | |  |
| `algebra-ii-polynomials.ts` | 1 | done | |  |
| SAT and ACT files | 8 | done | | Algebra I topics defined with the exam topics; their factories are unchanged |

Stage 0 is done. Walking its lessons against Math Academy's on the same topics found the solutions as complete (a drawing per step, a check, a reason for each wrong option) and led to three changes kept for every later stage: an introduction works an instance of its own, not the one the first explanation walks through; the reasons for wrong options are set off from the options (`- option: reason`); and the helpers of `src/solution-kit.ts` replace private copies. The generator tests run in eight shards, since solutions written to the standard take longer to sample.

### Geometry

| File | Geometry topics | Status | Owner | Notes |
| :--- | ---: | :--- | :--- | :--- |
| `geometry-solids.ts` | 23 | done | |  |
| `geometry-proof-congruence-similarity.ts` | 13 | done | |  |
| `geometry-circle-theorems.ts` | 13 | done | |  |
| `geometry-trigonometry.ts` | 13 | done | |  |
| `probability.ts` | 13 | done | |  |
| `combinatorics.ts` | 13 | done | |  |
| `geometry-similarity.ts` | 12 | done | |  |
| `geometry-circles.ts` | 10 | done | |  |
| `geometry-triangles-trigonometry.ts` | 9 | done | |  |
| `geometry-coordinate.ts` | 9 | done | |  |
| `geometry-coordinate-circles.ts` | 9 | done | |  |
| `geometry-congruence.ts` | 8 | done | |  |
| `geometry-transformations.ts` | 7 | done | |  |
| `geometry-radians.ts` | 4 | done | |  |
| other files | 21 | done | | Counted here by mistake: all 21 are defined in the geometry-*.ts files, `probability.ts` and `combinatorics.ts`, and were written with them |

### Algebra II

| File | Algebra II topics | Status | Owner | Notes |
| :--- | ---: | :--- | :--- | :--- |
| `algebra-ii-log-equations.ts` | 19 | done | |  |
| `algebra-ii-polynomial-theorems.ts` | 16 | done | |  |
| `algebra-ii-trigonometric-graphs.ts` | 14 | done | |  |
| `algebra-ii-trigonometric-transformations.ts` | 16 | done | |  |
| `algebra-ii-transformations.ts` | 12 | done | |  |
| `algebra-ii-logarithms.ts` | 14 | done | |  |
| `algebra-ii-radical-functions.ts` | 11 | done | |  |
| `algebra-ii-unit-circle.ts` | 11 | done | |  |
| `algebra-ii-inverses.ts` | 8 | done | |  |
| `algebra-ii-conics.ts` | 9 | done | |  |
| `algebra-ii-polynomials.ts` | 10 | done | |  |
| `algebra-ii-factoring.ts` | 8 | done | |  |
| `algebra-ii-rational-radical.ts` | 7 | done | |  |
| `algebra-ii-functions.ts` | 5 | done | |  |
| `algebra-ii-polynomial-graphs.ts` | 5 | done | |  |
| `algebra-ii-reciprocal-functions.ts` | 6 | done | |  |
| `algebra-ii-general-triangles.ts` | 5 | done | |  |
| other files | 1 | done | | `act-fundamentals-reasoning-algebra.ts` (1); the other 9 counted here were already taught |

### Precalculus

| File | Precalculus topics | Status | Owner | Notes |
| :--- | ---: | :--- | :--- | :--- |
| `precalculus-trigonometric-identities.ts` | 27 | done | |  |
| `precalculus-inequalities.ts` | 21 | done | |  |
| `precalculus-matrices.ts` | 20 | done | |  |
| `precalculus-conic-sections.ts` | 20 | done | |  |
| `precalculus-series.ts` | 18 | done | |  |
| `precalculus-linear-transformations.ts` | 17 | done | |  |
| `precalculus-parametric-polar.ts` | 16 | done | |  |
| `precalculus-vectors-3d.ts` | 15 | done | |  |
| `precalculus-rational-functions.ts` | 16 | done | |  |
| `precalculus-trigonometric-equations.ts` | 15 | done | |  |
| `precalculus-vectors-2d.ts` | 15 | done | |  |
| `precalculus-complex-numbers.ts` | 15 | done | |  |
| `precalculus-random-variables.ts` | 14 | done | |  |
| `precalculus-de-moivre.ts` | 13 | done | |  |
| `precalculus-statistics.ts` | 12 | done | |  |

### Calculus

Stage 2: AP Calculus AB and BC, Calculus I and II. Counts are topics of these courses not already counted in Precalculus.

| File | Calculus topics | Status | Owner | Notes |
| :--- | ---: | :--- | :--- | :--- |
| `calculus-i-limits.ts` | 18 | done | |  |
| `calculus-i-limit-techniques.ts` | 13 | done | |  |
| `calculus-i-continuity.ts` | 13 | done | |  |
| `calculus-i-differentiation.ts` | 9 | done | |  |
| `calculus-i-derivative-rules.ts` | 12 | done | |  |
| `calculus-i-chain-rule.ts` | 7 | done | |  |
| `calculus-i-implicit-inverse.ts` | 11 | done | |  |
| `calculus-i-hyperbolic.ts` | 6 | done | |  |
| `calculus-i-contextual.ts` | 16 | done | |  |
| `calculus-i-extrema.ts` | 11 | done | |  |
| `calculus-i-curves.ts` | 8 | done | |  |
| `calculus-i-optimization.ts` | 14 | done | |  |
| `calculus-i-antiderivatives.ts` | 10 | done | |  |
| `calculus-i-riemann.ts` | 12 | done | |  |
| `calculus-i-accumulation.ts` | 12 | done | |  |
| `calculus-ii-substitution.ts` | 17 | done | |  |
| `calculus-ii-identities-parts.ts` | 12 | done | |  |
| `calculus-ii-fractions-improper.ts` | 12 | done | |  |
| `calculus-ii-areas.ts` | 11 | done | |  |
| `calculus-ii-revolution.ts` | 9 | done | |  |
| `calculus-ii-motion.ts` | 6 | done | |  |
| `calculus-ii-differential-equations.ts` | 23 | done | |  |
| `calculus-ii-parametric.ts` | 6 | done | |  |
| `calculus-ii-polar.ts` | 10 | done | |  |
| `calculus-ii-vectors.ts` | 8 | done | |  |
| `calculus-ii-sequences.ts` | 19 | done | |  |
| `calculus-ii-convergence.ts` | 13 | done | |  |
| `calculus-ii-taylor.ts` | 14 | done | |  |
| `ap-calculus-technology.ts` | 9 | done | |  |
| other files | 18 | done | | Already taught by earlier stages when checked on 2026-11-23 |

### Grades 1 to 8 and Prealgebra

Stage 3 is done: 1st to 8th Grade Math and Prealgebra are held to the standard as whole courses, and `taughtTopics` is empty. Third knowledge points written outside a helper's files were exported from the topic's own file and wired into the `deeper-*.ts` entry by whoever coordinates.

### University courses

Stages 4 and 5 were reopened on 2026-11-25 and are written by whoever coordinates, with up to two helpers on disjoint files since that evening. Stage 4 goes course by course in the order of prerequisites: Methods of Proof, Linear Algebra, Multivariable Calculus, Differential Equations, Discrete Mathematics, Probability & Statistics, Abstract Algebra, Number Theory, Real Analysis, Complex Analysis, Linear Programming, Partial Differential Equations and Machine Learning. Stage 5, SAT and ACT, follows, starting with the gate's variant for practice-only topics. Each file's topics go into `taughtTopics` when it is committed, and a finished course moves into `taughtCourses`.

| File | Topics | Status | Owner | Notes |
| :--- | ---: | :--- | :--- | :--- |
| `methods-of-proof-logic.ts` | 13 | done | coordinator | third points in `deeper-methods-of-proof.ts` and `deeper-methods-of-proof-third.ts` too |
| `methods-of-proof-predicates.ts` | 17 | done | coordinator | third points in `deeper-methods-of-proof.ts`, `deeper-methods-of-proof-third.ts` and `deeper-figures-proofs-algebra-numbers.ts` too |
| `methods-of-proof-sets.ts` | 13 | done | coordinator | third points in `deeper-methods-of-proof.ts`, `deeper-methods-of-proof-third.ts`, `deeper-figures-proofs-algebra-numbers.ts`, `deeper-figures-methods-of-proof.ts` and `figure-reading-more.ts` too |
| `methods-of-proof-proofs.ts` | 15 | done | coordinator | third points in `deeper-methods-of-proof.ts` and `deeper-methods-of-proof-third.ts` too |
| `methods-of-proof-relations.ts` | 15 | done | coordinator | third points in `deeper-methods-of-proof.ts`, `deeper-methods-of-proof-third-2.ts`, `deeper-figures-proofs-algebra-numbers.ts`, `deeper-figures-methods-of-proof.ts` and `figure-reading-more.ts` too |
| `methods-of-proof-functions.ts` | 19 | done | coordinator | third points in `deeper-methods-of-proof.ts`, `deeper-methods-of-proof-third-2.ts`, `deeper-figures-proofs-algebra-numbers.ts`, `deeper-figures-methods-of-proof.ts` and `figure-reading-more.ts` too |
| `methods-of-proof-number-theory.ts` | 13 | done | coordinator | third points in `deeper-methods-of-proof.ts`, `deeper-methods-of-proof-third-2.ts`, `deeper-figures-proofs-algebra-numbers.ts`, `deeper-figures-number-theory.ts` and `figure-reading-college.ts` too |
| `methods-of-proof-congruence.ts` | 14 | done | coordinator | third points in `deeper-methods-of-proof.ts`, `deeper-methods-of-proof-third-2.ts`, `deeper-figures-proofs-algebra-numbers.ts`, `deeper-figures-number-theory.ts`, `deeper-number-theory.ts` and `figure-reading-college.ts` too; `numeric` in `figure-reading-more.ts` takes mistakes |
| `linear-algebra-preliminaries.ts` | 25 | done | coordinator | the 16 set topics and the 9 line and plane topics, with third points in `deeper-linear-algebra-third.ts`, `deeper-linear-algebra.ts`, `deeper-methods-of-proof.ts`, `deeper-figures-methods-of-proof.ts`, `deeper-figures-proofs-algebra-numbers.ts`, `deeper-figures-linear-algebra.ts`, `deeper-figures-linear-algebra-2.ts`, `figure-reading.ts` and `figure-reading-more.ts` |
| `linear-algebra-matrices.ts` | 36 | done | coordinator, helper A | the determinant, elimination, elementary-matrix, inverse and LU topics, with third points in `deeper-linear-algebra.ts`, `deeper-linear-algebra-third.ts`, `deeper-discrete-mathematics.ts`, `deeper-figures-linear-algebra.ts` and `deeper-figures-linear-algebra-2.ts` |
| `linear-algebra-vector-spaces.ts` | 27 | done | coordinator, helper A | vectors in n-space through dimension in abstract vector spaces, with third points in `deeper-linear-algebra.ts`, `deeper-linear-algebra-third.ts`, `deeper-figures-linear-algebra.ts`, `deeper-figures-linear-algebra-2.ts`, `deeper-abstract-algebra.ts` and `figure-reading-more.ts` |
| `linear-algebra-transformations-eigenvalues.ts` | 39 | done | coordinator, helper A | linear maps, their matrices, kernels and images, eigenvalues, diagonalization and complex eigenvalues, generalized eigenvectors, Jordan forms and matrix functions, with third points in `deeper-linear-algebra.ts`, `deeper-linear-algebra-third.ts`, `deeper-linear-algebra-third-2.ts`, `figure-reading-more.ts`, `deeper-figures-linear-algebra.ts`, `deeper-figures-linear-algebra-2.ts` and `figure-reading.ts` |
| `linear-algebra-projections.ts` | 25 | done | coordinator, helper A | dot products, norms, inner products, orthogonality, orthogonal matrices, projections, Gram-Schmidt and QR, with third points in `deeper-linear-algebra.ts`, `deeper-linear-algebra-third-2.ts`, `deeper-figures-linear-algebra.ts` and `deeper-figures-linear-algebra-2.ts` |
| `linear-algebra-quadratic-forms-applications.ts` | 29 | done | coordinator, helper A | symmetric matrices, the spectral theorem, bilinear and quadratic forms, definiteness, quadratic curves, constrained extrema, singular values and the SVD, least squares, Markov chains and regression, with third points in `deeper-linear-algebra.ts`, `deeper-linear-algebra-third-2.ts`, `deeper-figures-linear-algebra.ts`, `deeper-figures-linear-algebra-2.ts` and `figure-reading-more.ts` |
| `multivariable-calculus-vector-functions.ts` | 27 | done | coordinator, helper B | vector functions, curvature and vector fields, with third points in `deeper-multivariable-calculus.ts`, `deeper-multivariable-calculus-third.ts`, `deeper-figures-multivariable-calculus.ts`, `deeper-figures-multivariable-calculus-2.ts` and `figure-reading.ts` |
| `multivariable-calculus-multivariable-functions.ts` | 53 | done | coordinator, helper B | from interior points through the chain rule, transformations and Jacobians, extrema, Lagrange multipliers and Newton's method, with third points in `deeper-multivariable-calculus.ts`, `deeper-multivariable-calculus-third.ts`, `deeper-figures-multivariable-calculus.ts`, `deeper-figures-multivariable-calculus-2.ts`, `figure-reading.ts` and `figure-reading-more.ts` |
| `multivariable-calculus-multiple-integrals.ts` | 36 | done | coordinator, helper B | double sums, Riemann sums, double and triple integrals in polar, cylindrical and spherical coordinates, and changes of variables, with third points in `deeper-multivariable-calculus.ts`, `deeper-multivariable-calculus-third.ts`, `deeper-multivariable-calculus-third-2.ts`, `deeper-figures-multivariable-calculus.ts`, `deeper-figures-multivariable-calculus-2.ts` and `figure-reading.ts` |
| `multivariable-calculus-line-integrals.ts` | 36 | done | coordinator, helper B | curves, scalar line integrals, line integrals with respect to x and y, and vector line integrals, conservative fields, flux and Green's theorem, with third points in `deeper-multivariable-calculus.ts`, `deeper-figures-multivariable-calculus.ts`, `deeper-multivariable-calculus-third-2.ts`, `deeper-figures-multivariable-calculus-2.ts` and `figure-reading-more.ts` |
| `multivariable-calculus-surface-integrals.ts` | 17 | done | coordinator, helper B | parametric surfaces and their tangent planes, surface areas, surface integrals, flux, the divergence theorem and Stokes' theorem, with third points in `deeper-multivariable-calculus.ts`, `deeper-multivariable-calculus-third-2.ts` and `figure-reading.ts` |
| `multivariable-calculus-applications.ts` | 19 | done | coordinator, helper B | motion, work, averages, mass, centers of mass, moments of inertia and probability densities, with third points in `deeper-multivariable-calculus.ts`, `deeper-multivariable-calculus-third-2.ts`, `deeper-figures-multivariable-calculus.ts`, `deeper-figures-multivariable-calculus-2.ts`, `deeper-figures-probability-and-statistics.ts` and `deeper-figures-probability-and-statistics-2.ts`, `deeper-differential-equations.ts` and `deeper-differential-equations-third.ts` |
| `differential-equations-first-order.ts` | 18 | done | coordinator, helper A | first-order linear equations, substitutions, homogeneous, exact, Bernoulli, Riccati, Clairaut and d'Alembert equations, phase lines and equilibria, with third points in `deeper-differential-equations.ts`, `deeper-differential-equations-third.ts`, `deeper-figures-differential-equations.ts` and `figure-reading.ts` |
| `differential-equations-linear.ts` | 29 | done | coordinator, helper A | differential operators, superposition, reduction of order, independence and Abel's identity, constant-coefficient homogeneous equations, undetermined coefficients, Cauchy-Euler equations, variation of parameters, oscillators and circuits, with third points in `deeper-differential-equations.ts`, `deeper-differential-equations-third.ts`, `deeper-figures-differential-equations.ts` and `deeper-figures-differential-equations-2.ts` |
| `differential-equations-systems.ts` | 27 | done | coordinator, helper A | first-order systems, independence and general solutions, eigenvalue methods for distinct, repeated and complex eigenvalues, inhomogeneous systems, phase portraits and stability, matrix exponentials, fundamental matrices, variation of parameters and the Lotka-Volterra models, with third points in `deeper-differential-equations.ts`, `deeper-differential-equations-third.ts`, `deeper-differential-equations-third-2.ts`, `deeper-figures-differential-equations.ts`, `deeper-figures-differential-equations-2.ts` and `figure-reading.ts` |
| `differential-equations-modeling.ts` | 11 | done | coordinator, helper A | mixture problems, orthogonal trajectories, inhibited growth and decay, falling bodies with linear and quadratic drag, gravitation, escape velocity and RL and RC circuits, with third points in `deeper-differential-equations.ts`, `deeper-differential-equations-third.ts` and `deeper-figures-differential-equations-2.ts` |
| `differential-equations-laplace.ts` | 17 | done | coordinator, helper A | the unit step, piecewise continuity, Laplace transforms and their linearity, derivatives, integrals and shifting theorems, inverse transforms, and solving first-order, second-order and systems of ODEs with them, with third points in `deeper-differential-equations.ts`, `deeper-differential-equations-third-2.ts`, `deeper-figures-differential-equations.ts` and `figure-reading-more.ts` |
| `differential-equations-bvp.ts` | 14 | done | coordinator, helper A | boundary value problems, eigenvalues and eigenfunctions, Fourier series and their sine, cosine and arbitrary-period forms, convergence, term-by-term calculus, and solving ODEs, IVPs and BVPs with them, with third points in `deeper-differential-equations.ts`, `deeper-differential-equations-third-2.ts` and `deeper-figures-differential-equations.ts` |
| `differential-equations-numerical.ts` | 18 | done | coordinator, helper A | Taylor and power series solutions, regular singular points and the method of Frobenius, modified Euler, Euler for systems and second-order equations, RK4, ABM2, implicit Euler and trapezoidal methods with Newton's method, and error, order and stability, with third points in `deeper-differential-equations.ts` and `deeper-differential-equations-third-2.ts` |
| `discrete-mathematics-counting.ts` | 10 | done | coordinator, helper B | Bayes' theorem, total probability, permutations and combinations with repetition, inclusion-exclusion, constrained integer solutions, partitions and the pigeonhole principle, with third points in `deeper-probability-statistics.ts`, `deeper-discrete-mathematics.ts` and `figure-reading-more.ts` |
| `discrete-mathematics-series.ts` | 9 | done | coordinator, helper B | finite linear, quadratic and cubic series, the generalized binomial and multinomial theorems, with third points in `deeper-discrete-mathematics.ts` and `deeper-remaining-college-third.ts` |
| `discrete-mathematics-boolean.ts` | 17 | done | coordinator, helper B | Boolean functions, normal forms, Boolean polynomials, Karnaugh maps, Post's classes and completeness, and logic circuits, with third points in `deeper-discrete-mathematics.ts` and `deeper-remaining-college-third.ts` |
| `discrete-mathematics-number-theory.ts` | 15 | done | coordinator, helper B | binary, hexadecimal and other bases, integers and fractions, Fermat's little theorem, Euler's totient and theorem, and the linear cipher, Diffie-Hellman and RSA, with third points in `deeper-discrete-mathematics.ts` |
| `discrete-mathematics-recurrences.ts` | 14 | done | coordinator, helper B | first- and second-order recurrences with polynomial and exponential forcing, real, repeated and complex roots, and generating functions, with third points in `deeper-discrete-mathematics.ts`, `deeper-remaining-college-third.ts` and `deeper-differential-equations.ts` |
| `discrete-mathematics-graphs.ts` | 14 | done | coordinator, helper B | graphs, walks, paths and distances, degrees and the handshaking lemma, complements, complete, bipartite and regular graphs, planarity, cycles, connectivity, cut vertices and edges, and trees, with third points in `deeper-discrete-mathematics.ts`, `deeper-remaining-college-third.ts` and `figure-reading-more.ts` |
| `discrete-mathematics-graph-algorithms.ts` | 13 | done | coordinator, helper B | incidence, adjacency and distance matrices, directed acyclic graphs, topological ordering and Kahn's algorithm, breadth-first search, Kruskal's and Prim's algorithms, and shortest paths with Dijkstra's algorithm, with third points in `deeper-discrete-mathematics.ts`, `deeper-remaining-college-third.ts` and `figure-reading-more.ts` |
| `discrete-mathematics-automata.ts` | 13 | done | coordinator, helper A | Mealy and Moore machines, deterministic and nondeterministic finite automata, regular expressions, Turing machines and big-O, big-Omega and big-Theta notation, with third points in `deeper-discrete-mathematics.ts` and `deeper-remaining-college-third.ts` |
| `discrete-mathematics-random-variables.ts` | 21 | done | coordinator, helper A | discrete random variables, expectation and variance, and the uniform, Bernoulli, binomial, geometric, negative binomial, hypergeometric and Poisson distributions, with third points in `deeper-discrete-mathematics.ts`, `deeper-probability-statistics.ts`, `deeper-probability-and-statistics-third.ts` and `deeper-figures-probability-and-statistics-2.ts` |
| `probability-and-statistics-random-variables.ts` | 8 | done | coordinator, helper B | distribution functions, medians, quartiles and modes of continuous variables, continuity corrections, simulation, and the distribution function and change of variables methods |
| `probability-and-statistics-discrete-distributions.ts` | 3 | done | coordinator, helper B | the binomial and Poisson distribution functions and the negative binomial mean and variance |
| `probability-and-statistics-expectation.ts` | 11 | done | coordinator, helper B | moments, expectation and variance of continuous variables, the law of the unconscious statistician and moment generating functions, with third points for these three files in `deeper-probability-statistics.ts`, `deeper-probability-and-statistics-third.ts`, `deeper-figures-probability-and-statistics.ts`, `deeper-figures-probability-and-statistics-2.ts` and `figure-reading.ts` |
| `probability-and-statistics-continuous-distributions.ts` | 13 | done | coordinator, helper B | normal approximations, the continuous uniform, exponential, gamma, chi-square, t and F distributions and the gamma function |
| `probability-and-statistics-combining-variables.ts` | 29 | done | coordinator, helper B | joint, marginal and conditional distributions, independence, multinomial and bivariate normal distributions, sums of variables, conditional expectation, covariance, correlation and covariance matrices |
| `probability-and-statistics-parametric-inference.ts` | 20 | done | coordinator, helper A | sample means and variances, sampling distributions, the central limit theorem, finite population corrections, the method of moments, likelihood and maximum likelihood estimation |
| `probability-and-statistics-confidence-intervals.ts` | 16 | done | coordinator, helper A | confidence intervals for means, proportions, variances, differences and paired samples, and sample sizes, with third points for these four files in `deeper-probability-statistics.ts`, `deeper-probability-and-statistics-third.ts`, `deeper-probability-and-statistics-third-2.ts`, `deeper-figures-probability-and-statistics.ts`, `deeper-figures-probability-and-statistics-2.ts`, `figure-reading.ts` and `figure-reading-more.ts` |
| `probability-and-statistics-hypothesis-testing.ts` | 19 | done | coordinator, helper B | critical regions, one- and two-tailed tests, errors of both types, tests for means, proportions and variances, paired tests and one-factor analysis of variance |
| `probability-and-statistics-regression.ts` | 3 | done | coordinator, helper B | Spearman's rank correlation and confidence intervals for the slope and intercept of a regression line |
| `probability-and-statistics-nonparametric.ts` | 7 | done | coordinator, helper A | chi-square goodness of fit for binomial, Poisson, uniform and normal models, tests of independence and homogeneity, and order statistics, with third points for these three files in `deeper-probability-statistics.ts`, `deeper-probability-and-statistics-third-3.ts`, `deeper-figures-probability-and-statistics.ts` and `deeper-figures-probability-and-statistics-2.ts` |
| `abstract-algebra-groups.ts` | 16 | done | coordinator, helper A | binary operations, groups, Cayley tables, orders of groups and elements, and cyclic groups |
| `abstract-algebra-subgroups.ts` | 14 | done | coordinator, helper A | subgroups, generators, cyclic subgroups and subgroup lattices |
| `abstract-algebra-quotients.ts` | 19 | done | coordinator, helper B | direct products, finitely generated abelian groups, cosets, normal subgroups, normalizers, centers, centralizers, quotient groups, Lagrange's theorem and simple groups |
| `abstract-algebra-rings.ts` | 18 | done | coordinator, helper B | rings, integral domains, fields, characteristic, units, fields of quotients, subrings, ideals, quotient rings, ring homomorphisms and prime and maximal ideals, with third points for these four files in `deeper-abstract-algebra.ts`, `deeper-abstract-algebra-third.ts`, `deeper-abstract-algebra-third-2.ts`, `deeper-figures-abstract-algebra.ts`, `deeper-figures-proofs-algebra-numbers.ts` and `figure-reading-more.ts` |
| `abstract-algebra-permutations.ts` | 14 | done | coordinator, helper A | cycles, inverses and orders of permutations, transpositions, symmetric and alternating groups, and the symmetry groups of figures, dihedral groups, the tetrahedron and the cube |
| `abstract-algebra-homomorphisms.ts` | 7 | done | coordinator, helper A | group homomorphisms, images, kernels, isomorphisms and the three isomorphism theorems, with third points in `deeper-abstract-algebra.ts`, `deeper-abstract-algebra-third.ts`, `deeper-figures-abstract-algebra.ts`, `deeper-figures-proofs-algebra-numbers.ts` and `figure-reading-more.ts` |
| `abstract-algebra-actions.ts` | 13 | done | coordinator, helper B | group actions, orbits, stabilizers, the orbit-stabilizer theorem, Burnside's lemma, the class equation, conjugacy, cycle types and colorings of necklaces |
| `abstract-algebra-polynomials.ts` | 13 | done | coordinator, helper B | polynomial rings, division and Euclidean algorithms, irreducibility over the reals, rationals and finite fields, quaternions and vector spaces over finite fields |
| `abstract-algebra-sylow.ts` | 4 | done | coordinator, helper B | p-groups and the three Sylow theorems, with third points for these three files in `deeper-abstract-algebra.ts`, `deeper-abstract-algebra-third.ts`, `deeper-abstract-algebra-third-2.ts`, `deeper-figures-abstract-algebra.ts` and `deeper-figures-proofs-algebra-numbers.ts` |
| `number-theory-course.ts` | 26 | done | coordinator, helper A | divisor functions, perfect numbers, primes and sieves, Fermat, Euler and Wilson, orders and primitive roots, discrete logarithms, quadratic residues and reciprocity, sums of two squares, Pythagorean triples, multiplicative and Möbius functions, continued fractions, Pell's equation, p-adic numbers and elliptic curves, with third points in `deeper-number-theory.ts`, `deeper-number-theory-third.ts`, `deeper-figures-number-theory.ts`, `deeper-figures-proofs-algebra-numbers.ts`, `figure-reading-college.ts` and `university-outline-additions.ts` |
| `number-theory-more.ts` | 14 | done | coordinator, helper A | prime valuations, divisibility tests, repeating decimals, Hensel's lemma, Mersenne and Fermat numbers, pseudoprimes, the Jacobi symbol, Dirichlet convolution, Farey sequences, best approximations, Gaussian integers, Fibonacci divisibility, primes in progressions and sums of three and four squares, with third points in `deeper-number-theory-third.ts`, `deeper-figures-number-theory.ts` and `deeper-figures-proofs-algebra-numbers.ts` |
| `number-theory-extra.ts` | 22 | done | coordinator, helper A | unique factorization, index arithmetic, Legendre's formula, Kummer's and Lucas's theorems, infinite descent, the sum of squares function, Gauss's lemma, binary quadratic forms, periodic continued fractions, Dirichlet series and quadratic integers, with third points in `deeper-figures-proofs-algebra-numbers.ts` |
| `real-analysis.ts` | 20 | done | coordinator, helper B | the epsilon definition, suprema, monotone convergence, Bolzano-Weierstrass, Cauchy sequences, limits superior and inferior, convergence of series, epsilon-delta limits, continuity, metric spaces, open, closed and compact sets, uniform continuity, differentiability, the mean value theorem, Darboux sums, Riemann integrability, uniform convergence, the M-test and contractions, with third points in `deeper-real-analysis.ts`, `deeper-real-analysis-third.ts`, `deeper-figures-real-analysis.ts` and `figure-reading-college.ts` |
| `real-analysis-more.ts` | 15 | done | coordinator, helper B | the Archimedean property, limit laws, rearrangements and Cauchy products, discontinuities, bisection, Rolle, Darboux and Taylor theorems, integral bounds, the fundamental theorem, limits under the integral, measure zero, complete metric spaces and open covers |
| `real-analysis-extra.ts` | 26 | done | coordinator, helper B | ordered fields, nested intervals, closures, the Cantor set, connectedness, compact images, monotone functions, bounded variation, Riemann-Stieltjes and improper integrals, the Dirichlet and Abel tests, uniform limits, power series, Weierstrass, Arzelà-Ascoli and Stone-Weierstrass, compact and continuous maps of metric spaces, outer measure, Baire category, measurable functions and the Lebesgue integral, with third points for these two files in `deeper-real-analysis.ts`, `deeper-real-analysis-third.ts`, `deeper-figures-real-analysis.ts`, `university-outline-additions.ts` and `mathematics-for-machine-learning-set-theory.ts` |
| `complex-analysis.ts` | 18 | done | coordinator, helper A | complex functions, limits and derivatives, the Cauchy-Riemann equations, harmonic functions, the exponential and logarithm, contour integrals, Cauchy's theorem, formula and estimates, Taylor and Laurent series, singularities, residues, Möbius transformations and conformal maps |
| `complex-analysis-more.ts` | 12 | done | coordinator, helper A | power series, trigonometric and hyperbolic functions, branches, the ML inequality, winding numbers, zeros, Laurent series on annuli, the argument principle and Rouché's theorem, real integrals by residues, the cross-ratio and conformal maps of regions, with third points for these two files in `deeper-complex-analysis.ts`, `deeper-complex-analysis-third.ts` and `deeper-figures-complex-analysis.ts` |
| `complex-analysis-extra.ts` | 22 | done | coordinator, helper A | the Riemann sphere, path independence, mean values and Morera, maximum modulus, Liouville and the fundamental theorem of algebra, Schwarz's lemma, local behavior, the identity theorem, reflection and continuation, the gamma function and the sine product, residues at infinity, Jordan's lemma, indented and keyhole contours, series by residues, Casorati-Weierstrass, Riemann mapping, the Joukowski map, the Dirichlet problem and the Poisson formula |
| `university-outline-additions.ts` (Complex Analysis) | 3 | done | coordinator, helper A | normal families and Montel's theorem, partial fractions and Mittag-Leffler's theorem, and the Schwarz-Christoffel formula |
| `linear-programming.ts` | 18 | done | coordinator, helper B | formulating programs, the graphical method, standard form, basic feasible solutions, the simplex tableau and pivoting, the two-phase method, unboundedness and degeneracy, duality, complementary slackness, sensitivity, transportation and assignment problems, maximum flow, integer programs and matrix games |
| `linear-programming-more.ts` | 12 | done | coordinator, helper B | alternative optima, convex combinations, Gomory cuts, Farkas's lemma, surplus variables, minimum cost flow, reduced costs, ranging, shortest paths, the big M, dual simplex and revised simplex methods, with third points for these two files in `deeper-linear-programming.ts`, `deeper-linear-programming-third.ts` and `deeper-figures-linear-programming.ts` |
| `linear-programming-extra.ts` | 20 | done | coordinator, helper B | polyhedra and extreme points, Bland's rule, bounded variables, complexity, modeling, absolute values and minimax, piecewise objectives, shadow prices, ranging, adding variables and constraints, the matrix form, starting plans, the Hungarian and network simplex methods, branch and bound, knapsacks, total unimodularity, goal programming, matrix games and column generation, with the ellipsoid and barrier method topics of `university-outline-additions.ts` and third points in `deeper-figures-linear-programming.ts` |
| `mathematics-for-machine-learning-*.ts` | 17 | done | coordinator, helper B | argmax and argmin, indicator functions, the Hadamard product, distances, principal component analysis and its link to the SVD, gradients with respect to subsets, total and tensor derivatives and their chain rule, vector and matrix gradients, and conditional expectation and variance of continuous variables, with third points in `deeper-remaining-college-third.ts` |
| `partial-differential-equations.ts` | 17 | done | coordinator, helper A | classification, the transport, heat, wave and Laplace equations, characteristics, separation of variables, Fourier series solutions, d'Alembert's formula, the heat kernel, maximum principles and well-posedness |
| `partial-differential-equations-more.ts` | 13 | done | coordinator, helper A | insulated and Robin ends, nonhomogeneous problems, damped waves, energy, reflection, domains of dependence, membranes, Laplace on rectangles and discs, Poisson's equation and finite differences |
| `partial-differential-equations-extra.ts` | 20 | done | coordinator, helper A | Sturm-Liouville problems and the further topics of the course, with the four outline topics of `university-outline-additions.ts` and third points for these three files in `deeper-partial-differential-equations.ts`, `deeper-partial-differential-equations-third.ts`, `deeper-figures-partial-differential-equations.ts` and `figure-reading-college.ts` |
| `sat-exam-algebra-1.ts` to `sat-exam-algebra-4.ts` | 65 | done | coordinator, helper B | SAT exam-style algebra topics, with walked solutions and explained wrong answers through `step` and `worked` in `exam.ts`, and intros and callouts for their lessons in `exam-lessons-sat.ts` |
| `act-exam-own-1.ts` to `act-exam-own-3.ts` | 86 | done | coordinator, helper A | ACT exam-style topics, with walked solutions and explained wrong answers through `ask` and `askExact` in `act-exam-kit.ts`, and intros and callouts for their lessons in `exam-lessons-act.ts` |
| `sat-exam-advanced-1.ts` to `sat-exam-advanced-3.ts` | 70 | done | coordinator, helper B | SAT exam-style advanced math topics, with walked solutions ending in a check and explained wrong answers, and intros and callouts for their lessons in `exam-lessons-sat.ts` |
| `act-exam-own-4.ts`, `act-exam-algebra.ts`, `act-exam-foundations.ts` | 109 | done | coordinator, helper A | ACT exam-style topics, with walked solutions ending in a check and explained wrong answers, and intros and callouts for their lessons in `exam-lessons-act.ts` |
| `sat-exam-data-1.ts`, `sat-exam-data-2.ts`, `sat-math-strategies.ts` | 63 | done | coordinator, helper B | SAT exam-style data analysis and strategy topics, with walked solutions ending in a check and explained wrong answers, intros and callouts in `exam-lessons-sat.ts`, and the strategy topics' third points in `deeper-exam-fundamentals-third-2.ts` through `integerWhy` in `third-kit.ts` |
| `sat-exam-geometry-1.ts`, `sat-exam-geometry-2.ts` | 59 | done | coordinator, helper B | SAT exam-style geometry and trigonometry topics, with walked solutions ending in a check and explained wrong answers, and intros and callouts for their lessons in `exam-lessons-sat.ts` |
| `act-exam-functions.ts`, `act-exam-geometry.ts` | 94 | done | coordinator, helper A | ACT exam-style function and geometry topics, with walked solutions ending in a check and explained wrong answers, and intros and callouts for their lessons in `exam-lessons-act.ts` |
| `sat-prep-advanced.ts`, `sat-prep-algebra.ts`, `sat-prep-data.ts` | 31 | done | coordinator, helper B | SAT prep topics, with walked solutions ending in a check and explained wrong answers, and their third points in `deeper-exam-fundamentals-third.ts` and `deeper-exam-fundamentals-third-2.ts` |
| `act-exam-numbers.ts`, `act-exam-statistics.ts` | 57 | done | coordinator, helper A | ACT exam-style number and statistics topics, with walked solutions ending in a check and explained wrong answers, intros and callouts in `exam-lessons-act.ts`, and Chinese text for the word options of the earlier ACT exam files through `opt` and `askText` in `act-exam-kit.ts` |
| `sat-fundamentals-advanced.ts`, `sat-fundamentals-algebra.ts` | 38 | done | coordinator, helper B | SAT fundamentals of algebra and advanced math, with walked solutions ending in a check and explained wrong answers, and their third points in `deeper-exam-fundamentals-third.ts` and `deeper-exam-fundamentals-third-2.ts` through new helpers in `third-kit.ts` |
| `sat-fundamentals-geometry.ts`, `sat-fundamentals-data.ts`, `grade-6-8-foundations.ts`, `outline-gaps.ts`, `sat-prep-data.ts` | 13 | done | coordinator, helper B | SAT fundamentals of geometry and data, with walked solutions ending in a check and explained wrong answers, and their third points in `deeper-exam-fundamentals-third-2.ts`; 21 more wait on their third points in `deeper-exam-fundamentals-third.ts` |
| `act-fundamentals-*.ts`, `act-geometry-data.ts`, `act-number-algebra.ts`, `deeper-exam-fundamentals-third.ts` | 68 | done | coordinator, helpers A and B | ACT fundamentals and the SAT topics whose third points are in `deeper-exam-fundamentals-third.ts`, with walked solutions ending in a check and explained wrong answers; the topics whose third points are in `deeper-exam-fundamentals-third-2.ts` follow |
| `deeper-exam-fundamentals-third-2.ts` | 46 | done | coordinator, helpers A and B | The third points of the ACT fundamentals topics, with callouts, walked solutions ending in a check and explained wrong answers |
| `grade-6-8-foundations.ts`, `deeper-exam-fundamentals-third-2.ts` | 1 | done | coordinator, helper B | `two-way-frequency-tables`, the last topic; with it SAT Math Fundamentals, SAT Math Prep, ACT Math Fundamentals and ACT Math Prep join `taughtCourses`, and every course of the subject meets the standard |

## Open Gaps

The board tracks whether a course exists, not whether it is finished. Measured on 2026-11-05:

- **Figures are not even across courses, by nature.** The share of knowledge points with one, in an explanation or in a problem, is Geometry 77.8%, Multivariable Calculus 48.1%, Algebra II 46.6%, SAT Math Fundamentals 38.1%, ACT Math Fundamentals 37.3%, Complex Analysis 37.3%, Precalculus 30.6%, Calculus I 29.6%, SAT Math Prep 27.8%, ACT Math Prep 27.4%, Calculus II 26.2%, Machine Learning 21.4%, Partial Differential Equations 21.3%, Algebra I 20.5%, Discrete Mathematics 19.8%, Linear Algebra 19.8%, Abstract Algebra 16.7%, Real Analysis 16.5%, Differential Equations 15.0%, Linear Programming 14.9%, Probability & Statistics 12.8%, Number Theory 10.3% and Methods of Proof 10.2%. Counting only the drawings of explanations, 2874 of the 12144 knowledge points have one. The knowledge points that an audit of titles and explanations marked as visual were all drawn, except about 130 whose explanations turned out to be symbolic work with nothing to draw; the audit reads text, so a visual knowledge point in plain words can have escaped it. The drawings of explanations were each viewed on contact sheets, with their numbers redone, not each in the real app. A scan in a browser found no label running outside its drawing.
- **Figures await a sweep against the drawing standard.** The drawing standard of [docs/content.md §4](../../docs/content.md#4-knowledge-points-and-generators) was set while physics was written, after the mathematics figures were drawn, and the mathematics figures have not been checked against it as a whole; the figures of problems in particular were checked for agreement with their text but not rendered. The sweep, to be run when the user asks for it: render case 1 and one other case of every knowledge point that draws a figure (explanations, problems, solutions and choices of drawings) into contact sheets of nine; view every sheet and list each defect by file, knowledge point and case (labels on lines or one another, clipped text, hyphens for minus signs, underscores for subscripts, sizes that contradict the numbers, marks that give the answer away, wrong directions or signs); fix shared helpers in `libs/subject-math` (`sketch`, `plane`, `dotPlot`, `boxPlot` and the like) first, then topic files without changing ids; render again and compare every figure a changed helper draws; run the checks and `audit:prices` where text changed. Split it by disjoint sets of files when helpers share the work.
- **Figures show on the web only, for now.** The mobile app is still a skeleton of the course list and outline, with no lessons, so no learner sees a figure there. Showing them is deferred and belongs to the task players of phase P6 in `docs/roadmap.md`.
- **Depth meets the design, except by intent.** Every course averages at least 3 knowledge points per topic, except SAT Math Prep (2.01) and ACT Math Prep (2.00), whose exam topics have two by design. Knowledge points added through `deeper-*.ts` lengthen the lesson, and so raise the topic's price.
- **Courses outside the catalog have outlines of our own.** Grades 1 to 3 and the five courses beyond the catalog are in `docs/math-courses/`, written from the Common Core and from standard textbooks rather than taken from Math Academy. Grades 1 to 3 were checked standard by standard and no standard is missing. Comparing the five university courses with their standard syllabi added 15 topics (Number Theory 78, Real Analysis 82, Complex Analysis 59, Linear Programming 52, Partial Differential Equations 56), and each outline records what was left to a second course.
- **Generated text has been read in part.** Every course's dump was read in full on one sample per knowledge point, with the mathematics redone, and 1,261 knowledge points were read again on a seed whose question has a different form. All 12,000 or so knowledge points were then run on 40 seeds (about 484,000 problems) and searched for throws, `NaN`, float noise and empty divisions. The remaining variation of a generator has not been read: a wrong sentence on an unread seed is still possible, and `sampleGenerators` and the audit catch only what they test for. Figures in those rereads were checked for agreement with the text, not rendered. The real app was walked through 12 courses at desktop or phone width, without a formula error or overflow; those walks answered at random, so they cover display and flow, not every answer form.
- **Some questions are still simple by design.** Reading rewrote the questions whose prompt stated the result. The audit still lists 11 knowledge points whose canonical answer appears in the prompt (factorials, unions of intervals, trigonometric ratios, the Schwarz lemma, the strong triangle inequality), and these were read and kept because the answer has to be chosen, not copied. SAT and ACT topics have two knowledge points by design.
- **Scatter plot contexts are not tied to a direction, by design.** `describing-an-association-in-context` may show older cars costing more. The question tests reading the plot, and fixing the direction per context would let a student answer from common sense without reading it.
- **Encompassing edges were read one by one, on samples.** About 3,640 remain. Every non-exam edge was judged against one sample problem of each topic, and the batch judged most leniently was then judged again, which removed 524 more edges and corrected 71 more weights. All exam edges were reviewed by ids, and suspects by samples; 39 are excluded (`unpracticedBases`). A verdict rests on samples, with prompts sometimes cut short and figures unseen, so borderline edges remain in both directions, and only real review data can settle them.
- **What needs real students.** These cannot be done before launch, and [the pilot](../../docs/roadmap.md#3-pilot) is how they get done; `pnpm nx run pilot:report` reads its results. The reliability calibration (P10) and the estimate of XP per minute need real reviews, and so do the borderline encompassing edges. Pace is simulated: days at 30 XP a day (typical) and 20 (struggling), from nothing and with the course's prerequisites already known, which is what the diagnostic finds, are Real Analysis 360 and 547 against 78 and 123, Calculus I 344 and 499 against 135 and 198, Prealgebra 316 and 454 against 167 and 245, Algebra I 273 and 392 against 195 and 290, each from one simulated run. So a long total is mostly the prerequisites.
- **`grams-kilograms-and-liters` has no prerequisite**, since 2nd Grade does not teach mass or volume. It teaches them from the start, so this is accepted rather than open.

## Board

Status: `done`, `in progress`, `open` (claimable now), or `blocked` (prerequisite courses are not done).

| Course | Prerequisites (content) | Status | Owner | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Foundations of Algebra, Prealgebra | — | done | | |
| Algebra I, Geometry, Algebra II, Precalculus | — | done | | |
| Calculus I | Precalculus | done | | |
| Calculus II | Calculus I | done | | 5 units, 160 topics |
| Linear Algebra | Calculus I | done | | Assigned slot **A**. Complete 8 units, 181 topics (revision complete: free-response checkers, signs and LaTeX polished) |
| Methods of Proof | Calculus I | done | | Assigned slot **B**. 7 units, 135 topics; Set Theory precedes Logic so the predicate topics can use sets |
| Discrete Mathematics | Methods of Proof | done | | Slot **B** after Methods of Proof. 8 units, 143 topics |
| 4th Grade Math, 5th Grade Math | — | done | — | 4th: 7 units, 141 topics; 5th: 9 units, 134 topics (`grade-4-*.ts`, `grade-5-*.ts`) |
| 6th, 7th and 8th Grade Math | 5th Grade Math (outline) | done | | Rebuilt to the full outlines. 6th: 8 units, 157 topics (`grade-6-*.ts`). 7th: 5 units, 27 modules, 170 topics (`grade-7-*.ts`). 8th: 9 units, 27 modules, 134 topics (`grade-8-*.ts`) |
| Integrated Math I, II, III | Prealgebra | done | | Assigned slot **E**. 3 courses (201, 211, 173 topics) reusing Algebra I, Geometry and Algebra II topics |
| Integrated Math I, II, III (Honors) | Prealgebra | done | | Assigned slot **E**. 3 courses (227, 331, 278 topics) providing an accelerated integrated pathway |
| Mathematical Foundations I, II, III | — | done | | Assigned slot **E**. 3 courses (358, 355, 323 topics) for adult foundational and calculus preparation |
| AP Calculus AB, AP Calculus BC | Calculus I, Calculus II | done | | 9 units (212 topics) and 16 units (305 topics) (revision complete) |
| Multivariable Calculus | Linear Algebra | done | | 6 units, 194 topics |
| Differential Equations | Multivariable Calculus | done | | 7 units, 159 topics (24 reused, 135 new) |
| Probability & Statistics | Multivariable Calculus | done | | 10 units, 181 topics (53 reused, 128 new) |
| Mathematics for Machine Learning | Calculus II, Linear Algebra | done | | 12 units, 301 topics (283 reused, 18 new) |
| Mathematical Methods for the Physical Sciences I, II | Calculus II | done | | 13 units (294 topics) and 12 units (238 topics) |
| Abstract Algebra | Methods of Proof, Linear Algebra | done | | 9 units, 129 topics |
| SAT Math Fundamentals, SAT Math Prep | Algebra II | done | | Assigned slot **F**. 2 courses: SAT Math Fundamentals (rebuilt to the full outline: 17 units, 658 topics, `sat-fundamentals-*.ts` for the 76 new ones) and SAT Math Prep (rebuilt as exam topics: 4 units, 284 topics, `sat-exam-*.ts`, with 32 ordinary topics kept) |
| ACT Math Fundamentals, ACT Math Prep | Precalculus | done | | Assigned slot **G**. 2 courses: ACT Math Fundamentals (rebuilt to the full outline: 7 units, 932 topics) and ACT Math Prep (rebuilt as exam topics: 6 units, 348 topics, `act-exam-*.ts`, with 2 ordinary topics kept; the outline lists "Solving Exponential Equations" in modules 1.1 and 3.16, and 3.16 holds "Finding Inputs of Exponential Functions" because a course lists a topic once); `act-*.ts` hold 27 topics and `act-fundamentals-*.ts` 29 more for outline titles that had no topic of their own |
| 1st, 2nd and 3rd Grade Math | — | done | | 1st: 13 units, 61 topics; 2nd: 14 units, 65 topics; 3rd: 14 units, 65 topics. Outside the reference catalog, so no outline |
| Number Theory, Real Analysis, Complex Analysis, Linear Programming, Partial Differential Equations | Set topic by topic | done | | 75, 79, 56, 50 and 52 topics. Outside the reference catalog, so no outline |

## Requests

Missing topics or helpers one agent needs from another. Use the format `- [requester → owner] topic-id: why`. Delete the line once it lands.

## Handoffs

Topics written for a course that someone else will claim. Use the format `- topic-id in <file> (written by <agent>)`. The course owner adds them to its `CourseDef`.

