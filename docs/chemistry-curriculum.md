# Chemistry Curriculum

> English | [简体中文](chemistry-curriculum.zh-CN.md)

This document specifies the design of the chemistry subject: its sources, its audiences, its knowledge graph, its fifteen courses from middle school through AP, the Gaokao and the foundation courses of a university major, how it writes and checks formulas, equations, names and structures, how it treats experiments, and the size of each course in topics, knowledge points and problems. It applies the method of [The Math Academy Way](the-math-academy-way.md), runs on the core described in [Content](content.md) and [Learning Engine](learning-engine.md), and shares with [Physics Curriculum](physics-curriculum.md) its use of mathematics (§6 there) and the core changes of its §11. Nothing of it is built yet; §14 gives the order of work.

---

## 1. Principles

1. **Chemistry is a subject of its own.** Chinese textbooks teach it in grade 9, American high schools as a course of a year, and universities as a sequence of courses. Its graph hardly meets physics', and its checkers, formulas, equations, names and structures, are its own ([Physics Curriculum §1](physics-curriculum.md#1-principles)).
2. **One subject, one graph.** Chinese, American and university learners share one knowledge graph; courses are views over it ([Content §6](content.md#6-courses)).
3. **Follow the school standards.** Each course teaches what an official standard asks of its level and invents no content: the Ministry of Education's curriculum standards for China, NGSS for American middle and high school, the College Board's course and exam description for AP Chemistry (§2). University courses follow the foundation areas of the American Chemical Society's guidelines for a chemistry degree (§7.6).
4. **The language of chemistry is checked by rules.** Formulas, equations, electron configurations, names and structures have exact rules, so checkers judge them exactly and say what is wrong: an unbalanced element, a charge left off, an isomer instead of the molecule asked for (§9).
5. **The mathematics a topic uses is learned in mathematics.** As in physics, a course names the mathematics courses it assumes, and chemistry teaches only the mathematics done the chemistry way: units, significant figures, the mole and the logarithms of pH ([Physics Curriculum §6](physics-curriculum.md#6-mathematics-in-physics)).
6. **Experiments are part of the course, and safe.** What a screen can teach, such as apparatus, procedures, observations, data and errors, is taught and checked in the app; handling chemicals is done in a school laboratory. The subject never asks a learner to carry out an experiment with hazardous substances at home (§8).
7. **Never copy textbooks or exam papers.** Problems are generated, explanations are written for the subject, and molecules are a data set of its own (§12).

## 2. Sources

| Document | Issued by | What the subject takes from it |
| :--- | :--- | :--- |
| *Compulsory Education Chemistry Curriculum Standard (2022)* (义务教育化学课程标准（2022年版）) | Ministry of Education, April 2022 | Grade 9: the themes scientific inquiry and chemical experiments, properties and uses of substances, composition and structure of substances, chemical change, and chemistry and society with interdisciplinary practice; the content requirements under each; the 8 experiments every student must do, such as preparing oxygen and carbon dioxide and making a sodium chloride solution of a given concentration; interdisciplinary practice of at least 10% of the subject's time |
| *Senior Secondary Chemistry Curriculum Standard (2017 edition, revised 2020)* (普通高中化学课程标准（2017年版2020年修订）) | Ministry of Education; the 2017 edition published January 2018, the revision announced in June 2020, which changed only the preface | Grades 10 to 12: the required course in five themes (4 credits) and three selective required modules of 2 credits each: principles of chemical reactions, structure and properties of matter, and basic organic chemistry; their experiments and levels of academic quality |
| *A Framework for K-12 Science Education* (2012) and NGSS (2013) | National Research Council; Achieve and the states | American middle and high school: MS-PS1 and HS-PS1, matter and its interactions, and the parts of MS-PS3 and HS-PS3 on energy in chemical processes |
| *AP Chemistry* course and exam description, effective fall 2024 | College Board | AP Chemistry: its nine units, learning objectives, science practices, the periodic table and equation sheet of the exam, and at least 16 hands-on laboratory investigations, 6 of them guided inquiry |
| *ACS Guidelines and Evaluation Procedures for Bachelor's Degree Programs* (2023, updated 2025) | American Chemical Society | University courses: the foundation areas analytical, biochemistry, inorganic, organic and physical chemistry, and what each covers |
| IUPAC *Nomenclature of Inorganic Chemistry* (2005), *Nomenclature of Organic Chemistry* (2013) and *Quantities, Units and Symbols in Physical Chemistry* (2007) | International Union of Pure and Applied Chemistry | English names, symbols and how quantities are written; what the name checker accepts |
| *Principles of Nomenclature of Organic Compounds 2017* (有机化合物命名原则 2017) and the Chinese names of the elements | Chinese Chemical Society; China National Committee for Terms in Sciences and Technologies | Chinese names of compounds and elements |
| Standard atomic weights | IUPAC Commission on Isotopic Abundances and Atomic Weights | The periodic tables of the subject, rounded as each level's textbooks and exams round them (Cl as 35.5 in Chinese school, 35.45 on the AP table) |

The Gaokao follows the senior secondary standard, as in physics ([Physics Curriculum §2](physics-curriculum.md#2-sources)). Statements of this document about the standards and the AP description were checked on 2026-12-10 against the Ministry's PDFs of the compulsory standard, the senior standard's text and the College Board's course page and course and exam description.

## 3. Audiences

| | Chinese school learners | American school learners | University learners and adults |
| :--- | :--- | :--- | :--- |
| Who | Children of families that follow mainland schooling abroad, and learners in China | Middle and high school students, AP candidates, home-schooled learners | Students of chemistry, biology, medicine and engineering; adults returning to chemistry, such as before a medical school's prerequisites |
| Courses | Middle School Chemistry, the senior required and selective courses, Gaokao Chemistry | Middle School Chemistry, Chemistry, AP Chemistry | General Chemistry I and II, Organic Chemistry I and II, and five foundation courses |
| Mathematics assumed | The grade's mathematics | Algebra I for Chemistry; Algebra II for AP Chemistry | Precalculus for General Chemistry; calculus for physical chemistry |
| Explanations in | Chinese | English | Either |

Learners in the other first markets use the same courses, and exam courses for their examinations come later, by demand (§15).

## 4. What Carries Over from Mathematics

| Idea | In chemistry |
| :--- | :--- |
| Knowledge graph and frontier | Strong order in the quantitative and structural core: atoms before bonds, formulas before equations, the mole before stoichiometry, equilibrium before acids and buffers. Weaker order among the descriptive chemistry of elements and compounds |
| Spaced repetition | Strong: ions and their charges, names, reactions of the elements and their compounds, the reactions of functional groups are the facts of chemistry and are forgotten without it |
| Fractional implicit repetition | Strong: a stoichiometry problem practices formulas, equations and molar mass; an organic synthesis practices every reaction it uses |
| Multistep problems | Common: a titration, a yield, a synthesis in steps |
| Automaticity | Writing formulas from names and names from formulas, balancing equations, molar masses |
| New | Formulas, equations, electron configurations, names in two languages, molecular structures, apparatus and observations (§8, §9) |

## 5. The Knowledge Graph

The subject has seven strands ([Content §1](content.md#1-concepts)).

| Strand | Contents |
| :--- | :--- |
| Methods | Measurement, units and significant figures, the mole and molar quantities, concentrations, data and errors |
| Structure | Atoms and electrons, the periodic table and periodic trends, bonding, molecular shape, intermolecular forces, solids; later quantum chemistry and symmetry |
| Reactions | Kinds of reaction, equations, ionic equations, redox, stoichiometry, energy of reactions |
| Equilibrium and rates | Kinetics, chemical equilibrium, acids and bases, buffers, solubility, electrochemistry, thermodynamics |
| Elements and compounds | The descriptive chemistry of metals and non-metals and their compounds: air, water, carbon, sodium, chlorine, iron, sulfur, nitrogen, aluminium, silicon; later main-group and coordination chemistry |
| Organic and biological | Hydrocarbons, functional groups, isomers, reactions and mechanisms, synthesis, polymers, biomolecules; later biochemistry |
| Experiment | Apparatus and safety, procedures, observations, separation and identification, titration, preparing and collecting gases (§8) |

Chemistry's facts, such as the charge of an ion or the product of a reaction, are topics of their own, learned in small batches and reviewed like any topic, as Chinese learns characters; the [By Heart](by-heart.md) kind of item may hold them later, once the batches show how well topics alone keep them (§15).

## 6. Mathematics in Chemistry

As in physics, courses name the mathematics courses they assume with `CourseDef.requires`, and chemistry never links into the mathematics graph ([Physics Curriculum §6](physics-curriculum.md#6-mathematics-in-physics)). Its methods strand teaches the mathematics chemistry does: units and dimensional analysis, significant figures, the mole and Avogadro's number, ratios in stoichiometry, concentrations and dilution, pH and logarithms read as chemistry, the integrated rate laws, and, in physical chemistry, partial derivatives of state functions. The mathematics each course assumes is given in §7.

## 7. Courses

### 7.1 Course Map

```mermaid
flowchart LR
  MC[Middle School Chemistry] --> REQ[Senior Required] --> SEL[Senior Selective] --> GK[Gaokao Chemistry]
  MC --> CH[Chemistry] --> AP[AP Chemistry]
  CH & REQ --> GC1[General Chemistry I] --> GC2[General Chemistry II]
  AP --> GC2
  GC2 --> OC1[Organic Chemistry I] --> OC2[Organic Chemistry II] --> BIO[Biochemistry]
  GC2 --> AN[Analytical Chemistry]
  GC2 --> PC1[Physical Chemistry I] --> PC2[Physical Chemistry II]
  GC2 & PC2 --> IN[Inorganic Chemistry]
```

Sequences ([Content §6](content.md#6-courses)):

- **Chinese school:** Middle School Chemistry, Senior Required, Senior Selective, Gaokao Chemistry.
- **American:** Middle School Chemistry, Chemistry, AP Chemistry.
- **University:** General Chemistry I and II, Organic Chemistry I and II, then Analytical Chemistry, Physical Chemistry I and II, Inorganic Chemistry and Biochemistry.

AP Chemistry is described by the College Board as equivalent to a one-year introductory college course in general chemistry, so a learner who finishes it goes on to Organic Chemistry I or to General Chemistry II for the topics AP leaves out, as foundations.

### 7.2 Summary

Topic counts are planning estimates from the standards, not counts of written content.

| # | Course | Id | Shelf | Builds on | Mathematics assumed | Units | Topics |
| ---: | :--- | :--- | :--- | :--- | :--- | ---: | ---: |
| 1 | Middle School Chemistry (九年级化学) | `chemistry-middle` | Middle school | — | `6th-grade-math` | 13 | 130 |
| 2 | Chemistry | `chemistry` | High school | 1 | `algebra-i` | 17 | 224 |
| 3 | Senior Required Chemistry (高中化学必修) | `chemistry-hs-required` | High school | 1 | `8th-grade-math` | 14 | 198 |
| 4 | Senior Selective Chemistry (高中化学选择性必修) | `chemistry-hs-selective` | High school | 3 | `precalculus` alongside | 13 | 224 |
| 5 | AP Chemistry | `ap-chemistry` | AP | 2 or 3 | `algebra-ii` | 9 | 222 |
| 6 | Gaokao Chemistry (高考化学) | `gaokao-chemistry` | Exams | 4 | as 4 | 5 | 120 |
| 7 | General Chemistry I | `general-chemistry-1` | University | 2 or 3 | `precalculus` | 10 | 142 |
| 8 | General Chemistry II | `general-chemistry-2` | University | 7 or 5 | `precalculus` | 9 | 138 |
| 9 | Organic Chemistry I | `organic-chemistry-1` | University | 8 or 5 | — | 10 | 160 |
| 10 | Organic Chemistry II | `organic-chemistry-2` | University | 9 | — | 10 | 150 |
| 11 | Analytical Chemistry | `analytical-chemistry` | University | 8 | `calculus-i` | 7 | 110 |
| 12 | Physical Chemistry I | `physical-chemistry-1` | University | 8 | `multivariable-calculus` | 10 | 130 |
| 13 | Physical Chemistry II | `physical-chemistry-2` | University | 12 | `linear-algebra`, `differential-equations` | 10 | 140 |
| 14 | Inorganic Chemistry | `inorganic-chemistry` | University | 8, 13 | `linear-algebra` | 11 | 150 |
| 15 | Biochemistry | `biochemistry` | University | 10 | — | 12 | 152 |

Totals: 15 courses · 160 units · 2,390 topic slots, about 1,850 distinct topics (§13).

Physical Chemistry I and II also name `physics` courses they assume: University Physics I, and for II, Modern Physics alongside. `CourseDef.requires` takes courses of any subject.

### 7.3 Middle School

**Middle School Chemistry** (`chemistry-middle`, 130 topics) covers the grade 9 requirements of the compulsory standard and NGSS MS-PS1. Units: matter and its changes (8), the laboratory and its safety (10), air and oxygen (10), water (8), atoms, molecules and elements (13), formulas and valence (12), equations and the conservation of mass (12), carbon and its oxides (8), fuels and energy (5), metals (11), solutions (10), acids, bases and salts (18), chemistry and life (5). Its size follows the hours of grade 9 chemistry, two or three lessons a week for one year, so it is smaller than the mathematics of grade 8 (139 topics).

American middle school teaches the structure of matter with few formulas and no equations to balance; an American learner takes this course for it and reaches Chemistry ready for it.

### 7.4 High School

**Chemistry** (`chemistry`, 224 topics) is the American high school year, covering HS-PS1 and what states add. Units: matter and measurement (14), atomic structure (14), electrons and the periodic table (16), chemical bonding (16), molecular shape and intermolecular forces (14), formulas and names (14), chemical reactions (16), the mole (12), stoichiometry (16), gases (14), solutions (12), thermochemistry (12), rates and equilibrium (14), acids and bases (14), oxidation and reduction (10), nuclear chemistry (8), organic chemistry, an introduction (8).

**Senior Required Chemistry** (`chemistry-hs-required`, 198 topics) covers the required course. Units: classification of matter and its changes (14), ionic reactions (12), redox reactions (14), sodium, chlorine and their compounds (16), amount of substance (18), iron and metal materials (14), atomic structure and the periodic law (20), chemical bonds (10), compounds of sulfur and nitrogen (20), inorganic non-metallic materials (6), chemical reactions and energy (12), the rate and limit of reactions (12), simple organic compounds (22), chemistry and sustainable development (8).

**Senior Selective Chemistry** (`chemistry-hs-selective`, 224 topics) covers the three selective required modules in one course, as Senior Selective Physics does. Principles of chemical reactions: thermochemistry (14), rates and equilibrium (26), ionic equilibria in water (28), electrochemistry (20). Structure and properties of matter: atomic structure and properties (16), molecular structure and properties (20), crystal structure and properties (16). Basic organic chemistry: the structure and study of organic compounds (12), hydrocarbons (16), derivatives of hydrocarbons (26), biomolecules (10), synthetic polymers (8), organic synthesis (12).

### 7.5 AP and the Gaokao

**AP Chemistry** (`ap-chemistry`, 222 topics) follows the nine units of its course and exam description: atomic structure and properties (24), compound structure and properties (24), properties of substances and mixtures (30), chemical reactions (24), kinetics (22), thermochemistry (20), equilibrium (26), acids and bases (28), thermodynamics and electrochemistry (24). Most of its topics are topics of Chemistry and the senior selective course seen in the AP order; it adds the exam's questions on experimental design, particulate diagrams and the justification of claims with data.

**Gaokao Chemistry** (`gaokao-chemistry`, 120 topics) is an exam course of practice-only exam topics in the style of the papers, each listing the senior topics it draws on: basic concepts and inorganic chemistry (30), principles of reactions (30), structure (16), organic chemistry (24), experiments (20). Provinces offer chemistry as one of the subjects chosen second in "3+1+2" or one of three in "3+3"; the content asked is the standard's.

### 7.6 University

University courses follow the foundation areas of the ACS guidelines and the order common to the field, with the ACS Exams as a yardstick of coverage.

| Course | Units (topics) |
| :--- | :--- |
| General Chemistry I | Matter, measurement and atoms (14), stoichiometry (16), reactions in aqueous solution (14), gases (12), thermochemistry (14), quantum theory and electron configurations (16), periodic properties (10), bonding and Lewis structures (14), molecular geometry and orbitals (18), intermolecular forces, liquids and solids (14) |
| General Chemistry II | Solutions and colligative properties (14), kinetics (18), equilibrium (16), acids and bases (20), buffers, titrations and solubility (18), entropy and free energy (14), electrochemistry (16), nuclear chemistry (10), transition metals and coordination compounds (12) |
| Organic Chemistry I | Structure and bonding (14), acids and bases in organic chemistry (10), alkanes and conformations (14), stereochemistry (16), reactions and mechanisms (12), alkenes (20), alkynes (10), substitution and elimination (22), alcohols, ethers and epoxides (18), spectroscopy: IR, NMR and mass spectrometry (24) |
| Organic Chemistry II | Conjugated systems and pericyclic reactions (14), aromaticity (12), electrophilic aromatic substitution (16), aldehydes and ketones (20), carboxylic acids and their derivatives (22), enols and enolates (18), amines (14), carbohydrates (10), amino acids, peptides and proteins (10), planning syntheses (14) |
| Analytical Chemistry | Statistics of measurement and quality (16), equilibria in analysis (14), gravimetric and titrimetric methods (18), electrochemical methods (14), spectroscopic methods (20), chromatography and separations (18), mass spectrometry (10) |
| Physical Chemistry I | Gases (10), the first law (16), the second and third laws (16), free energy and chemical equilibrium (16), phase equilibria (14), solutions (12), the thermodynamics of electrochemistry (8), kinetic theory (10), chemical kinetics (18), reaction dynamics (10) |
| Physical Chemistry II | Foundations of quantum mechanics (14), model systems (18), the hydrogen atom (12), many-electron atoms (12), bonding and molecular orbitals (16), computational chemistry (10), symmetry and group theory (12), rotational and vibrational spectroscopy (16), electronic and magnetic resonance spectroscopy (14), statistical thermodynamics (16) |
| Inorganic Chemistry | Atomic structure and periodic trends (10), symmetry (12), bonding models (14), acids, bases and redox (14), the solid state (14), main-group chemistry (20), coordination compounds (14), crystal and ligand field theory (16), reactions of complexes (12), organometallic chemistry (16), bioinorganic chemistry (8) |
| Biochemistry | Water, pH and buffers (8), amino acids and proteins (18), protein function (12), enzymes and their kinetics (18), carbohydrates (10), lipids and membranes (12), nucleic acids (12), metabolism and bioenergetics (10), glycolysis and gluconeogenesis (14), the citric acid cycle and oxidative phosphorylation (16), lipid and nitrogen metabolism (14), regulation and signalling (8) |

Biochemistry is the ACS foundation course; a full biology subject would take molecular and cell biology further, and is not part of chemistry.

## 8. Experiments

Both standards require experiments, as in physics ([Physics Curriculum §8](physics-curriculum.md#8-experiments)): eight in grade 9, among them removing insoluble impurities from crude salt and exploring the conditions of burning; and the AP description requires a quarter of instructional time in hands-on laboratory work, with at least 16 investigations. Chemistry's experiments are what exams ask most about: the Gaokao's experiment questions and AP's free-response questions on procedures and data.

| In the app | How it is checked |
| :--- | :--- |
| Apparatus and its use: naming it, choosing it, assembling it; safety rules and what to do after an accident | Drawings of apparatus; choice and order |
| Reading instruments: burettes, measuring cylinders and pipettes at the meniscus, balances, thermometers, pH meters | A drawing generated from the reading; a quantity with the right digits |
| Procedures: preparing and collecting gases, dissolving, filtering, evaporating, distilling, extracting, titrating | Order of steps; choice with reasons, such as why a gas is collected over water |
| Observations and conclusions: colours, precipitates, gases; identifying ions and substances from what is seen | Choice; the observation of a reaction typed or chosen; flow charts of identification as order |
| Data: titrations, yields, rates and equilibrium from generated measurements | Quantities within a stated tolerance |

**Simulations:** titration, equilibrium, rates, cells and particle diagrams may be explored and asked about on screen, as designed in [Simulations](simulations.md); they teach the relations an experiment shows, not the handling.

**Outside the app:** handling chemicals, which is done in a school laboratory under a teacher. Each required experiment has a practice-only topic that sets it as it is done in a laboratory and asks about its procedure, observations and data. **Safety is a rule of the content**: no problem, explanation or experiment topic asks or encourages a learner to do an experiment at home beyond the harmless ones the standards themselves suggest, such as dissolving salt or sugar; the hazards of reactions are taught as safety, and the review of a course checks it (§14).

## 9. Inputs, Checkers and Figures

`libs/subject-chemistry` holds the checkers, pure like the others; `quantity` comes from `libs/subject-math` ([Physics Curriculum §11](physics-curriculum.md#11-content-model-and-core-changes)).

| Checker | Accepts |
| :--- | :--- |
| `formula` | A formula typed on a chemistry keyboard, where digits after a symbol become subscripts: charges (`Fe^{3+}`), parentheses (`Ca(OH)2`), hydrates (`CuSO4·5H2O`). Compared by elements, counts and charge, and by the form the topic teaches: ionic compounds with the cation first and lowest ratios, `Ca(OH)2` rather than `CaO2H2`. Feedback names a symbol in the wrong case (`CO` for `Co`), a missing charge and an unreduced ratio |
| `equation` | A chemical equation: formulas with coefficients on both sides of an arrow. Checked for the right species, the balance of each element and of charge, and coefficients in lowest whole numbers; feedback names the element that does not balance with its counts on each side. The arrow may be `→`, `=` as Chinese textbooks write it, or `⇌`. Conditions over the arrow (heat, ignite, catalyst), the marks ↑ and ↓, and state symbols (s), (l), (g), (aq) are required only where the topic teaches them: the Chinese standard asks for conditions and marks, AP for state symbols in net ionic equations. Half-equations take `e^-` |
| `electron-config` | Electron configurations, written in full or after a noble-gas core (`[Ar] 3d6 4s2`), in order of shell or of filling; the exceptions such as chromium and copper as the standards teach them |
| `name` | Names of compounds in the language the course explains in: English names by IUPAC's recommendations and the common names the standards accept, ignoring case and spacing but not hyphens, commas or locants; Chinese names by the Chinese Chemical Society's rules. Formulas are the same in both locales, names are not, so every name problem holds the accepted names of both |
| `structure` | A molecule as a typed condensed formula (`CH3CH2OH`, `CH2=CHCOOH`), parsed into a molecular graph and compared with the expected one as graphs, so that any correct way of writing it is accepted and an isomer is named as an isomer. Later, a structure drawn on a molecule pad (§11) |
| Choice, order, plot | As in mathematics: skeletal structures, Lewis structures and mechanisms are chosen among drawn options until the molecule pad exists; plotting marks titration curves and rate data |

**Molecules as data.** The molecules problems use are a data set of the subject: each molecule's structure as SMILES, its formula, its English and Chinese names, and its 2D coordinates for drawing. A tool checks the data and computes the coordinates with RDKit (BSD license) ahead of time, so that the content stays pure and drawings are the same everywhere, as Chinese keeps stroke data.

**Figures:** the periodic table, apparatus, particulate diagrams of atoms and molecules, energy diagrams of reactions, titration curves, phase diagrams, orbital box diagrams, crystal cells, and molecules drawn as skeletal, condensed, ball-and-stick or Lewis structures from their coordinates.

**Notation.** Chinese textbooks write equations with an equals sign and conditions over it, and mark valence over an element; American ones use arrows and state symbols. Each course shows the notation of its standard, and the checker accepts both. Atomic weights are those of each level's periodic table (§2).

## 10. Explanations in Words

As in physics ([Physics Curriculum §10](physics-curriculum.md#10-explanations-in-words)), arguments are mostly checked by choices whose options carry reasons. AP Chemistry and Chemistry have two to four judged topics each, justifying a claim about a particulate diagram or a set of data, judged by `science` once it is calibrated.

## 11. Content Model and Core Changes

Chemistry needs the first four changes of physics ([Physics Curriculum §11](physics-curriculum.md#11-content-model-and-core-changes)): `CourseDef.requires`, references during a session (its periodic tables, solubility table and table of ions, each course choosing the table of its level), the calculator and the unit keyboard. It adds two:

- **A chemistry keyboard** on the text field, `input.kind: "text"` with `keyboard: "chemistry"`: element symbols, subscripts and superscripts, charges, arrows, ↑ and ↓, state symbols, the middle dot of hydrates, and conditions over an arrow.
- **A molecule pad**, later: an input for drawing skeletal and Lewis structures, with atoms, bonds, charges, lone pairs and wedges, whose response is the molecule as SMILES with its drawing; the `structure` checker compares it as a graph. Until it exists, drawn structures are chosen, not drawn (§9).

`libs/subject-chemistry` depends on `libs/content` and `libs/subject-math`, as `libs/subject-physics` does; the molecules and their coordinates live in `content/chemistry` as data. The engine needs no change.

The subject is `chemistry`, marked `Fe` with hue 150.

## 12. Sources of Content and Rights

- **Standards** are cited and summarized, never reproduced.
- **Textbooks** are read for order and coverage only. OpenStax *Chemistry 2e* and *Organic Chemistry* are licensed CC BY-NC-SA 4.0, which forbids commercial use, so nothing of them is taken.
- **Names and structures** are facts and follow published rules; the data set of molecules is written for the subject, and RDKit is used as a tool, not shipped.
- **Exam papers.** Released AP questions and Gaokao papers are not copied; exam topics are written in their style.

## 13. Size

As in physics: knowledge points at 3.1 a topic (two for an exam topic), and at least 30 distinct problems for each one checked by rules ([Physics Curriculum §13](physics-curriculum.md#13-size)).

| Course | Topics | Knowledge points | Problems, at least |
| :--- | ---: | ---: | ---: |
| Middle School Chemistry | 130 | 403 | 12,100 |
| Chemistry | 224 | 694 | 20,800 |
| Senior Required Chemistry | 198 | 614 | 18,400 |
| Senior Selective Chemistry | 224 | 694 | 20,800 |
| AP Chemistry | 222 | 688 | 20,600 |
| Gaokao Chemistry | 120 | 240 | 7,200 |
| General Chemistry I | 142 | 440 | 13,200 |
| General Chemistry II | 138 | 428 | 12,800 |
| Organic Chemistry I | 160 | 496 | 14,900 |
| Organic Chemistry II | 150 | 465 | 14,000 |
| Analytical Chemistry | 110 | 341 | 10,200 |
| Physical Chemistry I | 130 | 403 | 12,100 |
| Physical Chemistry II | 140 | 434 | 13,000 |
| Inorganic Chemistry | 150 | 465 | 14,000 |
| Biochemistry | 152 | 471 | 14,100 |

Courses share topics: Chemistry, the senior required course and General Chemistry I teach the same foundations, and AP Chemistry is mostly the senior selective course's principles and structure with General Chemistry II. **For the whole subject**, about **1,850 distinct topics and 5,600 knowledge points, with at least 165,000 distinct problems**: middle school 130 topics, the high school and AP layer about 600, the Gaokao 120, general chemistry about 80 beyond them, organic chemistry about 260, and the other four university courses about 640. That is about the size of physics (1,900) and three quarters of English (2,503).

## 14. Order of Work

1. **Decisions first:** a reviewer who teaches chemistry in a Chinese school and one who teaches AP Chemistry, who also review experiments for safety (§8); the core changes, shared with physics.
2. **First slice: the foundations.** What Middle School Chemistry, Chemistry, the senior required course and AP Chemistry's first units share: atoms and the periodic table, formulas and names, the mole, equations and stoichiometry, about 150 topics. It tests `formula`, `equation`, `name`, `quantity` and the chemistry keyboard where every later course depends on them.
3. **Middle school**, with apparatus drawings and the experiment topics of §8.
4. **The rest of high school and AP:** elements and compounds, reaction principles, structure, and the AP questions.
5. **Organic chemistry**, with the molecule data set, the `structure` checker and its drawings; then Gaokao Chemistry.
6. **University:** general chemistry, then organic chemistry with the molecule pad, then the other four courses.

## 15. Risks and Questions

- **Descriptive chemistry is many facts.** The reactions of elements and compounds are where the subject is most like vocabulary; whether topics and their reviews keep them, or they need items kept by heart, is measured in the pilot.
- **Names in two languages** double the work of every name problem, and Chinese organic names follow rules revised in 2017 that older materials do not.
- **Drawing molecules on a phone** is new to the platform, as handwriting was, and waits for the molecule pad.
- **Safety** depends on review: the rule of §8 is checked by the reviewers before a course is offered.
- **Other examinations** come after these, as in physics.

## 16. References

- Ministry of Education. *Compulsory Education Chemistry Curriculum Standard (2022 edition)*. Beijing Normal University Press, 2022.
- Ministry of Education. *Senior Secondary Chemistry Curriculum Standard (2017 edition, revised 2020)*. People's Education Press; 2017 edition 2018.
- National Research Council. *A Framework for K-12 Science Education*. National Academies Press, 2012; NGSS Lead States. *Next Generation Science Standards*. National Academies Press, 2013.
- College Board. *AP Chemistry Course and Exam Description*, effective fall 2024.
- American Chemical Society. *ACS Guidelines and Evaluation Procedures for Bachelor's Degree Programs*, 2023, updated 2025.
- IUPAC. *Nomenclature of Inorganic Chemistry: IUPAC Recommendations 2005*; *Nomenclature of Organic Chemistry: IUPAC Recommendations and Preferred Names 2013*; *Quantities, Units and Symbols in Physical Chemistry*, 3rd edition, 2007.
- Chinese Chemical Society. *Principles of Nomenclature of Organic Compounds 2017* (有机化合物命名原则 2017). Science Press, 2018.
- Flowers, P., et al. *Chemistry 2e*. OpenStax, 2019.
- RDKit: Open-source cheminformatics. <https://www.rdkit.org>.
