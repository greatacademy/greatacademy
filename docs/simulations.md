# Simulations

> English | [简体中文](simulations.zh-CN.md)

This document specifies interactive simulations: models a learner changes on screen, such as a circuit whose switch is closed, a titration whose burette is opened, or a parabola whose coefficients are dragged, shown beside an explanation or asked about in a problem. It is part of the core and belongs to no subject: physics uses it first, chemistry next, and mathematics wherever a moving figure teaches better than a still one. Nothing of it is built yet; §12 gives the order of work. It extends the content model of [Content](content.md), and the subjects that use it say where in their own designs ([Physics Curriculum §8](physics-curriculum.md#8-experiments), [Chemistry Curriculum §8](chemistry-curriculum.md#8-experiments)).

## 1. Principles

1. **A simulation teaches a relation, not a toy.** Each one exists for knowledge points that name it, and shows how a quantity answers when another changes: the brightness of a bulb when cells are added, the pH when base is added, the vertex when $b$ changes.
2. **Its model is pure.** A model is a function of its parameters and of time, in the subject's library, with no clock and no randomness but a seed; the same inputs always give the same state, on the client and on the server.
3. **The server checks, as for every problem.** A response is the settings the learner chose, never a verdict computed on the client; the server runs the model again and checks the outcome with the checkers the subject already has.
4. **It never gives the answer away.** A problem whose answer a simulation would show either hides that reading or asks for a prediction before the learner runs it (§6).
5. **Two dimensions first.** Scenes are drawn as SVG, in the style of the subject's figures, on every client; three dimensions may come later for what needs them (§11).
6. **Accessible and in both locales.** Every control is a real control with a label, every reading is text, and the scene has an `alt` that states what changes, as a figure does ([Content §4](content.md#4-knowledge-points-and-generators)).

## 2. Where the Idea Comes From

Interactive lessons in electronics show a circuit in three dimensions beside a chart of its readings. Each lesson there is data: the parameters a learner may change, each choice with a sentence saying what it does, an initial state, a step that advances the state in time, and a function that turns the state into readings, the brightness of each bulb, the current in each wire and the labels shown. The scene only draws what that function returns. This design takes the structure, a model separate from its drawing and lessons as data, and nothing else: the lessons seen carry no licence, so none of their code, drawings or texts is taken.

## 3. The Model

A subject's library defines a simulation as a `SimDef`:

```ts
const cells: SimDef<CellParams, CellState> = {
  id: "cells-and-bulb",
  params: {
    cells: choiceParam(["one", "series", "parallel"], t("Batteries", "电池")),
    closed: switchParam(t("Switch", "开关")),
  },
  initial: (params, rng) => ({ charge: [1, 1] }),
  step: (state, params, dt) => discharge(state, params, dt),
  solve: (state, params) => ({
    readings: { volts: quantity(…, "V"), amps: quantity(…, "A") },
    scene: circuitScene(…),
  }),
};
```

- **`params`** are the settings a learner may change: a choice, a switch, a number on a slider with its range and step, or a position dragged within a region. Each has a label in every locale, and a choice may carry a note saying what it does.
- **`initial`** gives the state at time zero from the parameters and a seeded `Rng`, so that a problem can draw a different circuit or solution for each seed.
- **`step`** advances the state by `dt` seconds. Time moves in fixed steps of 1/60 s, so the state at a time is the same however a client's frames fall; a simulation without time, such as a circuit at rest, has no `step`.
- **`solve`** turns the state into **readings**, named values the learner and the checkers read (quantities, numbers, booleans), and a **scene** (§5).

The models are the subject's physics and chemistry: a circuit is solved by nodal analysis over its components, a titration by the equilibria of its acid and base, a projectile by its equations of motion. Each model is tested with explicit times and seeds, as the engine is, against values worked by hand.

## 4. Parts

Simulations are built from **parts**, not written one by one. A part is defined once in a subject's library and used by every simulation, figure and problem of every course that needs it, whatever the course: a spring scale serves forces in middle school and Hooke's law in high school, a burette every titration from the Gaokao to analytical chemistry, a slider every graph of mathematics. Circuits are only the clearest example. A part has:

- **Parameters**, such as a resistor's resistance, a cell's emf and internal resistance, a bulb's rating or a lens's focal length, each a quantity with its range.
- **Terminals or attachments**, the points where it joins other parts: the two ends of a resistor, the three of a rheostat, the axis of a lens on an optical bench.
- **Behaviour** for the model: a resistor adds a conductance between its terminals, a cell a source, a switch a conductance that is zero when open, a bulb a resistance whose power gives its glow, a diode a forward voltage, an ammeter and a voltmeter an ideal or a stated resistance.
- **Drawings**: the schematic symbol used in figures and the picture used in scenes, with its states, a closed switch, a lit bulb, a needle at its reading.
- **Controls**: what a learner may change on it, a switch to toggle, a rheostat's slider to drag, a cell to turn round.

Parts come in **kits**, and a simulation is an **assembly**: the parts of one kit, their parameters, how they are joined and where each is placed. Each kit has one model that solves any assembly of its parts, so a topic writes an assembly, often generated from its seed, and never a model of its own; and the same assembly draws the figure of a problem and the scene of a simulation, so the two never disagree. Among the kits:

- **Circuits:** cells, resistors, rheostats, switches, bulbs, diodes and meters, joined at nodes; the assembly is a netlist, solved by nodal analysis.
- **Optics:** sources, lenses, mirrors, prisms and screens on a bench, joined by rays.
- **Mechanics:** masses, springs, strings, pulleys, ramps and levers, joined at contacts and pivots.
- **Laboratory glassware:** burettes, flasks, beakers, indicators and electrodes, joined by what flows between them.
- **Measuring instruments:** rulers, scales, thermometers, measuring cylinders, stopwatches and meters, which attach to any assembly whose readings they show.
- **Graphs:** axes, curves, points and sliders, joined by the expressions that relate them.

Because parts are shared, a learner meets the same part in every course that uses it, from middle school to university, and a part fixed once is fixed everywhere; a new course mostly writes assemblies of parts that exist. Parts belong to the subject that teaches them and other subjects import them: chemistry takes cells, wires, meters and thermometers from physics for electrolysis and calorimetry, and mathematics keeps its axes and sliders; the dependency of `libs/subject-chemistry` on `libs/subject-physics` is recorded in [Architecture §3.1](architecture.md#31-dependency-direction) when it is built.

Later, a learner may **build** an assembly: place parts from a tray and join them, as on a breadboard or an optical bench. The response is then an assembly, and the checker asks what the topic teaches of it: that two bulbs are in parallel, that the ammeter is in series, that the screen catches a sharp image, that the readings reach a target.

## 5. The Scene

A scene is data, not markup: a list of shapes in a view box (lines, paths, circles, rectangles, text and the parts of §4, such as a cell, a bulb, a resistor, a burette or an axis), each with the classes of a figure, `accent`, `action` and `result`, and optional states such as a bulb's glow or a liquid's level and colour. The client turns it into SVG, drawn in `currentColor` so that it follows light and dark themes, and redraws it when the readings change. Parts that a learner may move name the parameter they change, so a switch in the picture and the switch among the controls are the same setting.

A scene also gives a **chart** when a reading changes in time, a reading against time or against a parameter, drawn as the mathematics figures draw their graphs, and the **alt** that states what the scene shows and what has changed since the last setting.

## 6. Uses in Content

A simulation appears in three places.

- **In an explanation.** A knowledge point may show a simulation after its explanation, or place it inside, as `{{sim N}}`, as it places figures. The learner explores it; nothing is checked. The explanation still teaches the step in words and drawings, so a learner who does not touch it misses nothing it requires.
- **As a problem's input.** `input.kind: "sim"` shows the simulation with the parameters the problem opens, the others fixed by its seed, and asks the learner to reach a state: make both bulbs equally bright, set the slider so that the current is 0.2 A, add base until the indicator turns. The response is the chosen settings, and for a simulation in time the moment the learner stopped it; the subject's checker runs the model to that point and checks the readings against `expected`. `canonical` is a setting that reaches the state, and `wrong` lists settings that typical mistakes choose, so the compiler and `sampleGenerators` check the checker as for any problem.
- **As the scene of a problem.** A problem may show a simulation and ask a question answered with an ordinary input: a quantity read from its ammeter, a prediction chosen before it runs. Two patterns keep the bar:
  - **Read.** The instrument the question is about is shown, the answer is not: the learner reads the meter, and the checker compares the reading with the right number of digits.
  - **Predict, then run.** The question is asked with the simulation stopped and its result hidden; once the learner has answered, the simulation runs and shows whether the prediction held. The answer counts before it runs.

A problem never shows a reading that is its own answer.

## 7. Checking and Serving

- The problem reference stays `{ topic, kp, seed }`: the server regenerates the problem, builds the simulation from the seed, and sends the client the model's id, its fixed parameters and the parameters it opens, never `expected`.
- The client runs the same model from the subject's library to draw each change; the server runs it again on the response to check it. Both use the same pure code, so what the learner saw is what is checked.
- A response is the settings as JSON, at most 2,000 characters, with each value inside its parameter's range; the checker rejects anything else.
- A response of a simulation in time carries the stop time, a whole number of steps of 1/60 s, at most the length the problem allows.

## 8. Clients

- **Web.** A component of `apps/web` draws the scene as SVG, puts the controls beside it, and runs `step` on animation frames while the simulation runs.
- **Native apps.** The apps show a simulation in Native Shell's `WebView` from the web Worker under `/embed`, as they show the math field ([Architecture](architecture.md)), so the scene and the controls are written once. The app passes the response back to the session as it does a math answer.
- **Phones.** Controls stay usable by finger: sliders with steps large enough to hit, dragged parts with a target of at least 44 points, and every dragged setting also reachable by its control.
- **Motion.** A learner who asks the system for reduced motion sees each state without animation.

## 9. What Each Subject Simulates

| Subject | Simulations |
| :--- | :--- |
| Physics | Circuits: switches, cells in series and parallel, resistors, rheostats, bulbs, ammeters and voltmeters, solved by nodal analysis; motion: a cart on a ramp, a projectile, a pendulum, a mass on a spring, with their graphs; forces: levers, pulleys, buoyancy; waves: a string, interference of two sources; optics: rays through a lens or off a mirror, an image moving with the object; gases: pressure, volume and temperature of a piston |
| Chemistry | Titration with its curve and indicator; gas laws; equilibrium shifting when a concentration, the pressure or the temperature changes, with its concentrations in time; reaction rates against concentration and temperature; a cell and electrolysis with the flow of electrons and ions; particle diagrams of dissolving and of reactions with their amounts conserved |
| Mathematics | A graph whose coefficients are dragged (lines, parabolas, $a\sin(bx+c)$); transformations of a shape; the unit circle; a chance experiment repeated many times from a seed, its frequencies approaching the probability; a secant becoming a tangent |

Which knowledge points use a simulation is decided with each course; a course does not wait for them, and none of its problems require one until the first milestone is built.

## 10. Core Changes

- **`SimDef`**, its parameter types and the shape of a part in `libs/content`, with no subject in them, and a registry of simulations and parts per subject, as checkers have.
- **`input.kind: "sim"`**, its response, and a `sim` field on a problem and a knowledge point.
- **The compiler** checks that every simulation a topic names is registered, that each problem's fixed parameters lie in their ranges, that the canonical response is accepted and each wrong one rejected, and that `{{sim N}}` is placed once in every locale.
- **Sampling** runs each simulation of a sampled problem to the end of its allowed time and fails on a reading that is not finite.
- **A scene renderer** in `apps/web`, reached by the native apps through `/embed`.
- **The parts** are defined and drawn by the subject's library (§4), so a resistor looks and behaves the same in a figure, a simulation and every course.

The engine needs no change: a problem with a simulation is a problem, priced by the minutes of its lesson like any other.

## 11. Three Dimensions

A three-dimensional scene, drawn with WebGL, makes apparatus look real and can show what two dimensions cannot, such as the field around a coil or the shape of a molecule. Its cost is mostly the drawing of each part, not the model, so it comes after two-dimensional simulations prove themselves in lessons, for the few cases that need depth: molecular shapes in chemistry, fields in physics, solids in mathematics. The model and the response stay as they are; only the scene changes.

## 12. Order of Work

1. **The core:** `SimDef`, the `sim` input, the compiler's checks, the renderer on the web and through `/embed`, with one model in the tests of `libs/content`.
2. **The first kit, circuits:** its parts, netlists and the one model that solves them, used by the middle school topics on circuits, Ohm's law and series and parallel connections, then by the electricity of the high school courses.
3. **Chemistry:** titration and equilibrium.
4. **Mathematics:** dragged graphs and chance experiments in the courses that teach them.
5. **More physics:** motion, optics and waves, one model at a time, each with the knowledge points that use it.

Each step ends when its simulations pass the compiler, are used by real knowledge points, and run on the web and on a phone.

## 13. Risks and Questions

- **Toys.** A simulation that is fun but teaches no step costs time without learning; each is tied to knowledge points, and the pilot compares their pass rates with and without it.
- **Give-aways.** A scene that shows the answer turns a problem into reading a screen; the review of a course checks every problem with a simulation against §6.
- **Phones.** Dragging small parts by finger needs testing on real devices.
- **Performance.** A model stepped sixty times a second in a `WebView` must stay light; nodal analysis of a school circuit is a few small matrices, but models are measured on the slowest phone supported.
- **Time in sessions.** Exploring a simulation takes longer than reading; the lesson's price counts the minutes a learner needs to reach its state, measured in the pilot.
