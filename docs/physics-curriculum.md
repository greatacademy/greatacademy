# Physics Curriculum

> English | [简体中文](physics-curriculum.zh-CN.md)

This document specifies the design of the physics subject: its sources, its audiences, its knowledge graph, its seventeen courses from middle school through AP, the Gaokao and the first three years of a university major, how it uses the mathematics it needs, how it treats experiments, the inputs and checkers it adds, and the size of each course in topics, knowledge points and problems. It applies the method of [The Math Academy Way](the-math-academy-way.md) and runs on the core described in [Content](content.md) and [Learning Engine](learning-engine.md). Its content is written in part, about 940 topics in all seventeen courses, and is served on the web; the native apps list it once they have its inputs; §14 gives the order of work, and [Physics Development Plan](physics-development-plan.md) the status. Chemistry is a subject of its own ([Chemistry Curriculum](chemistry-curriculum.md)) and shares the core changes of §11.

---

## 1. Principles

1. **Physics is a subject of its own.** Most schools in China teach it as a subject of its own in grades 8 and 9, American high schools as a course of a year, and universities as a sequence of courses; learners look for physics, not for "science". Its graph hardly meets chemistry's, its checkers are its own, and its progress is shown apart. Integrated science for primary school and for the lower grades of middle school is a possible subject of its own later (§15).
2. **One subject, one graph.** Chinese, American and university learners share one knowledge graph. Courses are views over it, each with its own foundations and mastery floor ([Content §6](content.md#6-courses)), as Algebra I and Integrated Math I are in mathematics.
3. **Follow the school standards.** A learner may leave for a school at any point, so each course teaches what an official standard asks of its level and invents no content: the Ministry of Education's curriculum standards for China, NGSS for American middle and high school, and the College Board's course and exam descriptions for AP (§2). University courses follow the common order of the field, measured against the Physics GRE's outline (§7.6).
4. **Physics is applied mathematics with meaning.** Most of the subject is solving problems with numbers and units, which rules judge exactly, as in mathematics. Conceptual questions are asked as choices with reasons, and arguments in words are judged by a model only where the standards ask for them (§10).
5. **The mathematics a topic uses is learned in mathematics.** A physics course names the mathematics courses it assumes; the physics graph never links into the mathematics graph, and teaches in its own topics only the mathematics done the physics way, such as units, significant figures and vector components (§6).
6. **Experiments are part of the course.** What can be done on a screen, such as reading instruments, processing data, finding errors and designing an investigation, is taught and checked in the app; what needs hands and apparatus is done outside it (§8).
7. **Never copy textbooks or exam papers.** Problems are generated; explanations are written for the subject; textbooks, past papers and released AP questions are read for coverage and style only (§12).

## 2. Sources

| Document | Issued by | What the subject takes from it |
| :--- | :--- | :--- |
| *Compulsory Education Physics Curriculum Standard (2022)* (义务教育物理课程标准（2022年版）) | Ministry of Education, April 2022 | Grades 8 and 9: the themes matter, motion and interaction, energy, experimental inquiry and interdisciplinary practice; the content requirements under each; the 21 experiments every student must do, 9 of measurement and 12 of inquiry |
| *Compulsory Education Curriculum Plan (2022)* (义务教育课程方案（2022年版）) | Ministry of Education, April 2022 | Where physics starts: science runs from grade 1 to grade 9, and in grades 7 to 9 a school may teach physics, chemistry and biology as subjects instead; textbooks teach physics in grades 8 and 9 |
| *Senior Secondary Physics Curriculum Standard (2017 edition, revised 2020)* (普通高中物理课程标准（2017年版2020年修订）) | Ministry of Education; the 2017 edition published January 2018, the revision announced in June 2020, which changed only the preface | Grades 10 to 12: three required modules and three selective required modules of 2 credits each, their content requirements, the 12 required and 9 selective experiments every student must do, and the levels of academic quality, of which level 2 is the graduation examination and level 4 the university entrance examination |
| *A Framework for K-12 Science Education* (2012) and the *Next Generation Science Standards* (NGSS, 2013) | National Research Council; Achieve and the states that wrote NGSS | American middle and high school: the physical science performance expectations MS-PS2 to MS-PS4 and HS-PS2 to HS-PS4, each joining a practice, a disciplinary core idea and a crosscutting concept |
| *AP Physics 1: Algebra-Based*, *AP Physics 2: Algebra-Based*, *AP Physics C: Mechanics* and *AP Physics C: Electricity and Magnetism*, course and exam descriptions | College Board, revised for the 2024–25 school year | The four AP courses: units, learning objectives, the science practices, the equation sheets, and the four kinds of free-response question: mathematical routines, translation between representations, experimental design and analysis, and qualitative/quantitative translation |
| *The International System of Units* (SI Brochure, 9th edition, 2019, revised since) and GB/T 3100–3102 | BIPM; China's standardization authorities, which are revising GB/T 3102 to follow ISO 80000 | Units, prefixes, symbols and how quantities are written; what the quantity checker accepts (§9) |
| CODATA recommended values of the fundamental physical constants, 2022 | NIST, for CODATA | The constants problems use, rounded as each level's standard rounds them |
| *GRE Physics Test* content outline | ETS | A yardstick for the university courses: what a physics graduate is expected to know at the end of the third year |

The *Gaokao* follows the senior secondary standard: since the State Council's guidance of 2019 on reforming senior secondary education, provinces that teach the new curriculum set no separate examination syllabus, and the papers are set against the standard and the *China Gaokao Evaluation System* (中国高考评价体系, 2019, released January 2020). Statements of this document about the standards and the AP descriptions were checked on 2026-12-10 against the Ministry's PDFs of the compulsory standards and the curriculum plan, the senior standard's text, and the College Board's course pages and course and exam descriptions. Standards are cited and summarized, never copied (§12).

## 3. Audiences

| | Chinese school learners | American school learners | University learners and adults |
| :--- | :--- | :--- | :--- |
| Who | Children of families that follow mainland schooling abroad, and learners in China | Middle and high school students, AP candidates, home-schooled learners | Students of physics and engineering, adults returning to physics |
| Courses | Middle School Physics I and II, the senior required and selective courses, Gaokao Physics | Middle School Physics I and II, Physics, the four AP courses | University Physics I and II, Modern Physics, and four upper-division courses |
| Mathematics assumed | The grade's mathematics, which in grade 10 runs alongside physics (§6) | Algebra I for Physics; Algebra II and Precalculus beside AP Physics 1 and 2; calculus beside AP Physics C | Calculus for every course; linear algebra and differential equations for the upper division |
| Explanations in | Chinese | English | Either |

Learners in the other first markets use the same courses: physics is the same subject everywhere, and the graph covers what their standards ask. Exam courses for their examinations, such as the HKDSE, the GCE A-Level and the IB Diploma, come after the ones here, by demand (§15).

## 4. What Carries Over from Mathematics

| Idea | In physics |
| :--- | :--- |
| Knowledge graph and frontier | Strong order, as in mathematics: velocity before acceleration, force before work, field before potential |
| Mastery before moving on | Yes; a topic is one idea with its standard problems, such as "projectile launched horizontally" |
| Spaced repetition | Yes; formulas and their conditions are forgotten as surely as procedures are |
| Fractional implicit repetition | Strong: a problem on energy in circular motion practices circular motion, energy and Newton's second law |
| Multistep problems | The usual form of a physics problem: one situation, asked in parts ([Content §4](content.md#4-knowledge-points-and-generators)) |
| Automaticity | Units, unit conversions, reading graphs and choosing the law that applies |
| New | Quantities with units and significant figures, vectors, diagrams of forces, circuits and rays, experiment data (§8, §9) |

## 5. The Knowledge Graph

The subject has seven strands ([Content §1](content.md#1-concepts)), so that each course can be balanced across them and reviewed.

| Strand | Contents |
| :--- | :--- |
| Methods | Units and dimensions, measurement and uncertainty, significant figures, scientific notation, vectors, graphs, modelling and approximation |
| Mechanics | Kinematics, forces and Newton's laws, circular motion and gravitation, work and energy, momentum, rotation, statics, fluids, oscillations; later Lagrangian and Hamiltonian mechanics |
| Thermal physics | Temperature and heat, states of matter, kinetic theory, the laws of thermodynamics, heat engines; later statistical mechanics |
| Waves and optics | Mechanical waves and sound, reflection and refraction, lenses and mirrors, interference, diffraction and polarization |
| Electricity and magnetism | Charge and field, potential, circuits, magnetic fields and forces, induction, alternating current, electromagnetic waves; later Maxwell's equations in full |
| Modern physics | Relativity, photons and matter waves, atoms, nuclei and radioactivity, particles; later quantum mechanics |
| Experiment | Instruments and their readings, the experiments of each standard, data processing, errors, designing investigations (§8) |

The graph grows downwards from the questions a level asks. A middle school topic such as "speed as distance over time" is a prerequisite of the high school "average and instantaneous velocity", which is one of AP Physics C's "velocity as the derivative of position"; the more advanced topic encompasses the simpler with a weight, as in mathematics.

## 6. Mathematics in Physics

Physics uses mathematics at every level, and the mathematics subject already teaches it. Three choices were open.

| Choice | Why not, or why |
| :--- | :--- |
| Edges from physics topics into the mathematics graph | Rejected: a subject's frontier, diagnostic and reviews would depend on another subject's state, a learner who studies only physics would be held back by topics shown in another space, and each subject is a space of its own ([Experience §2](experience.md#2-subjects)) |
| Copying the mathematics into physics | Rejected: thousands of duplicate topics, learned twice and reviewed twice |
| **Courses name the mathematics they assume, and physics teaches only mathematics done the physics way** | **Adopted** |

- **`CourseDef.requires`** (new, §11) lists courses of other subjects a learner should have finished or be taking, such as `algebra-i` for Physics, and whether they may be taken at the same time. The course page and the course picker show it; enrolling is never refused. The diagnostic does not test it.
- **The methods strand** teaches what physics does with numbers that mathematics does not: units and their conversion, dimensional analysis, significant figures and rounding, orders of magnitude, vector components in a chosen frame, reading slopes and areas of a graph as quantities, and, in the calculus-based courses, setting up an integral over a physical body. These are physics topics with prerequisites in physics.
- **Where a standard's order differs**, physics teaches the little it needs early: Chinese grade 10 decomposes forces before mathematics teaches vectors, so the senior required course has its own topics on resolving a force along two directions, with right-triangle trigonometry, and they name `precalculus` only as running alongside.

The mathematics each course assumes is given in §7.

## 7. Courses

### 7.1 Course Map

```mermaid
flowchart LR
  M1[Middle School Physics I] --> M2[Middle School Physics II]
  M2 --> REQ[Senior Required] --> SEL[Senior Selective] --> GK[Gaokao Physics]
  M2 --> PHY[Physics] --> AP2
  M2 --> AP1[AP Physics 1] --> AP2[AP Physics 2]
  AP1 --> CM[AP Physics C: Mechanics] --> CE[AP Physics C: E&M]
  PHY & AP1 & REQ --> UP1[University Physics I] --> UP2[University Physics II] --> MOD[Modern Physics]
  CM --> UP2
  CE --> MOD
  UP1 & MOD --> CLM[Classical Mechanics]
  UP2 & MOD --> EM[Electromagnetism]
  MOD --> QM[Quantum Mechanics]
  MOD --> TH[Thermal and Statistical Physics]
```

Sequences ([Content §6](content.md#6-courses)):

- **Chinese school:** Middle School Physics I, II, Senior Required, Senior Selective, Gaokao Physics.
- **American, algebra-based:** Middle School Physics I, II, Physics or AP Physics 1, AP Physics 2.
- **American, calculus-based:** Middle School Physics I, II, AP Physics 1, AP Physics C: Mechanics, AP Physics C: Electricity and Magnetism.
- **University:** University Physics I and II, Modern Physics, then Classical Mechanics, Electromagnetism, Quantum Mechanics and Thermal and Statistical Physics in any order.

Physics and AP Physics 1 are alternatives: a year of physics in an American high school is one or the other. A learner who finishes Physics and goes on to AP Physics 2 is first taught the AP Physics 1 topics Physics lacks, as foundations.

### 7.2 Summary

Topic counts are planning estimates from the standards, not counts of written content. Shelves are the groups lists of courses show ([Content §6](content.md#6-courses)).

| # | Course | Id | Shelf | Builds on | Mathematics assumed | Units | Topics |
| ---: | :--- | :--- | :--- | :--- | :--- | ---: | ---: |
| 1 | Middle School Physics I (八年级物理) | `physics-middle-1` | Middle school | — | `6th-grade-math` | 11 | 130 |
| 2 | Middle School Physics II (九年级物理) | `physics-middle-2` | Middle school | 1 | `7th-grade-math` | 8 | 95 |
| 3 | Physics | `physics` | High school | 2 | `algebra-i` | 15 | 210 |
| 4 | Senior Required Physics (高中物理必修) | `physics-hs-required` | High school | 2 | `8th-grade-math`; `precalculus` alongside | 9 | 180 |
| 5 | Senior Selective Physics (高中物理选择性必修) | `physics-hs-selective` | High school | 4 | `precalculus` | 10 | 182 |
| 6 | AP Physics 1 | `ap-physics-1` | AP | 2 | `geometry`; `algebra-ii` alongside | 8 | 150 |
| 7 | AP Physics 2 | `ap-physics-2` | AP | 6 | `algebra-ii`; `precalculus` alongside | 7 | 142 |
| 8 | AP Physics C: Mechanics | `ap-physics-c-mechanics` | AP | 6 | `ap-calculus-ab` or `calculus-i` alongside | 7 | 132 |
| 9 | AP Physics C: Electricity and Magnetism | `ap-physics-c-em` | AP | 8 or 6 | `ap-calculus-bc` or `calculus-ii` alongside | 6 | 114 |
| 10 | Gaokao Physics (高考物理) | `gaokao-physics` | Exams | 5 | as 5 | 4 | 110 |
| 11 | University Physics I | `university-physics-1` | University | 3, 4 or 6 | `calculus-i` | 12 | 180 |
| 12 | University Physics II | `university-physics-2` | University | 11 or 8 | `calculus-ii`; `multivariable-calculus` alongside | 12 | 168 |
| 13 | Modern Physics | `modern-physics` | University | 12 or 9 | `calculus-ii` | 7 | 128 |
| 14 | Classical Mechanics | `classical-mechanics` | University | 11, 13 | `multivariable-calculus`, `differential-equations`, `linear-algebra` | 10 | 146 |
| 15 | Electromagnetism | `electromagnetism` | University | 12, 13 | `multivariable-calculus`, `differential-equations` | 11 | 170 |
| 16 | Quantum Mechanics | `quantum-mechanics` | University | 13 | `linear-algebra`, `differential-equations` | 10 | 152 |
| 17 | Thermal and Statistical Physics | `thermal-and-statistical-physics` | University | 13 | `multivariable-calculus`, `probability-and-statistics` | 8 | 112 |

Totals: 17 courses · 155 units · 2,501 topic slots, about 1,900 distinct topics (§13).

Course titles are given in both locales; the Chinese title of a Chinese school course is the one its learners know, so the English "Middle School Physics I" is "八年级物理" in Chinese.

### 7.3 Middle School

**Middle School Physics I** (`physics-middle-1`, 130 topics) covers the grade 8 requirements of the compulsory standard and the physics of NGSS MS-PS2 to MS-PS4. Units: measurement and motion (18), sound (9), light (16), heat and changes of state (11), mass and density (11), force (11), force and motion (11), pressure (13), buoyancy (10), work and mechanical energy (10), simple machines (10).

**Middle School Physics II** (`physics-middle-2`, 95 topics) covers grade 9. Units: internal energy and heat engines (14), charge and circuits (14), voltage and resistance (12), Ohm's law (12), electric power (13), household electricity and safety (7), magnetism and electromagnetism (16), communication and energy resources (7).

Their sizes follow the hours the subject has, two or three lessons a week in grades 8 and 9, against four or five for mathematics, so each course is smaller than the mathematics of its grade. The two courses go further than American middle school, which teaches physical science with little calculation; an American learner takes them for the physics of grades 6 to 8 and reaches Physics or AP Physics 1 ready for it. MS-PS1, the structure of matter, belongs to chemistry.

### 7.4 High School

**Physics** (`physics`, 210 topics) is the American high school year, algebra-based, covering HS-PS2 to HS-PS4 and the topics states add to them. Units: units and measurement (8), motion in one dimension (18), vectors and motion in two dimensions (18), since vectors build on displacement, forces and Newton's laws (24), circular motion and gravitation (14), work and energy (16), momentum (12), rotation (10), oscillations and waves (14), sound and light (14), thermal physics (12), electrostatics (12), circuits (16), magnetism and induction (12), modern physics (10).

**Senior Required Physics** (`physics-hs-required`, 180 topics) covers the three required modules. Units: describing motion and physical models (26), interaction and the laws of motion (34), curvilinear motion and universal gravitation (24), mechanical energy and its conservation (22), the limits of Newtonian mechanics and relativity, an introduction (4), the electrostatic field (26), circuits and their applications (26), electromagnetic fields and waves, an introduction (12), energy and sustainable development (6).

**Senior Selective Physics** (`physics-hs-selective`, 182 topics) covers the three selective required modules. Units: momentum and its conservation (18), mechanical oscillations and waves (26), light (20), magnetic fields and the forces they exert (22), electromagnetic induction and its applications (28), electromagnetic waves (8), solids, liquids and gases (16), the laws of thermodynamics (12), wave-particle duality (12), atoms and nuclei (20).

### 7.5 AP and the Gaokao

The AP courses follow the units of their course and exam descriptions, so that a learner sees the order of the exam.

| Course | Units (topics) |
| :--- | :--- |
| AP Physics 1 | Kinematics (22), force and translational dynamics (30), work, energy and power (20), linear momentum (16), torque and rotational dynamics (20), energy and momentum of rotating systems (14), oscillations (14), fluids (14) |
| AP Physics 2 | Thermodynamics (20), electric force, field and potential (24), electric circuits (20), magnetism and electromagnetism (22), geometric optics (18), waves, sound and physical optics (18), modern physics (20) |
| AP Physics C: Mechanics | Kinematics (20), force and translational dynamics (28), work, energy and power (18), linear momentum (16), torque and rotational dynamics (20), energy and momentum of rotating systems (14), oscillations (16) |
| AP Physics C: Electricity and Magnetism | Electric charges, fields and Gauss's law (24), electric potential (16), conductors and capacitors (16), electric circuits (20), magnetic fields and electromagnetism (20), electromagnetic induction (18) |

Most AP topics are topics of Physics and the senior courses seen in the AP order. Each AP course adds the questions of its exam: the experimental design and the "qualitative–quantitative translation" of its free-response section, and, in AP Physics C, the calculus versions of the laws, such as work as an integral of force and Gauss's law for symmetric charge distributions.

**Gaokao Physics** (`gaokao-physics`, 110 topics) is an exam course, as Chinese's Gaokao course and mathematics' SAT and ACT courses are ([Content §10](content.md#10-mathematics)). Its topics are exam topics in the style of the papers, practice-only, each listing as prerequisites the topics of the senior courses it draws on: mechanics (36), electricity and magnetism (36), thermal physics, optics and modern physics (16), experiments (22). Provinces choose physics differently, as the subject chosen first in the "3+1+2" scheme or as one of three in "3+3", but the content asked is the standard's.

### 7.6 University

University courses have no national standard. They follow the order common to the field, as in OpenStax *University Physics*, and their coverage is measured against the Physics GRE outline.

| Course | Units (topics) |
| :--- | :--- |
| University Physics I | Vectors and kinematics (16), Newton's laws (22), work and energy (16), momentum and collisions (12), rotation and angular momentum (22), equilibrium and elasticity (8), gravitation (10), fluid mechanics (10), oscillations (14), waves and sound (18), temperature, heat and kinetic theory (16), thermodynamics (16) |
| University Physics II | Electric charge and field (14), Gauss's law (10), electric potential (14), capacitance and dielectrics (10), current and circuits (18), magnetic fields and forces (16), sources of magnetic field (12), induction (14), inductance and AC circuits (14), Maxwell's equations and electromagnetic waves (12), geometric optics (18), interference and diffraction (16) |
| Modern Physics | Special relativity (22), photons and matter waves (16), the Schrödinger equation in one dimension (20), hydrogen and many-electron atoms (20), molecules and solids (18), nuclear physics (18), particles and cosmology (14) |
| Classical Mechanics | Newtonian mechanics revisited (14), damped and driven oscillations (18), the calculus of variations (10), Lagrangian mechanics (22), central forces and orbits (16), non-inertial frames (10), rigid bodies (16), coupled oscillations and normal modes (14), Hamiltonian mechanics (16), nonlinear dynamics and chaos (10) |
| Electromagnetism | Vector calculus for fields (12), electrostatics (24), potentials and boundary-value problems (18), fields in matter (14), magnetostatics (20), magnetic fields in matter (10), electrodynamics and Maxwell's equations (20), conservation laws (10), electromagnetic waves (18), potentials, fields and radiation (14), relativistic electrodynamics (10) |
| Quantum Mechanics | The wave function (12), the time-independent Schrödinger equation (24), the formalism (18), three dimensions and angular momentum (24), spin (12), identical particles (12), time-independent perturbation theory (14), the variational principle and WKB (12), time-dependent perturbation theory (14), scattering (10) |
| Thermal and Statistical Physics | Energy and the first law (14), entropy and the second law (16), engines and refrigerators (8), free energy and chemical thermodynamics (14), Boltzmann statistics (16), quantum statistics (20), interacting systems and phase transitions (14), kinetic theory and transport (10) |

An algebra-based college physics course is AP Physics 1 and 2, which the College Board describes as equivalent to the first and second courses of that sequence, so it has no course of its own. Mathematics' *Mathematical Methods for the Physical Sciences I* and *II* stay in mathematics, where the upper-division courses name them among the mathematics they assume.

## 8. Experiments

Both standards require experiments: the Chinese standards list the experiments every student must do, 21 in grades 8 and 9, 12 in the required modules and 9 in the selective ones; NGSS makes planning and carrying out investigations a practice; and the AP descriptions require that a quarter of instructional time be spent in hands-on laboratory work. The subject splits each experiment into what a screen can teach and what it cannot.

| In the app | How it is checked |
| :--- | :--- |
| Reading instruments: rulers, vernier calipers, micrometers, stopwatches, thermometers, spring scales, ammeters and voltmeters on several ranges, measuring cylinders | A drawing of the instrument generated from the reading; the answer is a quantity with the right number of digits |
| Choosing apparatus and the order of steps | Choice and order |
| Processing data: tables, graphs, a line of best fit, a slope read as a quantity | Generated data with noise from the seed; the answer is a quantity within a tolerance the topic states |
| Errors and uncertainty: systematic and random errors, the effect of a mistake on the result | Choice with reasons; quantities |
| Designing an investigation: variables, controls, what to measure | Choice and order; in AP, a short written plan judged by a model (§10) |

**Outside the app:** handling the apparatus. Each required experiment has a practice-only topic that sets the experiment as it is done in a laboratory and asks about its data, so a learner who did it with a school or at home is ready for its exam questions, and one who did not still learns its method. Interactive simulations, apparatus a learner moves on screen, built from parts shared by every course, such as resistors, lenses, springs and meters, are designed in [Simulations](simulations.md); until they are built, no problem requires one.

## 9. Inputs, Checkers and Figures

`libs/subject-physics` holds the checkers, pure like the others; `quantity` comes from `libs/subject-math`, because chemistry uses it too (§11).

| Checker | Accepts |
| :--- | :--- |
| `quantity` | A number with a unit, from the math field with a unit keyboard. The value matches within the tolerance the problem gives, 1% of the expected value unless the topic teaches rounding; the unit is any unit of the same dimension, converted (kN for N, J for N·m, km/h for m/s), unless the problem asks for one; when the topic teaches significant figures, their number must match. Feedback names a missing unit, a unit of the wrong dimension, a value off by a power of ten, which is usually a prefix, and a wrong sign |
| `vector` | A vector as magnitude and direction (an angle from a named axis, or a compass direction) or as components; the magnitude by `quantity`, the direction within a stated number of degrees |
| `expression` | A formula in the problem's symbols, as "find the speed at the bottom in terms of $g$ and $h$": the mathematics checker for expressions, with the symbols declared |
| `forces` | A free-body diagram: the forces drawn as arrows from the body on the figure, each named from a list; checked as a set, each force by its name and its direction within 10 degrees, missing and extra forces named in feedback |
| Choice, order, plot | As in mathematics; plotting marks points of a graph of motion or of measured data |

**Numbers.** Problems are generated with exact rational arithmetic, as in mathematics, and the expected value is exact; only the learner's answer is compared within a tolerance. Constants are given by the problem at the precision its level uses, such as $g = 9.8\ \text{N/kg}$ in Chinese middle school and $g = 9.8\ \text{m/s}^2$ elsewhere, and are listed in a reference available during a session (§11). A Chinese middle school problem uses $g = 9.8\ \text{N/kg}$ unless its statement says to take $g = 10\ \text{N/kg}$, as many exam papers do; the answer is then checked against the value the statement gives.

**Figures** are drawn with the figure builders of `libs/subject-math`, `sketch` and `plane`, and new kits of physics: bodies on slopes, pulleys and springs; free-body diagrams; circuits; ray diagrams for mirrors and lenses; wave pictures; field lines; and the instruments of §8. Circuits use the IEC symbols of China, Europe, Japan and Australia, with the resistor as a rectangle; the topic that teaches circuit symbols shows the American zigzag beside it, and the AP exam topics draw resistors as AP papers do.

**Notation.** Vectors are written in bold in English and with an arrow in Chinese, as each locale's textbooks do. Units are SI throughout; one topic converts American customary units.

## 10. Explanations in Words

The standards ask for arguments as well as answers: NGSS for explanations built on evidence, AP for a paragraph that justifies a claim with physics principles, the Gaokao for the reasons of an experiment's design. Most of this is checked by choices whose options each carry a reason ([Content §10](content.md#10-mathematics), `reasonChoice`), which needs no model. Only the AP courses and Physics have judged topics, two to four a course, each with three yes-or-no criteria, such as "Does the response name the force that does work?". They need a calibration set of their own and the judge `science` ([English curriculum §8.3](english-curriculum.md#83-ai-judgment)); until it is calibrated, the topics are not offered.

## 11. Content Model and Core Changes

Physics needs five things of the core and of the apps; chemistry needs the first four.

- **`CourseDef.requires`**: courses of other subjects a course assumes, each with `alongside` when it may be taken at the same time. The compiler checks that each names a course of a registered subject; the course page and the course picker list them, linked to their subject (§6).
- **References during a session**: `SubjectDef.references`, pages a learner may open beside any problem of the subject, each a title and Markdown: physics' constants and its AP equation sheets, chemistry's periodic table and solubility table. A course chooses which it offers, since Gaokao papers give no equation sheet and AP papers do.
- **A calculator**: `SubjectDef.calculator`, a scientific calculator the apps open beside a problem, since a session fills the screen. Mathematics keeps its own rules for when a calculator is allowed.
- **A unit keyboard** on the math field: units with prefixes, typed as `m/s^2` or chosen from a pad, written into the LaTeX as `\mathrm{}` units the `quantity` checker reads; a problem whose unit the learner types sets `keyboard: "units"` on its math input, and in such a field `/` types a slash rather than a fraction.
- **An `arrows` input**: the problem's figure with a body on it, and a list of names; the learner draws arrows from the body and names each, and the response is each arrow's name, origin, direction in whole degrees counterclockwise from the right and drawn length, as `label,origin,angle,length` joined by `;`. Physics' `forces` checker judges it: the set of names, each direction within 10° unless the problem says otherwise, each origin, and, once every direction is right, which arrows are equal or longer; each wrong force it lists carries the reason shown when it is drawn, such as a "force of motion"; field and velocity diagrams may use it later.

`libs/subject-physics` depends on `libs/content` and on `libs/subject-math`, for its exact arithmetic, its parser of the math field and its figure builders; `quantity` and its units live in `libs/subject-math`, since mathematics measures lengths, masses and times from grade 1 and chemistry shares them. [Architecture §3.1](architecture.md#31-dependency-direction) records the dependency when it is built. Everything else is reused: multistep problems, practice-only exam topics, judged writing, prices, and the engine, which needs no change.

The subject is `physics`, marked `Φ` with hue 285.

## 12. Sources of Content and Rights

- **Standards** are cited and summarized, never reproduced. NGSS is copyright of the National Academies Press and its name a trademark of Achieve, so the subject cites it but does not claim it; the AP descriptions are copyright of the College Board.
- **Textbooks** are read for order and coverage only. OpenStax *College Physics 2e* and *University Physics* are licensed CC BY-NC-SA 4.0, which forbids commercial use, so nothing of them is taken: no text, figure or problem.
- **Exam papers.** Released AP questions and Gaokao papers are not copied; exam topics are written in their style, as mathematics' SAT and ACT topics are.
- **Constants** are facts; CODATA values are used with their source named.

## 13. Size

The estimates below count topics in each course, their knowledge points at 3.1 a topic (two for an exam topic), as in mathematics (3.0 overall, 3.1 to 3.2 in its high school courses) and Chinese (3.15), since most problems of physics take several steps, and the fewest distinct problems the statistics require: 30 per knowledge point checked by rules ([Chinese curriculum §14](chinese-curriculum.md#14-size)).

| Course | Topics | Knowledge points | Problems, at least |
| :--- | ---: | ---: | ---: |
| Middle School Physics I | 130 | 403 | 12,100 |
| Middle School Physics II | 95 | 294 | 8,800 |
| Physics | 210 | 651 | 19,500 |
| Senior Required Physics | 180 | 558 | 16,700 |
| Senior Selective Physics | 182 | 564 | 16,900 |
| AP Physics 1 | 150 | 465 | 14,000 |
| AP Physics 2 | 142 | 440 | 13,200 |
| AP Physics C: Mechanics | 132 | 409 | 12,300 |
| AP Physics C: Electricity and Magnetism | 114 | 353 | 10,600 |
| Gaokao Physics | 110 | 220 | 6,600 |
| University Physics I | 180 | 558 | 16,700 |
| University Physics II | 168 | 521 | 15,600 |
| Modern Physics | 128 | 397 | 11,900 |
| Classical Mechanics | 146 | 453 | 13,600 |
| Electromagnetism | 170 | 527 | 15,800 |
| Quantum Mechanics | 152 | 471 | 14,100 |
| Thermal and Statistical Physics | 112 | 347 | 10,400 |

Courses share topics, as in mathematics: Physics, the senior required course and AP Physics 1 teach mostly the same mechanics, and University Physics I is AP Physics C: Mechanics with more. **For the whole subject**, about **1,900 distinct topics and 5,800 knowledge points, with at least 170,000 distinct problems**: the middle school courses 225 topics, the high school and AP layer about 730, the Gaokao 110, University Physics and Modern Physics about 260 beyond them, and the upper division about 580. That is under half of mathematics (4,100 topics) and about three quarters of English (2,503).

## 14. Order of Work

1. **Decisions first:** a reviewer who teaches physics in a Chinese school and one who teaches AP Physics; the core changes of §11.
2. **First slice: mechanics.** The mechanics that Physics, the senior required course and AP Physics 1 share: kinematics, forces and Newton's laws, circular motion, energy and momentum, about 150 topics. It serves three courses at once and tests `quantity`, `vector`, `forces`, multistep problems and the figure kits on the largest part of the subject.
3. **Middle school**, both courses, with the instrument drawings and the experiment topics of §8.
4. **The rest of high school and AP:** electricity and magnetism, waves and optics, thermal and modern physics, the AP exam questions and the judged topics of §10.
5. **Gaokao Physics**, then the calculus-based courses: AP Physics C and University Physics I and II.
6. **Modern Physics and the upper division.**

[Physics Development Plan](physics-development-plan.md) breaks this list down into milestones, files and gates.

## 15. Risks and Questions

- **Tolerance and rounding.** A learner who rounds an intermediate result may miss a 1% tolerance; the pilot measures how often right methods are rejected, and the tolerance is set from it.
- **Drawing on a phone.** Free-body diagrams and, later, ray diagrams drawn by finger need testing on real devices.
- **Experiments outside the app** cannot be verified; the subject teaches their method and data, not the handling.
- **Integrated science.** Primary school science and NGSS middle school physical science, life science and earth science could become a subject of their own; whether it is worth building is decided after physics and chemistry.
- **Other examinations.** The HKDSE, the GCE O- and A-Levels, the IB Diploma and the examinations of Japan, Korea, Taiwan and Brazil each need an exam course; which come first is decided by the learners who ask.

## 16. References

- Ministry of Education. *Compulsory Education Physics Curriculum Standard (2022 edition)* and *Compulsory Education Curriculum Plan (2022 edition)*. Beijing Normal University Press, 2022.
- Ministry of Education. *Senior Secondary Physics Curriculum Standard (2017 edition, revised 2020)*. People's Education Press; 2017 edition 2018.
- General Office of the State Council. *Guiding Opinions on Advancing the Reform of the Way Senior Secondary Schools Educate in the New Era* (关于新时代推进普通高中育人方式改革的指导意见), 2019.
- National Education Examinations Authority. *China Gaokao Evaluation System* (中国高考评价体系). People's Education Press, 2019.
- National Research Council. *A Framework for K-12 Science Education: Practices, Crosscutting Concepts, and Core Ideas*. National Academies Press, 2012.
- NGSS Lead States. *Next Generation Science Standards: For States, By States*. National Academies Press, 2013.
- College Board. *AP Physics 1: Algebra-Based*, *AP Physics 2: Algebra-Based*, *AP Physics C: Mechanics* and *AP Physics C: Electricity and Magnetism*, Course and Exam Descriptions, 2024.
- Bureau International des Poids et Mesures. *The International System of Units (SI)*, 9th edition, 2019.
- Mohr, P. J., Newell, D. B., Taylor, B. N., and Tiesinga, E. CODATA recommended values of the fundamental physical constants: 2022. *Reviews of Modern Physics*, 97, 025002 (2025).
- Ling, S. J., Sanny, J., and Moebs, W. *University Physics*, volumes 1 to 3. OpenStax, 2016.
- Educational Testing Service. *GRE Physics Test Practice Book*, content outline.
