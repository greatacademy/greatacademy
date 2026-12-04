// C1 words of cells and genes: how living things are built, inherit their traits and change
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const genes = vocabularyTopic({
  id: "c1-words-cells-and-genes-1",
  title: t("Cells and Genes, 1", "细胞与基因（一）"),
  summary: t(
    "Genetics and inheritance, reproduction and fertility, receptors, the helix, microorganisms and inhibition; to mutate and activate.",
    "遗传学和遗传，繁殖和肥力，受体，螺旋，微生物和抑制；突变和激活。",
  ),
  intro: t(
    "**Genetics** is the science of genes and **inheritance**, the passing of traits from parents to children. DNA has the shape of a double **helix**. **Reproduction** is how living things make new ones, and **fertility** is the ability to produce young, crops or plants. A **microorganism** is a living thing too small to see. Cells carry **receptors**, parts that receive signals. Genes may **mutate**, or change; a signal may **activate** a process, and **inhibition** slows or stops it.",
    "**genetics**（遗传学）研究基因和 **inheritance**（遗传），即性状从父母传给子女。DNA 的形状是双 **helix**（螺旋）。**reproduction**（繁殖）是生物产生后代的方式，**fertility**（生育力、肥力）是产生后代、庄稼或植物的能力。**microorganism**（微生物）是小到看不见的生物。细胞上有 **receptor**（受体），即接收信号的部分。基因可能 **mutate**（突变）；信号可以 **activate**（激活）一个过程，**inhibition**（抑制）则使它减慢或停止。",
  ),
  prerequisites: ["b2-words-genetics"],
  words: [
    word(
      "genetics",
      "the study of genes and of how traits pass from parents to children",
      "遗传学",
      "{Genetics} explains why children look like their parents.|Fertility Inhibition | She wants to study {genetics} at university.|helix receptor | Modern {genetics} began with experiments on pea plants.|reproduction inhibition",
      "genes inheritance",
    ),
    word(
      "inheritance inheritances",
      "the passing of traits from parents to children; money or things received from someone who has died",
      "遗传；遗产",
      "Eye color is an example of genetic {inheritance}.|inhibition fertility | Mendel studied the {inheritance} of traits in pea plants.|inhibition receptor | He received a small {inheritance} from his grandmother.|reproduction receptor",
      "heritage inhibition",
    ),
    word(
      "reproduction reproductions",
      "the way living things produce young; a copy of a work of art",
      "繁殖；复制品",
      "Flowers are the parts of a plant used for {reproduction}.|inhibition genetics | Bacteria grow by fast {reproduction}: one cell splits into two.|inhibition inheritance | The museum shop sells a {reproduction} of the famous painting.|helix receptor",
      "production inheritance",
    ),
    word(
      "fertility",
      "the ability to produce young, or of land to grow plants",
      "生育力；（土地）肥力",
      "Good soil {fertility} helps crops grow.|inheritance genetics | Farmers add manure to improve the {fertility} of their fields.|inheritance inhibition | The {fertility} of the river valley made it a center of early farming.|inhibition receptor",
      "fertilizer reproduction",
    ),
    word(
      "receptor receptors",
      "a part of a cell or a nerve that receives a chemical or a signal",
      "受体；感受器",
      "Taste {receptors} on the tongue sense sweet and bitter.|helices microorganisms | The drug fits into a {receptor} on the cell like a key in a lock.|helix genetics | Light {receptors} in the eye send signals to the brain.|inhibitions helices",
      "receiver nerve",
    ),
    word(
      "helix helices helixes",
      "a spiral shape, like a spring or a twisted ladder",
      "螺旋；螺旋形",
      "DNA has the shape of a double {helix}.|receptor inhibition | A spring is shaped like a {helix}.|receptor microorganism | The staircase rises in a {helix}, turning round and round.|receptor fertility",
      "spiral circle",
    ),
    word(
      "microorganism microorganisms",
      "a living thing that is too small to see without a microscope, such as a bacterium",
      "微生物",
      "Bacteria and yeast are {microorganisms}.|receptors helices | Some {microorganisms} in the soil help plants grow.|helices receptors | Yogurt is made by a {microorganism} that turns milk sour.|receptor helix",
      "microbe organism",
    ),
    word(
      "inhibition inhibitions",
      "the slowing or stopping of a process; a shy feeling that stops you from acting freely",
      "抑制；拘束",
      "{Inhibition} of the enzyme slows the reaction.|Reproduction Genetics | Children often lose their {inhibitions} when they play.|receptors helices | The medicine works by {inhibition} of pain signals.|reproduction fertility",
      "inheritance activation",
    ),
    word(
      "mutate mutates mutated mutating",
      "to change in form, especially in genes, or to cause such a change",
      "突变；变异",
      "Viruses {mutate} quickly, changing their genes, so flu vaccines change every year.|activate receptor | Strong sunlight can make skin cells {mutate}, changing their DNA.|activate fertility | The story is about a frog that {mutates} into a giant.|activates inheritances",
      "change evolve",
    ),
    word(
      "activate activates activated activating",
      "to make something start working",
      "激活；启动",
      "Press the button to {activate} the alarm.|mutate inhibition | Sunlight {activates} vitamin D in the skin.|mutates receptors | The card must be {activated} before you can use it.|mutated reproduction",
      "act motivate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Genetics* is the science of genes, and *inheritance* the passing of traits. *Reproduction* makes new living things, and *fertility* is the ability to produce them.",
        "*genetics* 是遗传学，*inheritance* 是遗传。*reproduction* 是繁殖，*fertility* 是生育力或肥力。",
      ),
      meaning: t(
        "A *receptor* receives signals, a *helix* is a spiral, and a *microorganism* is too small to see. To *mutate* is to change, to *activate* is to start, and *inhibition* slows or stops.",
        "*receptor* 接收信号，*helix* 是螺旋，*microorganism* 小到看不见。*mutate* 是突变，*activate* 是激活，*inhibition* 是抑制。",
      ),
      spell: t(
        "*Genetics* takes a singular verb; the plural of *helix* is *helices*; *microorganism* is one word.",
        "*genetics* 用单数动词；*helix* 的复数是 *helices*；*microorganism* 是一个词。",
      ),
    },
    notes: `
      genetics|children like their parents;a subject at university;pea plants|genetics is the science of genes; genes are the units themselves|genetics 是遗传学；genes 是基因|Fertility=fertility is the ability to produce young, it doesn't explain likeness=fertility 是生育力;Inhibition=inhibition slows a process, it explains nothing about parents=inhibition 是抑制;helix=a helix is a shape, not a subject=helix 是螺旋;receptor=a receptor is part of a cell, not a subject=receptor 是受体;reproduction=reproduction didn't begin with pea plants=reproduction 是繁殖;inhibition=*modern inhibition* is not a science=inhibition 是抑制|study genetics · modern genetics|*genetics* takes a singular verb|*genetics* 用单数动词
      inheritance|eye color;Mendel and pea plants;a grandmother's gift|inheritance is passing on traits or property; heritage is a group's shared past|inheritance 是遗传、遗产；heritage 是传统|inhibition=inhibition slows a process, and eye color is passed on=inhibition 是抑制;fertility=*genetic fertility* is not how eye color comes=fertility 是生育力;receptor=*the receptor of traits* isn't English=receptor 是受体;reproduction=*a small reproduction from his grandmother* would be a copy, not money left to him=reproduction 是繁殖|genetic inheritance · leave an inheritance|*inheritance* comes from *inherit*|*inheritance* 来自 *inherit*
      reproduction|flowers;one cell splitting into two;a famous painting|reproduction is producing young or a copy; production is making goods|reproduction 是繁殖、复制品；production 是生产|inhibition=flowers aren't used for slowing things down=inhibition 是抑制;genetics=a part of a plant isn't used for a science=genetics 是遗传学;inheritance=splitting into two is how bacteria grow, not passing traits on=inheritance 是遗传;helix=a shop doesn't sell a spiral of a painting=helix 是螺旋;receptor=*a receptor of the painting* isn't English=receptor 是受体|sexual reproduction · a reproduction of|*re-* + *production*: producing again|*re-* 加 *production*
      fertility|soil that helps crops;manure for fields;a river valley for farming|fertility is the ability to produce; fertilizer is what you add to increase it|fertility 是肥力；fertilizer 是肥料|inheritance=soil has no inheritance that helps crops=inheritance 是遗传;genetics=*soil genetics* isn't how crops grow=genetics 是遗传学;inhibition=manure doesn't improve a slowing-down=inhibition 是抑制;receptor=*the receptor of the river valley* isn't English=receptor 是受体|soil fertility · improve fertility|*fertile* gives *fertility*|*fertile* 派生 *fertility*
      receptor|taste on the tongue;a drug like a key;light in the eye|a receptor receives signals; a nerve carries them|receptor 是受体；nerve 是神经|helices=spirals on the tongue don't sense taste=helix 是螺旋;microorganisms=tiny living things don't sense taste for you=microorganism 是微生物;helix=a drug fits into a receiving part, not a spiral=helix 是螺旋;genetics=*a genetics on the cell* isn't English=genetics 是遗传学;inhibitions=*light inhibitions* don't send signals=inhibition 是抑制|taste receptors · a receptor on|*receive* gives *receptor*|*receive* 派生 *receptor*
      helix|DNA;a spring;a staircase|a helix is a three-dimensional spiral; a circle is flat and closed|helix 是螺旋；circle 是圆|receptor=DNA's shape isn't a receiving part=receptor 是受体;inhibition=*a double inhibition* isn't a shape=inhibition 是抑制;microorganism=a spring isn't shaped like a tiny living thing=microorganism 是微生物;fertility=a staircase doesn't rise in fertility=fertility 是生育力|a double helix · in a helix|plural *helices*: HEL · ih · seez|复数 *helices*
      microorganism|bacteria and yeast;soil that helps plants;yogurt from milk|a microorganism is a tiny living thing; a microscope is what you see it with|microorganism 是微生物；microscope 是显微镜|receptors=bacteria and yeast are whole living things, not receiving parts=receptor 是受体;helices=spirals don't help plants grow or turn milk sour=helix 是螺旋;receptor=a receptor can't make yogurt=receptor 是受体;helix=a spiral can't turn milk sour=helix 是螺旋|harmful microorganisms · a microorganism in|*micro-* + *organism*: a small living thing|*micro-* 加 *organism*
      inhibition|an enzyme's reaction;children at play;pain signals|inhibition slows or stops; activation starts|inhibition 是抑制；activation 是激活|Reproduction=*reproduction of the enzyme* doesn't slow anything=reproduction 是繁殖;Genetics=*genetics of the enzyme* doesn't slow a reaction=genetics 是遗传学;receptors=children don't lose their receptors=receptor 是受体;helices=children don't lose spirals when they play=helix 是螺旋;reproduction=a medicine doesn't produce pain signals to work=reproduction 是繁殖;fertility=*fertility of pain signals* isn't how a medicine works=fertility 是生育力|lose your inhibitions · inhibition of|*inhibit* gives *inhibition*|*inhibit* 派生 *inhibition*
      mutate|viruses and flu vaccines;skin cells and sunlight;a frog into a giant|to mutate is to change in form, especially genes; to evolve is to change slowly over generations|mutate 是突变；evolve 是进化|activate=changing their genes is mutating, not switching on=activate 是激活;receptor=*viruses receptor* isn't English=receptor 是受体;fertility=*make skin cells fertility* isn't English=fertility 是生育力;activates=a frog doesn't switch on into a giant=activate 是激活;inheritances=*a frog that inheritances* isn't English=inheritance 是遗传|mutate into · a mutated gene|*mutate* gives *mutation*|*mutate* 派生 *mutation*
      activate|an alarm;vitamin D in the skin;a new card|to activate is to make something start working; to act is to do something|activate 是激活；act 是行动|mutate=*mutate the alarm* isn't what a button does=mutate 是突变;inhibition=*to inhibition* isn't English=inhibition 是抑制;mutates=sunlight doesn't change vitamin D's genes=mutate 是突变;receptors=*sunlight receptors vitamin D* isn't English=receptor 是受体;mutated=a card is switched on, not changed in its genes=mutate 是突变;reproduction=*be reproduction* isn't English=reproduction 是繁殖|activate an alarm · activate a card|*active* + *-ate*|*active* 加 *-ate*
    `,
  },
});

