// C1 words of atoms and energy: particles, light and forces, and the words of heat, sound and
// electricity (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const particles = vocabularyTopic({
  id: "c1-words-atoms-and-energy-1",
  title: t("Atoms and energy, 1", "原子与能量（一）"),
  summary: t(
    "Particles, light and forces: atomic, an electron, a proton, a photon and quantum; magnetism, relativity, radiate, oscillate and deflect.",
    "粒子、光和力：原子的、电子、质子、光子和量子的；磁性、相对论、辐射、振荡和偏转。",
  ),
  intro: t(
    "Everything is made of atoms, and **atomic** means about atoms. A **proton** sits at the center of an atom, and **electrons** move around it. Light travels in tiny packets called **photons**, and **quantum** physics studies the world at this smallest scale. Einstein's theory of **relativity** describes space, time and motion. The sun **radiates** heat and light. **Magnetism** makes a magnet pull iron, and a magnet can **deflect** a compass needle. A guitar string **oscillates**, moving quickly back and forth.",
    "万物由原子构成，**atomic**（原子的）指与原子有关的。**proton**（质子）位于原子中心，**electron**（电子）在周围运动。光以叫做 **photon**（光子）的微小能量包传播，**quantum**（量子）物理研究这种最小尺度的世界。爱因斯坦的 **relativity**（相对论）描述空间、时间和运动。太阳 **radiate**（辐射）光和热。**magnetism**（磁性）使磁铁吸引铁，磁铁能使指南针 **deflect**（偏转）。吉他弦会 **oscillate**（振荡），快速来回运动。",
  ),
  prerequisites: ["b2-words-rays-acids-and-mixtures"],
  words: [
    word(
      "atomic",
      "about atoms",
      "原子的",
      "Hydrogen has the smallest {atomic} mass of any element.|thermal optical | An {atomic} clock is accurate to a billionth of a second.|acoustic optical | Scientists study the {atomic} structure of metals.|thermal acoustic",
      "atom molecular",
    ),
    word(
      "electron electrons",
      "a tiny particle with a negative charge that moves around the center of an atom",
      "电子",
      "An {electron} has a negative charge.|photon pendulum | Electricity is a flow of {electrons} through a wire.|protons photons | {Electrons} move around the center of an atom.|Protons Photons",
      "proton electric",
    ),
    word(
      "proton protons",
      "a particle with a positive charge in the center of an atom",
      "质子",
      "A {proton} has a positive charge.|photon pendulum | The number of {protons} tells you which element an atom is.|photons electrons | A hydrogen atom has one {proton} at its center.|photon pendulum",
      "electron photon",
    ),
    word(
      "photon photons",
      "a tiny packet of light energy",
      "光子",
      "Light is made of tiny packets of energy called {photons}.|protons pendulums | Solar panels turn {photons} into electricity.|protons pendulums | A single {photon} can be picked up by the camera.|proton pendulum",
      "proton photograph",
    ),
    word(
      "quantum",
      "about the very small amounts of energy that particles have; a very large sudden change",
      "量子的；巨大突破",
      "{Quantum} physics studies the behavior of the smallest particles.|Thermal Acoustic | A {quantum} computer may one day solve problems far faster.|thermal acoustic | The invention was a {quantum} leap in medicine.|thermal acoustic",
      "quantity atomic",
    ),
    word(
      "magnetism",
      "the force that makes a magnet pull iron; a strong power to attract people",
      "磁性；吸引力",
      "{Magnetism} makes a compass needle point north.|Relativity Refraction | The earth's {magnetism} protects us from harmful rays from the sun.|relativity refraction | Her personal {magnetism} drew a crowd wherever she spoke.|relativity refraction",
      "magnet charm",
    ),
    word(
      "relativity",
      "Einstein's theory of how space, time and motion are linked; being judged only in comparison",
      "相对论；相对性",
      "Einstein's theory of {relativity} changed how we think about time.|magnetism refraction | According to {relativity}, nothing travels faster than light.|magnetism refraction | The {relativity} of wealth means feeling rich depends on your neighbors.|magnetism refraction",
      "relative reality",
    ),
    word(
      "radiate radiates radiated radiating",
      "to send out heat, light or energy in all directions; to show a feeling strongly",
      "辐射；散发；流露",
      "The sun {radiates} heat and light into space.|deflects oscillates | A warm stove {radiates} heat through the room.|deflects oscillates | She {radiated} happiness on her birthday.|deflected oscillated",
      "radiation radiant",
    ),
    word(
      "oscillate oscillates oscillated oscillating oscillation oscillations",
      "to move regularly back and forth; to keep changing between two states",
      "振荡；摆动；摇摆不定",
      "A plucked guitar string {oscillates} quickly.|radiates deflects | The fan {oscillates} from side to side to cool the whole room.|radiates deflects | His mood {oscillated} between hope and worry.|radiated deflected",
      "vibrate rotate",
    ),
    word(
      "deflect deflects deflected deflecting deflection",
      "to make something change direction; to turn attention or blame away",
      "使偏转；转移",
      "A magnet can {deflect} a compass needle.|radiate oscillate | The goalkeeper {deflected} the ball over the bar.|radiated oscillated | She {deflected} the question by changing the subject.|radiated oscillated",
      "reflect divert",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *proton* (positive) sits at the center, *electrons* (negative) move around it, and *photons* carry light; *atomic* and *quantum* describe the smallest scale.",
        "*proton*（正电）位于中心，*electrons*（负电）在外运动，*photons* 携带光；*atomic* 和 *quantum* 描述最小尺度。",
      ),
      meaning: t(
        "*Magnetism* pulls iron, *relativity* links space and time, the sun *radiates*, a string *oscillates*, and a magnet *deflects* a needle.",
        "*magnetism* 吸引铁，*relativity* 联系空间和时间，太阳 *radiates*，琴弦 *oscillates*，磁铁使指针 *deflects*。",
      ),
      spell: t(
        "*Oscillate* has sc and double l; *quantum* begins with qu; the particles end *-on*.",
        "*oscillate* 含 sc 和双 l；*quantum* 以 qu 开头；粒子名称以 *-on* 结尾。",
      ),
    },
    notes: `
      atomic|the smallest mass;a very accurate clock;the structure of metals|atomic is about atoms; molecular is about molecules|atomic 是原子的；molecular 是分子的|thermal=thermal is about heat, and *thermal mass of an element* isn't the measure here=thermal 是热的;optical=*an optical clock* isn't the clock named here, and *optical mass* isn't English=optical 是光学的;acoustic=acoustic is about sound, and sound has no clock or metal structure here=acoustic 是声学的|atomic mass · an atomic clock|*atom* gives *atomic*|*atom* 派生 *atomic*
      electron|a negative charge;a flow through a wire;around the center|an electron is negative and moves around; a proton is positive and sits at the center|electron 是电子；proton 是质子|photon/photons/Photons=photons are light, not charged particles in wires or atoms=photon 是光子;pendulum=a pendulum is a swinging weight with no charge=pendulum 是摆;protons/Protons=protons are positive and stay in the center, not flow through wires=proton 是质子|a flow of electrons · electron microscope|*electron* is ih · LEK · tron|*electron* 读 ih · LEK · tron
      proton|a positive charge;which element;one in hydrogen|a proton is positive; an electron is negative|proton 是质子；electron 是电子|photon/photons=photons are light, not the positive particles that tell the element=photon 是光子;pendulum=a pendulum is a swinging weight, not part of an atom=pendulum 是摆;electrons=the number of electrons can change, but protons tell the element=electron 是电子|positive protons · the number of protons|*proto-* means first|*proto-* 意为第一
      photon|packets of light;solar panels;picked up by a camera|a photon is a packet of light; a proton is a positive particle|photon 是光子；proton 是质子|protons/proton=light isn't made of protons=proton 是质子;pendulums/pendulum=solar panels and cameras don't use swinging weights=pendulum 是摆|a single photon · photons of light|*photo-* means light|*photo-* 意为光
      quantum|the smallest particles;a faster computer;a leap in medicine|quantum is about the smallest packets of energy; quantity is an amount|quantum 是量子的；quantity 是数量|Thermal/thermal=heat physics isn't the physics of the smallest particles, and *a thermal leap* isn't English=thermal 是热的;Acoustic/acoustic=sound physics isn't about the smallest particles, and *an acoustic leap* isn't English=acoustic 是声学的|quantum physics · a quantum leap|*quantum* is KWON · tum|*quantum* 读 KWON · tum
      magnetism|a compass needle;the earth's protection;drawing a crowd|magnetism is a force or power to attract; a magnet is the object|magnetism 是磁性；magnet 是磁铁|Relativity/relativity=a theory of space and time doesn't point a compass or draw a crowd=relativity 是相对论;Refraction/refraction=bending light doesn't point a compass, and *personal refraction* isn't English=refraction 是折射|the earth's magnetism · personal magnetism|*magnet* + *-ism*|*magnet* 加 *-ism*
      relativity|Einstein and time;nothing faster than light;feeling rich|relativity is Einstein's theory; relative means compared with something|relativity 是相对论；relative 是相对的|magnetism=Einstein's famous theory of time isn't magnetism=magnetism 是磁性;refraction=*the refraction of wealth* isn't English, and bending light isn't a theory of time=refraction 是折射|the theory of relativity · relativity of|*relative* gives *relativity*|*relative* 派生 *relativity*
      radiate|the sun into space;a warm stove;happiness on a birthday|radiate is to send out; radiation is what is sent out|radiate 是辐射；radiation 是辐射物|deflects/deflected=to deflect is to turn something aside, not to send heat out or show happiness=deflect 是偏转;oscillates/oscillated=to oscillate is to swing back and forth=oscillate 是振荡|radiate heat · radiate confidence|*radiate* gives *radiation*|*radiate* 派生 *radiation*
      oscillate|a guitar string;a fan side to side;a mood between hope and worry|oscillate is to move back and forth; rotate is to turn round|oscillate 是振荡；rotate 是旋转|radiates/radiated=to radiate is to send out heat or light=radiate 是辐射;deflects/deflected=to deflect is to turn something aside once=deflect 是偏转|oscillate between · an oscillating fan|*oscillate* is OS · uh · layt|*oscillate* 读 OS · uh · layt
      deflect|a compass needle;a ball over the bar;a question|deflect is to turn aside; reflect is to throw back light or sound|deflect 是使偏转；reflect 是反射|radiate/radiated=to radiate is to send out energy, not turn a needle, a ball or a question=radiate 是辐射;oscillate/oscillated=to oscillate is to swing back and forth again and again=oscillate 是振荡|deflect a ball · deflect criticism|*de-* + *flect*: to bend away|*de-* 加 *flect*，意为弯开
    `,
  },
});

