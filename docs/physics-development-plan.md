# Physics Development Plan

> English | [简体中文](physics-development-plan.zh-CN.md)

This document turns the design in [Physics Curriculum](physics-curriculum.md) into milestones: what to build, in which files, how each is checked, and which results let the next stage begin. The design says what physics is; this says in what order it is built. It follows [Chinese Development Plan](chinese-development-plan.md) in form, and reuses what mathematics, English and Chinese built.

---

## 1. How the Work Is Organized

| Stage | Delivers | Needs from outside | Ends at |
| :--- | :--- | :--- | :--- |
| 0 Core | The `quantity` checker, courses that require courses of other subjects, references, a calculator, a unit keyboard and an arrows input ([design §11](physics-curriculum.md#11-content-model-and-core-changes)) | — | Gate PG0 |
| 1 First slice: mechanics | The mechanics that Physics, Senior Required Physics and AP Physics 1 share, about 150 topics, and the three courses wired to it | Reviewers, pilot learners | Gate PG1 |
| 2 Middle school | Middle School Physics I and II, the instrument drawings and the experiment topics | — | Each course meets its criteria |
| 3 The rest of high school and AP | Electricity and magnetism, waves and optics, thermal and modern physics, the AP exam questions and the judged topics | Teachers scoring explanations | Each course meets its criteria |
| 4 Gaokao and calculus-based courses | Gaokao Physics, AP Physics C, University Physics I and II | — | Each course meets its criteria |
| 5 Modern Physics and the upper division | Modern Physics, Classical Mechanics, Electromagnetism, Quantum Mechanics, Thermal and Statistical Physics | — | Each course meets its criteria |

```text
P0 core ─► PG0 ─► P1 mechanics ─► PG1 ─┬─► P2 middle school
                                       ├─► P3 rest of high school and AP ─► P4 Gaokao, calculus-based ─► P5 upper division
                                       └─► (P2 and P3 in either order)
```

**Rules for every milestone.**

- Each stage leaves mathematics, English and Chinese untouched: their tests, their content and their learners' state behave as before.
- The core stays subject-agnostic. What only physics needs lives in `libs/subject-physics` and `content/physics`; what chemistry will share, such as `quantity`, lives in `libs/subject-math`.
- Content is written for the subject. Textbooks are read for order and coverage only, and nothing of OpenStax, released AP questions or Gaokao papers is taken ([design §12](physics-curriculum.md#12-sources-of-content-and-rights)).
- Every topic meets the teaching standard of mathematics: an introduction, a callout in each explanation, solutions in steps that check their answer. `content/physics/src/content.test.ts` holds it.
- **Learners see physics only when the first slice can teach.** Until Gate PG1 the subject is compiled and tested but not registered in the API server or in the site's list of subjects (`apps/web/src/lib/catalog-figures.ts`), so no learner meets a near-empty subject.
- **Work that needs people does not hold up work that does not.** Reviews and pilots follow when people are available; nothing reaches learners before the review its stage requires.
- Work is sized rather than dated: **S** is a few commits in one package, **M** spans several packages, and **L** is a large body of content or a new input.
- Each milestone updates the documents it changes, in both languages. A finished stage updates [Roadmap](roadmap.md).

## 2. Stage 0: Core

| Id | Work | Size | Done when |
| :--- | :--- | :--- | :--- |
| P0.1 | The `quantity` checker in `libs/subject-math`: SI units with prefixes and the units physics uses beside them, values compared within a tolerance, units of the same dimension converted, significant figures when a problem asks, feedback for a missing or wrong unit, a power of ten and a sign (done) | M | Its tests pass, and `content/physics` uses it |
| P0.2 | `CourseDef.requires` and `references`, `SubjectDef.references`, and `requirementIssues`, which the API server runs over every subject it compiles (done) | S | The compiler rejects a requirement of the course's own subject; the server refuses to start on an unknown course of another subject |
| P0.3 | `libs/subject-physics` with the checkers of physics and the kit for quantity and choice problems; `content/physics` with `compilePhysics()`, its prices, its published ids and its tests; the audit's `ids` and `prices` cover it (done) | M | `pnpm nx run-many -t typecheck test lint -p subject-physics content-physics audit` passes |
| P0.4 | The course page and the course picker list a course's requirements, linked to their subject | S | A course with requirements shows them on the web and in the apps |
| P0.5 | References open beside a problem, on the web and in the apps | M | A session of a course that offers a reference opens it without leaving the problem |
| P0.6 | `SubjectDef.calculator`, a scientific calculator beside a problem | M | The calculator opens from a physics session and stays closed in mathematics where its rules forbid it |
| P0.7 | The unit keyboard of the math field: units with prefixes typed as `m/s^2` or chosen from a pad | M | A unit typed on the web and on a phone is read by `quantity` |
| P0.8 | The `arrows` input and the `forces` checker | M | A free-body diagram is drawn on the web and on a phone, and judged as a set of named forces |

**Gate PG0.** P0.1 to P0.3 and P0.7 are done; P0.8 is done before the first topic of forces, P0.4 to P0.6 before registration.

## 3. Stage 1: First Slice, Mechanics

### P1. Goal

The mechanics that Physics, Senior Required Physics and AP Physics 1 share, about 150 topics, so that three courses open at once and `quantity`, `vector`, `forces`, multistep problems and the figure kits are tested on the largest part of the subject.

### P1.1 Units and Motion in One Dimension (M, begun)

| Work | Files |
| :--- | :--- |
| SI units and prefixes, converting speed units (done) | `content/physics/src/topics/units.ts` |
| Significant figures, measurement and uncertainty, errors in measurement (done), with a ruler drawn by `ruler` in `libs/subject-physics` and percentages read by `quantity` | `measurement.ts`, `uncertainty.ts`, `libs/subject-physics/src/instruments.ts` |
| Distance and displacement, average speed, average velocity, acceleration (done) | `motion-1d.ts` |
| Equations of uniform acceleration, free fall, stopping distance (done) | `uniform-acceleration.ts` |
| Position–time and velocity–time graphs with the kit of graphs, `graph` in `libs/subject-physics`, whose two axes have scales of their own (done) | `motion-graphs.ts`, `libs/subject-physics/src/graph.ts` |
| Bodies thrown upwards (done) | `uniform-acceleration.ts` |
| Scalars and vectors, vector components (done), the first topics of the unit on vectors and motion in two dimensions | `vectors.ts` |
| Relative velocity, horizontal launch and launch at an angle (done), with trajectories drawn by `graph`, whose axes end in arrowheads | `motion-2d.ts` |
| Particles and frames of reference, patterns of uniform acceleration (the distance in the nth second, the odd-number ratios, Δx = aT²), catching up and meeting, acceleration–time graphs (done) | `kinematics-2.ts` |

### P1.2 Vectors and Motion in Two Dimensions (M)

Vector addition and components, relative velocity, projectiles; the `vector` checker.

### P1.3 Forces and Newton's Laws (L, begun)

Kinds of force, free-body diagrams with the `arrows` input, Newton's three laws, friction, slopes, connected bodies, pulleys and springs, with the figure kits of bodies on slopes, pulleys and springs.

| Work | Files |
| :--- | :--- |
| Weight and mass, Hooke's law, resultant force, Newton's three laws, apparent weight, friction, equilibrium of forces, slopes with and without friction, connected bodies (done), with force diagrams, slopes, pulleys and springs drawn by the kit | `forces.ts`, `forces-2.ts`, `libs/subject-physics/src/mechanics.ts` |
| Composition and resolution of forces: the range of a resultant, two forces at any angle, two ropes holding a load (done) | `forces-3.ts` |
| Free-body diagrams drawn with the `arrows` input | waits for P0.8 |

### P1.4 Circular Motion and Gravitation (M, begun)

Uniform circular motion, centripetal force, universal gravitation, orbits. Period, frequency and angular velocity, centripetal acceleration and force, vertical circles, the law of gravitation and satellite orbits are done (`circular.ts`); so are banked curves, the conical pendulum, gravity at a height, weighing planets, comparing orbits, cosmic velocities and geostationary satellites, and Kepler's laws (`circular-2.ts`).

### P1.5 Work, Energy and Power; Momentum (L, begun)

Work, kinetic and potential energy, conservation of mechanical energy, power, efficiency; impulse, momentum and its conservation, collisions: the first of them are done (`energy.ts`, `momentum.ts`), with the impulse read as the area under a force–time graph.

The fluids of AP Physics 1 are done as well: density, pressure, pressure in a liquid, hydraulic systems, buoyancy, floating and sinking, the continuity equation and Bernoulli's equation (`fluids.ts`), with hydraulic presses, bodies weighed in a liquid, pipes and floating bodies drawn by `libs/subject-physics/src/fluid-figures.ts`.

So are rotation and oscillations: torque, rotational equilibrium, centre of mass, moment of inertia, rotational kinematics, Newton's second law for rotation, rotational kinetic energy and angular momentum (`rotation.ts`), with beams and levers drawn by `libs/subject-physics/src/rotation-figures.ts`; simple harmonic motion, a mass on a spring, the simple pendulum, energy in simple harmonic motion, its displacement–time graphs, and damping and resonance (`oscillations.ts`).

The waves unit of `physics` follows: wave properties, the wave equation, wave graphs, wave speed on a string, superposition and interference, standing waves on strings and in pipes, reflection, refraction and diffraction, the Doppler effect and intensity (`waves.ts`). Where an axis of a graph runs through the middle, its numbers go along the bottom of the grid, clear of the curves that cross it.

### P1.6 Courses (S, done for mechanics)

`physics`, `physics-hs-required` and `ap-physics-1` in `content/physics/src/courses.ts`, each with its units in the order of its standard and its requirements of mathematics ([design §7.2](physics-curriculum.md#72-summary)); the other units of each course are added by later stages.

The three courses are written with the mechanics done so far: `physics-hs-required` in the order of the required modules, `ap-physics-1` in the order of its course and exam description, from kinematics to fluids.

### P1.7 Simulation, Review and Pilot (M, waiting for people)

| Work | Done when |
| :--- | :--- |
| Simulated students run over the three courses (`tools/simulate`) | Every topic is reached, and no task repeats a knowledge point too often |
| A reviewer who teaches physics in a Chinese school and one who teaches AP Physics read the slice | Their findings are fixed or recorded |
| Physics is registered in the API server and in `catalog-figures.ts` (`pnpm nx run audit:figures`) | A test account completes a lesson of each course |
| A pilot | The tolerance of `quantity` is set from how often right methods were rejected ([design §15](physics-curriculum.md#15-risks-and-questions)) |

**Gate PG1.** The three courses teach their mechanics, the slice is registered, and the pilot's rejection of right methods is under 2%.

## 4. Later Stages

Stages 2 to 5 follow [design §14](physics-curriculum.md#14-order-of-work). Each course is done when every topic of its outline is written to the teaching standard, its generators pass their samples, the audit finds no gap against its outline, and its figures are drawn.

Stage 2 is begun with `physics-middle-1`, the grade 8 course: sound (how sound is produced and travels, echoes, pitch, loudness, timbre, ultrasound and infrasound, noise, uses of sound; `sound.ts`) and light (straight-line propagation, the speed of light, reflection, plane mirrors, refraction, lenses and their images, cameras and the eye, dispersion and colour, invisible light; `light.ts`), with mirrors, lenses and waveforms drawn by `libs/subject-physics/src/optics-figures.ts`. Changes of state (thermometers, melting and boiling curves, condensation, sublimation; `heat-middle.ts`) and mass and density (the balance, the measuring cylinder, measuring and using density; `mass-and-density.ts`) follow, with thermometers, balances and measuring cylinders drawn by `libs/subject-physics/src/lab-figures.ts`. The mechanics of grade 8 complete the course: measuring length and time, motion and speed with their graphs, force, the spring balance, gravity, friction, Newton's first law and balanced forces, pressure of solids, liquids and the air, flow and pressure, and buoyancy and floating (`mechanics-middle.ts`), with stopwatches and spring balances added to the laboratory figures. Work, power, mechanical energy, levers, pulleys and efficiency close grade 8 (`machines-middle.ts`), with levers, pulley blocks, slopes and engine strokes drawn by `libs/subject-physics/src/machine-figures.ts`; `physics-middle-2`, grade 9, begins with internal energy, specific heat, heat engines, heat value, efficiency and the conservation of energy (`heat-energy-middle.ts`). Grade 9 goes on with electricity: charge, circuits, current and voltage with their meters, resistance, Ohm's law in circuits, measuring resistance, electrical energy and power, Joule's law and electricity at home (`electricity-middle.ts`), then magnets, electromagnetism, motors, induction, electromagnetic waves and energy sources (`magnetism-middle.ts`), with meter dials, electricity meters, solenoids and rheostats drawn by `libs/subject-physics/src/electric-figures.ts`.

Electrostatics is written for `physics` and `physics-hs-required`: electric charge, Coulomb's law, forces from several charges, field strength, field lines, potential, the uniform field, equipotential surfaces, capacitors and the motion of charged particles (`electrostatics.ts`), with field lines, plates, deflected particles and charges on a line drawn by `libs/subject-physics/src/field-figures.ts`. DC circuits follow in both courses: current, Ohm's law, resistivity, series and parallel circuits and their combinations, meters made from a galvanometer, power and heating, motors, emf and internal resistance, its measurement and changing circuits (`circuits.ts`), with schematics drawn by `libs/subject-physics/src/circuit-figures.ts`. Magnetic fields follow: field lines, flux density and flux in both courses, and in `physics` the forces on currents and moving charges, circular motion in a field, bounded fields, the velocity selector, the mass spectrometer, the cyclotron and the Hall effect (`magnetism.ts`), with paths integrated from the sign of the charge in `libs/subject-physics/src/magnet-figures.ts`. Electromagnetic induction and alternating current follow in `physics`: Faraday's and Lenz's laws, motional emf and rods on rails, self and mutual induction, eddy currents, generating and describing alternating current, transformers, power transmission, LC oscillation and electromagnetic waves, and sensors (`induction.ts`), with magnets and rings, loops beside wires and transformers drawn by `libs/subject-physics/src/induction-figures.ts`. Light follows waves in `physics`: Snell's law, refractive index and speed, total internal reflection, rays in blocks and prisms, the thin lens equation and spherical mirrors, double-slit interference and measuring the wavelength, thin films, diffraction, polarization and lasers (`optics.ts`), with refraction, blocks, prisms, double slits and fringes added to `libs/subject-physics/src/optics-figures.ts`. Thermal physics follows fluids: molecular kinetic theory, molecular forces, temperature and internal energy, gas pressure, the gas laws, trapped gas under mercury columns and pistons, solids and liquids, and the laws of thermodynamics with processes on p–V graphs (`thermal.ts`), with cylinders and mercury tubes drawn by `libs/subject-physics/src/thermal-figures.ts`. Modern physics closes `physics`: blackbody radiation and quanta, the photoelectric effect with stopping voltages and its graphs, photon momentum, matter waves, models of the atom, the Bohr model, radioactivity, decay, half-life, binding energy, and fission and fusion (`modern.ts`), with radiation curves, energy level diagrams, tracks in fields and the binding energy curve drawn by `libs/subject-physics/src/modern-figures.ts`. With these, two courses are assembled from topics already written: `physics-hs-selective`, the selective required modules in the order of the textbooks, from momentum to atoms and nuclei, and `ap-physics-2`, in the seven units of its course and exam description, from thermodynamics to modern physics. Senior Required Physics gains the postulates of special relativity, time dilation, length contraction and the limits of Newtonian mechanics, and energy conversion, dissipation and sources with calculations (`relativity-and-energy.ts`); the calculus versions of kinematics, drag, variable forces, potential energy, centres of mass, moments of inertia, stress and strain, and impulse (`calculus-mechanics.ts`) wait for University Physics I. The calculus versions of electricity and magnetism follow: fields of continuous charges, Gauss's law, conductors, potential by integration, capacitance and dielectrics, RC circuits, the Biot–Savart and Ampère laws, Faraday's law with calculus, inductance, LC and RLC circuits, Maxwell's equations and the energy and momentum of electromagnetic waves (`calculus-em.ts`), with Gaussian surfaces, sources and exponential curves drawn by `libs/subject-physics/src/em-figures.ts`; with them `ap-physics-c-em` is assembled in the six units of its course and exam description. The rest of University Physics I follows: dot and cross products, rolling, angular momentum as a vector, oscillators from their differential equation, physical and torsion pendulums, damped and driven oscillations, gravitation with calculus, equilibrium of extended bodies and the power of a wave (`university-mechanics.ts`), and thermal expansion, conduction, equipartition, adiabatic processes, entropy and Carnot cycles (`university-thermal.ts`); with them `ap-physics-c-mechanics` is assembled in its seven units, and `university-physics-1` in its twelve. Modern physics at university begins with the Lorentz transformations, velocity addition, the interval and proper time, the relativistic Doppler effect, relativistic momentum and energy and the energy of reactions and decays, then Compton scattering, the uncertainty principle, the wave function, infinite and finite wells with tunnelling, the quantum oscillator, the quantum numbers of hydrogen, and Pauli's principle with X-ray spectra (`university-modern.ts`). Its second half takes hydrogen by the Schrödinger equation, spin and the Zeeman effect, molecules and their rotational spectra, bands in solids, doped semiconductors and the p–n junction, lasers, the size and density of nuclei, the liquid-drop model, the decay law, the energetics of fission and fusion, Q values, particles and their conservation laws, quarks, Hubble's law and the cosmic microwave background (`university-modern-2.ts`); with the high school topics of photons, atoms and nuclei, `modern-physics` is assembled in its seven units. `university-physics-2` gathers what is written of electricity, magnetism, circuits, induction, alternating current, Maxwell's equations and optics into its twelve units. Classical mechanics begins with linear and quadratic drag, rockets, the regimes of damping, energy decay and the Q factor, driven oscillations, the calculus of variations, generalized coordinates, Lagrangians and their equations of motion, cyclic coordinates, the effective potential, the stability of circular orbits, Kepler orbits and Hohmann transfers (`classical-mechanics.ts`). Its second half takes the Hamiltonian and Hamilton's equations, Poisson brackets, phase space and Liouville's theorem, coupled oscillators, normal modes and beats, small oscillations, a chain of masses, the inertia tensor, Euler's equations, the free and the heavy symmetric top, the centrifugal and Coriolis forces and the Foucault pendulum (`classical-mechanics-2.ts`); `classical-mechanics` is assembled from both in nine units, its unit of nonlinear dynamics and chaos still to come. Electromagnetism begins with vector calculus for fields, Gauss's law in differential form, Poisson's and Laplace's equations, the method of images, separation of variables, the multipole expansion, polarization and bound charges, the displacement field and linear dielectrics, the Lorentz force and current density, Ampère's law in differential form, the vector potential, magnetization and bound currents, the H field and linear magnetic materials, Faraday's law in differential form and the energy in fields (`electrodynamics.ts`). It goes on with the displacement current and Maxwell's equations, boundary conditions, the Poynting theorem, momentum and radiation pressure, plane waves and their polarization, reflection and refraction with the Fresnel equations, waves in conductors, dispersion, waveguides, potentials and gauges, retarded potentials, dipole radiation and antennas, and the relativistic transformation of the fields (`electrodynamics-2.ts`); the course `electromagnetism` arranges both files in eleven units. Quantum mechanics begins with the time-dependent Schrödinger equation, normalization and expectation values, operators and commutators, the free particle and wave packets, the delta-function well, scattering at a step, ladder operators, Dirac notation, measurement and the generalized uncertainty principle, the Schrödinger equation in three dimensions, orbital angular momentum, spin one-half and the Pauli matrices, the addition of angular momenta and spin precession (`quantum-mechanics.ts`). Gaokao Physics, `gaokao-physics`, opens with seven exam topics of mechanics, each a calculation in parts in the style of the papers with g taken as 10 m/s²: a force applied then removed, projectiles landing on a slope, conveyor belts, a vertical loop, gravitation and orbits, a block on a long board and collisions with a spring (`gaokao-mechanics.ts`); they are practice-only and encompass the senior topics they draw on. Its unit of electricity and magnetism follows with six more: power in a closed circuit, a particle accelerated then deflected, particles in bounded magnetic fields, the velocity selector with the mass spectrometer, rods on rails, and power transmission (`gaokao-em.ts`). A third unit, of thermal physics, optics and modern physics, has six: gas in a cylinder, air trapped by mercury, the first law with a gas, refraction and total internal reflection, the photoelectric effect, and energy levels with nuclear energy (`gaokao-thermal-modern.ts`). A unit of experiments asks the data of eight required experiments as the papers do: the ticker tape, acceleration with force and mass, a spring's force and extension, conservation of mechanical energy, a wire's resistivity, a cell's emf and internal resistance, $g$ by a pendulum, and the wavelength of light by the double slit (`gaokao-experiments.ts`). A second set of mechanics and waves asks connected bodies, a block up a rough slope and back, chasing and meeting, starting a vehicle, a bullet into a block and wave graphs (`gaokao-mechanics-2.ts`). A second set of electricity and magnetism asks work and potential in a field, a charged ball on a string, a coil entering a field, a rod falling on vertical rails, a rotating coil and an ideal transformer (`gaokao-em-2.ts`). A second set of experiments asks projectile motion on a grid, momentum conservation with balls launched from a track, converting a galvanometer, the ohmmeter, the size of a molecule by an oil film and the refractive index of glass by pins (`gaokao-experiments-2.ts`). A second set on heat, optics, oscillations and atoms asks inflating and pumping out, light in a semicircular block, the spring oscillator, interference of two sources, decay in a magnetic field and hydrogen's lines on a metal (`gaokao-thermal-modern-2.ts`). A third set of electricity and magnetism asks moving a capacitor's plates, a motor in a circuit, the rheostat and the greatest power, the cyclotron, a circular field region and the Hall effect (`gaokao-em-3.ts`). A third set of mechanics asks crossing a river, a load on a rope between two posts, a car on a banked bend, a satellite changing orbit, a ball bouncing off the floor and a block on a movable arc (`gaokao-mechanics-3.ts`). A third set of experiments asks the parallelogram of forces, the factors of centripetal force, Boyle's law with a syringe, a transformer's voltages and turns, a capacitor's discharge and the ammeter inside or outside (`gaokao-experiments-3.ts`).

## 5. Across All Stages

- **Testing.** Each content package's tests compile the subject without warnings, check that every course it requires exists (`requirementIssues` with mathematics), sample every generator, keep the prices current and hold the teaching standard. Generated problems are read at a few seeds before each commit.
- **Prices and ids.** After a change to texts or problems, `pnpm nx run audit:prices`; after new topics, `pnpm nx run audit:ids`.
- **What stops the plan.** A checker that rejects right answers too often, drawing on a phone that does not work, or a reviewer who finds that the slice does not teach.