const traits = vocabularyTopic({
  id: "c1-words-cells-and-genes-2",
  title: t("Cells and Genes, 2", "细胞与基因（二）"),
  summary: t(
    "Words that describe life at small scales and over long times: molecular, recessive, hereditary, evolutionary, developmental, adaptive, bacterial, antibacterial and amino.",
    "描述微观生命和长期变化的词：分子的、隐性的、遗传的、进化的、发育的、适应的、细菌的、抗菌的和氨基的。",
  ),
  intro: t(
    "Biology has many describing words. **Molecular** biology studies life at the scale of molecules, and proteins are built from **amino** acids. A **hereditary** trait passes from parents to children; a **recessive** gene shows only when a child has two copies. Over long times, **evolutionary** change shapes species, and **adaptive** traits help them survive. **Developmental** stages are the steps of growing up. A **bacterial** infection is caused by bacteria, and **antibacterial** soap kills them.",
    "生物学有很多描述性的词。**molecular**（分子的）生物学在分子层面研究生命，蛋白质由 **amino**（氨基）酸构成。**hereditary**（遗传的）性状由父母传给子女；**recessive**（隐性的）基因只有在孩子有两个拷贝时才表现出来。经过漫长时间，**evolutionary**（进化的）变化塑造物种，**adaptive**（适应性的）特征帮助它们生存。**developmental**（发育的）阶段是成长的步骤。**bacterial**（细菌的）感染由细菌引起，**antibacterial**（抗菌的）肥皂能杀死细菌。",
  ),
  prerequisites: ["c1-words-cells-and-genes-1"],
  words: [
    word(
      "molecular",
      "to do with molecules, the tiny groups of atoms that things are made of",
      "分子的",
      "{Molecular} biology studies life at the level of molecules.|Recessive Bacterial | Water has the {molecular} formula H₂O.|recessive adaptive | Scientists studied the virus at the {molecular} level.|recessive hereditary",
      "molecule atomic",
    ),
    word(
      "recessive",
      "of a gene: showing its effect only when a child has two copies of it",
      "隐性的",
      "Blue eyes come from a {recessive} gene: you need two copies.|molecular antibacterial | A {recessive} trait can skip a generation.|molecular bacterial | The {recessive} gene is hidden when a dominant one is present.|bacterial adaptive",
      "dominant hereditary",
    ),
    word(
      "hereditary",
      "passed from parents to children through genes; passed down in a family",
      "遗传的；世袭的",
      "The illness is {hereditary}: it runs in families.|antibacterial molecular | Some kings held {hereditary} power, passed from father to son.|antibacterial bacterial | Is the color of your hair {hereditary}?|antibacterial developmental",
      "inherited recessive",
    ),
    word(
      "evolutionary",
      "to do with the slow change of living things over many generations",
      "进化的；演变的",
      "Wings were an {evolutionary} advantage for the first birds.|antibacterial amino | Darwin's {evolutionary} theory explains how species change.|bacterial recessive | Humans and apes share an {evolutionary} history.|antibacterial amino",
      "revolutionary developmental",
    ),
    word(
      "developmental",
      "to do with growth and development",
      "发育的；发展的",
      "Walking at about one year is a normal {developmental} stage.|bacterial molecular | Psychologists track children's {developmental} milestones, like first words.|antibacterial recessive | The {developmental} phase of a project comes before testing.|hereditary bacterial",
      "evolutionary educational",
    ),
    word(
      "adaptive",
      "helping a living thing fit its surroundings; able to change to suit conditions",
      "适应性的；自适应的",
      "Thick fur is an {adaptive} feature for animals in the Arctic.|antibacterial amino | The app uses {adaptive} learning: it changes to fit each student.|hereditary recessive | Camels have many {adaptive} traits for desert life.|bacterial molecular",
      "adoptive evolutionary",
    ),
    word(
      "bacterial",
      "caused by or to do with bacteria",
      "细菌的",
      "Antibiotics treat {bacterial} infections, not viral ones.|amino recessive | {Bacterial} growth is faster in warm food.|Hereditary Developmental | Wash cuts to prevent a {bacterial} infection.|hereditary developmental",
      "antibacterial viral",
    ),
    word(
      "antibacterial",
      "killing bacteria or stopping them from growing",
      "抗菌的",
      "Use {antibacterial} soap to clean the kitchen.|bacterial hereditary | Honey has natural {antibacterial} properties.|bacterial recessive | This spray is {antibacterial}: it kills germs.|bacterial evolutionary",
      "bacterial antiviral",
    ),
    word(
      "amino",
      "in amino acid: one of the small molecules that proteins are made of",
      "氨基的",
      "Proteins are made of {amino} acids.|recessive bacterial | There are twenty {amino} acids in the proteins of the human body.|bacterial hereditary | Meat and beans are rich in {amino} acids.|recessive adaptive",
      "protein molecular",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Molecular* is about molecules, *amino* acids build proteins, *hereditary* traits pass in families, and a *recessive* gene needs two copies to show.",
        "*molecular* 指分子，*amino* 酸构成蛋白质，*hereditary* 性状在家族中遗传，*recessive* 基因需要两个拷贝才表现。",
      ),
      meaning: t(
        "*Evolutionary* is about change over generations, *developmental* about growing up, *adaptive* about fitting surroundings; *bacterial* is caused by bacteria, and *antibacterial* kills them.",
        "*evolutionary* 指跨代的演变，*developmental* 指成长发育，*adaptive* 指适应环境；*bacterial* 是由细菌引起的，*antibacterial* 能杀菌。",
      ),
      spell: t(
        "*Adaptive* (fitting) is not *adoptive* (adopted); *evolutionary* is not *revolutionary*; *hereditary* ends *-ary*.",
        "*adaptive*（适应的）不是 *adoptive*（收养的）；*evolutionary* 不是 *revolutionary*；*hereditary* 以 *-ary* 结尾。",
      ),
    },
    notes: `
      molecular|biology of molecules;H₂O;a virus studied closely|molecular is about molecules; atomic is about atoms|molecular 是分子的；atomic 是原子的|Recessive=*recessive biology* isn't a field=recessive 是隐性的;Bacterial=*bacterial biology* is not about molecules=bacterial 是细菌的;recessive=a formula can't be recessive=recessive 是隐性的;adaptive=*the adaptive formula H₂O* isn't the meaning=adaptive 是适应的;hereditary=*the hereditary level* isn't a scale of study=hereditary 是遗传的|molecular biology · at the molecular level|*molecule* gives *molecular*|*molecule* 派生 *molecular*
      recessive|blue eyes and two copies;skipping a generation;hidden by a dominant gene|recessive shows only with two copies; dominant shows with one|recessive 是隐性的；dominant 是显性的|molecular=*a molecular gene: you need two copies* misses the point=molecular 是分子的;antibacterial=a gene doesn't kill bacteria=antibacterial 是抗菌的;bacterial=traits from genes aren't caused by bacteria=bacterial 是细菌的;adaptive=*the adaptive gene is hidden* isn't the opposite of dominant=adaptive 是适应的|a recessive gene · a recessive trait|*recede* gives *recessive*: it steps back|*recede* 派生 *recessive*
      hereditary|running in families;kings from father to son;hair color|hereditary means passed from parents to children; inherited is the same idea as a verb form|hereditary 是遗传的；inherited 是继承来的|antibacterial=an illness that runs in families isn't germ-killing=antibacterial 是抗菌的;molecular=*molecular power* isn't passed from father to son=molecular 是分子的;bacterial=a king's power isn't caused by bacteria=bacterial 是细菌的;developmental=*is hair color developmental* isn't the question=developmental 是发育的|a hereditary illness · hereditary power|*hereditary* is huh · RED · ih · teh · ree|*hereditary* 读 huh · RED · ih · teh · ree
      evolutionary|wings for the first birds;Darwin's theory;humans and apes|evolutionary is about change over generations; revolutionary is about sudden great change|evolutionary 是进化的；revolutionary 是革命性的|antibacterial=*an antibacterial advantage* has nothing to do with wings=antibacterial 是抗菌的;amino=*an amino advantage* isn't English=amino 是氨基的;bacterial=*Darwin's bacterial theory* isn't his theory=bacterial 是细菌的;recessive=*recessive theory* isn't a theory of change=recessive 是隐性的|evolutionary theory · an evolutionary advantage|*evolution* + *-ary*|*evolution* 加 *-ary*
      developmental|walking at one year;first words;a phase before testing|developmental is about growing; evolutionary is about change over generations|developmental 是发育的；evolutionary 是进化的|bacterial=walking isn't a bacterial stage=bacterial 是细菌的;molecular=*a molecular stage* isn't when babies walk=molecular 是分子的;antibacterial=*antibacterial milestones* isn't English=antibacterial 是抗菌的;recessive=milestones aren't recessive=recessive 是隐性的;hereditary=a project's phase isn't passed down in families=hereditary 是遗传的|a developmental stage · developmental milestones|*develop* + *-mental*|*develop* 加 *-mental*
      adaptive|thick fur in the Arctic;an app for each student;camels in the desert|adaptive means helping to fit surroundings; adoptive means having adopted a child|adaptive 是适应的；adoptive 是收养的|antibacterial=fur doesn't kill bacteria=antibacterial 是抗菌的;amino=*an amino feature* isn't English=amino 是氨基的;hereditary=learning that changes for each student isn't passed down=hereditary 是遗传的;recessive=*recessive learning* isn't English=recessive 是隐性的;bacterial=camels' traits aren't caused by bacteria=bacterial 是细菌的;molecular=*molecular traits for desert life* misses the point=molecular 是分子的|adaptive traits · adaptive learning|*adapt* + *-ive*, with an a|*adapt* 加 *-ive*，是 a
      bacterial|antibiotics, not viral;warm food;a cut|bacterial is caused by bacteria; viral is caused by a virus|bacterial 是细菌的；viral 是病毒的|amino=*amino infections* isn't English=amino 是氨基的;recessive=an infection isn't recessive=recessive 是隐性的;Hereditary/hereditary=growth in warm food and an infection in a cut aren't passed in families=hereditary 是遗传的;Developmental/developmental=growth of germs in food isn't a stage of growing up=developmental 是发育的|a bacterial infection · bacterial growth|*bacteria* + *-l*|*bacteria* 加 *-l*
      antibacterial|kitchen soap;honey;a spray that kills germs|antibacterial kills bacteria; bacterial is caused by them|antibacterial 是抗菌的；bacterial 是细菌的|bacterial=soap that causes bacteria wouldn't clean, and a spray that kills germs isn't bacterial=bacterial 是细菌的;hereditary=soap isn't passed in families=hereditary 是遗传的;recessive=honey has no recessive properties=recessive 是隐性的;evolutionary=a spray isn't evolutionary=evolutionary 是进化的|antibacterial soap · antibacterial properties|*anti-* + *bacterial*: against bacteria|*anti-* 加 *bacterial*
      amino|proteins;twenty in the human body;meat and beans|amino acids build proteins; proteins are the large molecules they make|amino acid 是氨基酸；protein 是蛋白质|recessive=*recessive acids* aren't what proteins are made of=recessive 是隐性的;bacterial=*bacterial acids* aren't the parts of proteins=bacterial 是细菌的;hereditary=*hereditary acids* isn't English=hereditary 是遗传的;adaptive=*adaptive acids* isn't English=adaptive 是适应的|amino acids · essential amino acids|*amino* is uh · MEE · noh|*amino* 读 uh · MEE · noh
    `,
  },
});

/** topics are the word topics of cells and genes. */
export const topics: readonly TopicDef[] = [genes, traits].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [genes, traits].map((v) => v.batch);