const heatLight = vocabularyTopic({
  id: "c1-words-atoms-and-energy-2",
  title: t("Atoms and energy, 2", "原子与能量（二）"),
  summary: t(
    "Heat, light, sound and electricity: thermal, optical, acoustic, gravitational and conductive; voltage, an insulator, refraction, a vacuum and a pendulum.",
    "热、光、声和电：热的、光学的、声学的、引力的和导电的；电压、绝缘体、折射、真空和摆。",
  ),
  intro: t(
    "**Thermal** means about heat, **optical** about light and sight, and **acoustic** about sound. A **gravitational** pull draws objects toward the earth. Metals are **conductive**: electricity passes through them easily, while an **insulator**, such as rubber, stops it. **Voltage** measures the push of an electric current. **Refraction** bends light as it passes from air into water. Sound can't travel through a **vacuum**, a space with no air. A **pendulum** swings back and forth at a steady rate.",
    "**thermal**（热的）指与热有关，**optical**（光学的）指与光和视觉有关，**acoustic**（声学的）指与声音有关。**gravitational**（引力的）拉力把物体拉向地球。金属是 **conductive**（导电的）：电流容易通过；而 **insulator**（绝缘体），如橡胶，阻止电流。**voltage**（电压）衡量电流的推动力。**refraction**（折射）使光从空气进入水中时弯折。声音不能在 **vacuum**（真空）中传播，那里没有空气。**pendulum**（摆）以稳定的节奏来回摆动。",
  ),
  prerequisites: ["c1-words-atoms-and-energy-1"],
  words: [
    word(
      "thermal",
      "about heat; made to keep you warm",
      "热的；保暖的",
      "{Thermal} energy is the energy of heat.|Optical Acoustic | Wear {thermal} socks on the mountain.|optical acoustic | A {thermal} camera shows warm bodies in the dark.|acoustic conductive",
      "thermometer warm",
    ),
    word(
      "optical",
      "about light or sight",
      "光学的；视觉的",
      "Glasses and microscopes are {optical} instruments.|thermal gravitational | The picture seems to move, but it's an {optical} illusion.|acoustic insulator | {Optical} cables carry data as flashes of light.|Thermal Acoustic",
      "optician visual",
    ),
    word(
      "acoustic acoustics",
      "about sound; not using electricity to make music louder; the way sound travels in a room",
      "声学的；原声的；音响效果",
      "She played an {acoustic} guitar, not an electric one.|optical insulator | The {acoustics} in the old hall are wonderful.|vacuums pendulums | Bats find their way with {acoustic} signals.|thermal gravitational",
      "audio electric",
    ),
    word(
      "gravitational",
      "about gravity, the force that pulls things toward each other",
      "引力的；重力的",
      "The moon's {gravitational} pull causes the tides.|acoustic optical | Astronauts train to work without the earth's {gravitational} force.|acoustic optical | Large planets have a strong {gravitational} field.|acoustic optical",
      "gravity gradual",
    ),
    word(
      "conductive conductivity",
      "allowing heat or electricity to pass through easily",
      "导电的；导热的",
      "Copper is very {conductive}, so it's used in wires.|acoustic optical | Metal pans are {conductive} and heat up quickly.|acoustic optical | Water with salt in it is more {conductive} than pure water.|acoustic optical",
      "conductor conducive",
    ),
    word(
      "voltage voltages",
      "the force of an electric current, measured in volts",
      "电压",
      "A phone charger turns high {voltage} into low.|refraction vacuum | Never touch wires carrying high {voltage}.|refraction vacuum | The battery's {voltage} dropped as it ran down.|refraction pendulum",
      "current wattage",
    ),
    word(
      "insulator insulators",
      "a material that stops heat, electricity or sound from passing through",
      "绝缘体；隔热材料",
      "Rubber is a good {insulator}, so wires are covered in it.|pendulum voltage | Wool is a natural {insulator} that keeps sheep warm.|pendulum voltage | Air trapped in a jacket acts as an {insulator}.|oscillation acoustic",
      "insulation conductor",
    ),
    word(
      "refraction",
      "the bending of light as it passes from one substance into another",
      "折射",
      "A straw in a glass of water looks bent because of {refraction}.|voltage magnetism | Rainbows form through the {refraction} of sunlight in raindrops.|voltage magnetism | Lenses in glasses work by {refraction}.|voltage magnetism",
      "reflection deflection",
    ),
    word(
      "vacuum vacuums",
      "a space with no air or anything else in it; a machine that cleans floors by sucking",
      "真空；吸尘器",
      "Sound can't travel through a {vacuum}.|pendulum voltage | Space is almost a perfect {vacuum}.|pendulum voltage | I {vacuum} my room every Saturday.|insulate pendulum",
      "void empty",
    ),
    word(
      "pendulum pendulums",
      "a weight hanging from a point that swings back and forth",
      "摆；钟摆",
      "The old clock keeps time with a swinging {pendulum}.|vacuum voltage | A {pendulum} swings at a steady rate.|vacuum voltage | Public opinion swung like a {pendulum} from one side to the other.|vacuum voltage",
      "swing balance",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Thermal* is heat, *optical* is light and sight, *acoustic* is sound, and *gravitational* is the pull of gravity.",
        "*thermal* 是热的，*optical* 是光学的，*acoustic* 是声学的，*gravitational* 是引力的。",
      ),
      meaning: t(
        "*Conductive* materials let electricity through; an *insulator* stops it; *voltage* is its push; *refraction* bends light; a *vacuum* is empty; a *pendulum* swings.",
        "*conductive* 材料让电通过；*insulator* 阻止电流；*voltage* 是电的推动力；*refraction* 使光弯折；*vacuum* 是真空；*pendulum* 会摆动。",
      ),
      spell: t(
        "*Vacuum* has one c and two u's; *refraction* ends *-tion*; *acoustics* takes a plural verb for a room.",
        "*vacuum* 一个 c、两个 u；*refraction* 以 *-tion* 结尾；指房间音响效果时 *acoustics* 用复数动词。",
      ),
    },
    notes: `
      thermal|the energy of heat;socks on a mountain;a camera in the dark|thermal is about heat; a thermometer measures it|thermal 是热的；thermometer 是温度计|Optical/optical=*optical energy* isn't the energy of heat, and socks aren't optical=optical 是光学的;Acoustic/acoustic=sound isn't heat, and socks aren't acoustic=acoustic 是声学的;conductive=a camera that lets electricity through isn't one that sees heat=conductive 是导电的|thermal energy · thermal underwear|*therm-* means heat|*therm-* 意为热
      optical|glasses and microscopes;a picture that seems to move;cables of light|optical is about light and sight; visual is about seeing|optical 是光学的；visual 是视觉的|thermal=glasses aren't heat instruments=thermal 是热的;gravitational=glasses don't measure gravity=gravitational 是引力的;acoustic=*an acoustic illusion* is a trick of sound, not a picture=acoustic 是声学的;insulator=*an insulator illusion* isn't English=insulator 是绝缘体;Thermal=cables that use flashes of light aren't heat cables=thermal 是热的;Acoustic=flashes of light aren't sound=acoustic 是声学的|an optical illusion · optical fibers|*optic* means of the eye|*optic* 意为眼的
      acoustic|a guitar without electricity;an old hall;bats|acoustic is about sound or music without electricity; audio is recorded sound|acoustic 是声学的；audio 是音频|optical=*an optical guitar* isn't the opposite of an electric one=optical 是光学的;insulator=*an insulator guitar* isn't English=insulator 是绝缘体;vacuums=*the vacuums in the hall* isn't how sound travels=vacuum 是真空;pendulums=*the pendulums are wonderful* isn't about sound=pendulum 是摆;thermal=bats find their way by sound, not heat=thermal 是热的;gravitational=bats don't use gravity signals=gravitational 是引力的|an acoustic guitar · good acoustics|*acoustic* is uh · KOO · stik|*acoustic* 读 uh · KOO · stik
      gravitational|the moon and tides;astronauts;large planets|gravitational is about gravity; gravity is the force|gravitational 是引力的；gravity 是引力|acoustic=the tides aren't pulled by sound=acoustic 是声学的;optical=the tides aren't pulled by light=optical 是光学的|gravitational pull · a gravitational field|*gravity* gives *gravitational*|*gravity* 派生 *gravitational*
      conductive|copper wires;metal pans;salty water|conductive lets heat or electricity pass; a conductor is the material|conductive 是导电的；conductor 是导体|acoustic=copper isn't chosen for wires because of sound=acoustic 是声学的;optical=metal and salt water aren't about light=optical 是光学的|highly conductive · conductive metals|*conduct* gives *conductive*|*conduct* 派生 *conductive*
      voltage|a phone charger;wires carrying it;a battery running down|voltage is the push of the current; current is the flow|voltage 是电压；current 是电流|refraction=a charger doesn't turn bending of light high or low=refraction 是折射;vacuum=wires don't carry empty space=vacuum 是真空;pendulum=a battery has no pendulum that drops=pendulum 是摆|high voltage · low voltage|*volt* gives *voltage*|*volt* 派生 *voltage*
      insulator|rubber on wires;wool on sheep;air in a jacket|an insulator stops heat or electricity; a conductor lets it through|insulator 是绝缘体；conductor 是导体|pendulum=rubber isn't a swinging weight=pendulum 是摆;voltage=wool isn't the push of a current=voltage 是电压;oscillation=trapped air isn't a back-and-forth movement=oscillation 是振荡;acoustic=*an acoustic* isn't a material that keeps heat in=acoustic 是声学的|a good insulator · act as an insulator|*insulate* gives *insulator*|*insulate* 派生 *insulator*
      refraction|a bent-looking straw;rainbows;lenses|refraction bends light passing through; reflection throws it back|refraction 是折射；reflection 是反射|voltage=a straw doesn't look bent because of electric push=voltage 是电压;magnetism=magnets don't bend light into rainbows or work glasses=magnetism 是磁性|the refraction of light · by refraction|*re-* + *fract*: to break back|*re-* 加 *fract*，意为折回
      vacuum|sound can't travel;space;cleaning a room|a vacuum is a space with nothing in it; empty means with nothing inside|vacuum 是真空；empty 是空的|pendulum=sound can travel past a pendulum, and space isn't a pendulum=pendulum 是摆;voltage=space isn't a voltage=voltage 是电压;insulate=*I insulate my room every Saturday* isn't cleaning=insulate 是隔热|a vacuum cleaner · in a vacuum|*vacuum* is VAK · yoom|*vacuum* 读 VAK · yoom
      pendulum|an old clock;a steady swing;public opinion|a pendulum swings back and forth; a swing is a seat that does too|pendulum 是摆；swing 是秋千|vacuum=a clock doesn't keep time with empty space=vacuum 是真空;voltage=*a swinging voltage* doesn't keep an old clock's time=voltage 是电压|the swing of a pendulum · a clock pendulum|*pendulum* comes from Latin *hanging*|*pendulum* 源自拉丁语“悬挂”
    `,
  },
});

/** topics are the word topics of atoms and energy. */
export const topics: readonly TopicDef[] = [particles, heatLight].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [particles, heatLight].map((v) => v.batch);
