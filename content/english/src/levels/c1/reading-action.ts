// The reading unit of the C1 theme Action and Movement: how people and animals move, how movement was first seen
// and measured, and how new ways of jumping, walking, dancing and traveling changed sport and daily life.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("action"), "parallelism-and-antithesis"]);

/** readingAction is the reading unit of the theme Action and Movement. */
export const readingAction: ReadingUnitDef = {
  id: "c1-reading-action",
  title: t("Action and Movement", "动作与移动"),
  passages: [
    passage({
      id: "c1-action-the-horse-that-flew",
      title: ["The Horse That Flew", "会飞的马"],
      body: `For centuries, painters who wanted to show a horse at full speed used the same pose. The animal stretched out like a rocking horse, its front legs reaching forward and its back legs reaching backward, all four feet off the ground at once. The pose looked fast, and nobody could prove that it was wrong, because a horse's legs move far too quickly for the human eye to follow. Whether a running horse ever had all four feet in the air at the same moment, and if so in what position, was a question that the eye alone could not settle.

In 1872, Leland Stanford, a wealthy railroad owner and former governor of California who bred and raced horses, decided to find out. He hired Eadweard Muybridge, an English photographer living in San Francisco who had become known for his pictures of the American West. The task seemed nearly impossible. The cameras of the time needed long exposures, and anything that moved quickly came out as a blur. Muybridge's first attempts produced pictures that were faint and unclear, and the work was interrupted for several years.

When he returned to the problem in 1878, at Stanford's farm in Palo Alto, Muybridge had a far better method. He set up a row of twelve cameras beside the track, facing a white wall marked with numbered lines. Threads were stretched across the track, and as the horse ran past, it broke each thread in turn, triggering each camera's shutter, which had been specially designed to open and close in a tiny fraction of a second. On 15 June 1878, in front of reporters, a horse named Sallie Gardner ran down the track, and within minutes the results could be seen.

The photographs answered Stanford's question. At one point in each stride, the horse did have all four feet off the ground. But it was not stretched out like the horses in paintings. Its legs were gathered together under its body, at the moment when the back legs were moving forward to meet the front ones. The famous flying pose, repeated by artists for generations, did not occur at all. A popular story claims that Stanford had made a large bet on the question, but there is no good evidence for it, and his interest seems to have been mainly that of a breeder who wanted to understand his animals.

The pictures were published around the world, and they caused surprise and even disbelief. Some artists argued that the photographs, however accurate, looked wrong, and that art should show how movement feels rather than how a machine records it. Others began to change the way they painted. Muybridge, meanwhile, developed a device that projected his images in rapid order onto a screen, so that audiences saw the horse appear to run. It was one of the steps on the road to the cinema.

In the following decade, with support from the University of Pennsylvania, Muybridge photographed thousands of sequences of people and animals moving: men running and jumping, women climbing stairs, children playing, birds flying, elephants and camels walking. The collection, published in 1887 as Animal Locomotion, became a resource that artists, doctors and scientists used for many decades.

Muybridge's work shows how a new instrument can change not only what people know but what they think they have seen. For centuries, painters had not been careless; they had painted what the eye seemed to tell them. The camera revealed that the eye had been filling in the gaps with what it expected. In this sense, the photographs of a running horse were less a picture of speed than a lesson about the limits of human perception, a lesson that science has had to learn again with every new instrument since.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "Leland",
        "Stanford",
        "Stanford's",
        "California",
        "Eadweard",
        "Muybridge",
        "Muybridge's",
        "English",
        "San",
        "Francisco",
        "American",
        "West",
        "Palo",
        "Alto",
        "Sallie",
        "Gardner",
        "University",
        "Pennsylvania",
        "Animal",
        "Locomotion",
        "horse's",
        "camera's",
      ],
      glossed: [
        "pose",
        "rocking",
        "wealthy",
        "railroad",
        "governor",
        "bred",
        "breeder",
        "raced",
        "photographer",
        "exposures",
        "blur",
        "faint",
        "interrupted",
        "threads",
        "triggering",
        "shutter",
        "specially",
        "fraction",
        "named",
        "stride",
        "gathered",
        "bet",
        "disbelief",
        "accurate",
        "projected",
        "rapid",
        "sequences",
        "camels",
        "perception",
        "careless",
        "unclear",
        "facing",
        "marked",
        "numbered",
        "photographs",
        "paintings",
        "photographed",
      ],
      questions: [
        [
          ["How did Muybridge's cameras take their pictures at the right moments?", "迈布里奇的相机怎样在恰当的时刻拍照？"],
          ["The horse broke threads across the track, which triggered each camera in turn", "马冲断跑道上的细线，依次触发每台相机"],
          [
            ["A man pressed each camera by hand", "一个人用手按下每台相机"],
            ["The cameras took pictures every second", "相机每秒拍一张照片"],
          ],
          [
            '"As the horse ran past, it broke each thread in turn, triggering each camera\'s shutter."',
            "马跑过时依次冲断每根线，触发每台相机的快门。",
          ],
        ],
        [
          ["What did the photographs show about the horse with all four feet off the ground?", "照片显示四蹄离地的马是什么样子？"],
          ["Its legs were gathered under its body, not stretched out", "它的腿收拢在身体下面，而不是伸展开"],
          [
            ["Its legs were stretched out like a rocking horse", "它的腿像摇马一样伸开"],
            ["It never had all four feet off the ground", "它从来没有四蹄同时离地"],
          ],
          [
            '"Its legs were gathered together under its body... The famous flying pose... did not occur at all."',
            "它的腿收拢在身体下面……那个著名的飞奔姿势根本就不存在。",
          ],
        ],
        [
          ["What is the writer's main point in the last paragraph?", "作者在最后一段的要点是什么？"],
          ["The photographs showed that the eye fills in gaps with what it expects", "这些照片表明，眼睛会用它预期的东西填补空白"],
          [
            ["Painters before Muybridge were careless", "迈布里奇之前的画家很粗心"],
            ["Cameras are always better than artists", "相机总是比画家强"],
          ],
          [
            '"Painters had not been careless... The camera revealed that the eye had been filling in the gaps with what it expected."',
            "画家并非粗心……相机揭示出，眼睛一直在用它预期的东西填补空白。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-going-over-backward",
      title: ["Going Over Backward", "背越而过"],
      body: `At the Olympic Games in Mexico City in 1968, a tall American student named Dick Fosbury did something in the high jump that most of the crowd had never seen. Instead of approaching the bar and throwing one leg over it, face down, as almost every other jumper did, he ran toward it on a curve, turned his back to it at the last moment, and went over head first and backward, his body arched over the bar, before landing on his shoulders in the soft pit behind it. He cleared 2.24 meters, an Olympic record, and won the gold medal. Within a few years, the style that journalists had called the Fosbury Flop was being taught to young athletes everywhere.

Fosbury had not set out to change his sport. As a high school student in Oregon, he struggled with the methods his coaches taught. The scissors, in which the jumper swings the legs over the bar one after the other while sitting almost upright, was simple but limited. The straddle, the most successful style of the time, required the jumper to roll over the bar face down, and Fosbury found it awkward. He went back to the scissors and, trying to clear greater heights, began to lean back further and further, until he was going over almost flat on his back. The style developed by experiment, one competition at a time, rather than from any plan.

His method worked for a reason that physics explains. In any jump, the height that matters is the height reached by the body's center of mass, the point at which its weight can be considered to act. In the flop, as the jumper arches over the bar, the head, shoulders and legs hang down on either side, and the center of mass can actually pass just below the bar while every part of the body passes over it. The curved approach also helps, because leaning into the curve lowers the body before takeoff, which allows a stronger upward push, and turns the body so that the back faces the bar.

Yet the technique could not have spread at an earlier time. For most of the history of the high jump, athletes landed in pits of sand or sawdust, and landing on the back or neck from more than two meters would have been dangerous. In the decade before 1968, deep landing pits made of soft foam began to appear in American schools, and they made the flop safe. A technical change in equipment made a new movement possible, just as later changes in shoes and tracks would affect other events.

Fosbury was also not alone. In Canada, a young athlete named Debbie Brill had developed a very similar backward style independently, which became known as the Brill Bend. That two people should reach the same solution separately suggests that the idea was waiting to be found once the conditions were right.

Not everyone welcomed the change. Some coaches doubted that the flop was safe or that it could be taught, and some observers found it ugly compared with the controlled roll of the straddle. But results were difficult to argue with. By the Olympic Games of 1980, most of the finalists in the high jump used the flop, and today it is almost the only style seen at the highest level.

The story of the Fosbury Flop is often told as a lesson about the value of breaking with tradition. It is also a lesson about patience and about circumstances. Fosbury found his style not through a single bright idea but through years of small adjustments, and he found it at a moment when new equipment allowed others to follow him. Innovation, in sport as elsewhere, depends not only on the person who tries something new but on a world ready to make use of it.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "Olympic",
        "Games",
        "Mexico",
        "City",
        "American",
        "Dick",
        "Fosbury",
        "Flop",
        "Oregon",
        "Canada",
        "Debbie",
        "Brill",
        "Bend",
        "body's",
      ],
      glossed: [
        "named",
        "approaching",
        "jumper",
        "curve",
        "curved",
        "arched",
        "arches",
        "pit",
        "pits",
        "cleared",
        "journalists",
        "scissors",
        "upright",
        "straddle",
        "awkward",
        "lean",
        "leaning",
        "mass",
        "takeoff",
        "upward",
        "sawdust",
        "foam",
        "technical",
        "independently",
        "separately",
        "observers",
        "finalists",
        "adjustments",
        "innovation",
        "lowers",
        "landed",
        "doubted",
      ],
      questions: [
        [
          ["How did Fosbury's style develop?", "福斯贝里的跳法是怎样形成的？"],
          ["Through gradual experiment, leaning back further in competition after competition", "通过逐步试验，在一次次比赛中越来越向后仰"],
          [
            ["His coach designed it from a scientific plan", "他的教练根据科学计划设计了它"],
            ["He copied it from a jumper in Canada", "他模仿了一位加拿大运动员"],
          ],
          [
            '"The style developed by experiment, one competition at a time, rather than from any plan."',
            "这种跳法是一次次比赛中试验出来的，而不是出自任何计划。",
          ],
        ],
        [
          ["Why could the flop not have spread at an earlier time?", "为什么背越式不可能在更早的时候普及？"],
          [
            "Landing on the back in sand or sawdust would have been dangerous before foam pits",
            "在有泡沫垫之前，背部落在沙子或锯末上会很危险",
          ],
          [
            ["Earlier athletes were not tall enough", "早期运动员不够高"],
            ["The rules did not allow jumping backward", "规则不允许向后跳"],
          ],
          ['"Landing on the back or neck from more than two meters would have been dangerous."', "从两米多高处背部或颈部着地会很危险。"],
        ],
        [
          ["Why does the writer mention Debbie Brill?", "作者为什么提到黛比·布里尔？"],
          ["To suggest that the idea was ready to be found once conditions allowed", "说明一旦条件具备，这个想法就会被发现"],
          [
            ["To show that Fosbury stole the idea", "说明福斯贝里偷了这个想法"],
            ["To prove that the flop was invented in Canada", "证明背越式是在加拿大发明的"],
          ],
          [
            '"That two people should reach the same solution separately suggests that the idea was waiting to be found once the conditions were right."',
            "两个人各自找到了同样的办法，这说明一旦条件合适，这个想法就等着被发现。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-the-oldest-footsteps",
      title: ["The Oldest Footsteps", "最古老的脚步"],
      body: `Some time around three and a half million years ago, in what is now northern Tanzania, a nearby volcano covered the land with a thin layer of fine ash. Rain fell on it, turning it into something like wet cement, and over a short period a number of animals walked across it: hares, birds, antelope, and also at least two creatures that walked on two legs. Then more ash fell, covering the prints and preserving them, and over millions of years they were buried deep in the rock.

In 1976, members of a team led by the British researcher Mary Leakey, working at a site called Laetoli, noticed animal prints in the hardened ash. Two years later, the team uncovered a trail of footprints, about twenty-seven meters long, that were remarkably similar to those that a person might leave walking barefoot on a wet beach. The prints showed a rounded heel, an arch along the inside of the foot, and a big toe lined up with the other toes rather than pointing out to the side like the thumb-like toe of a chimpanzee. Measurements of the stride and depth suggested that the walkers moved with an upright, striding gait not very different from our own.

The prints are usually credited to a species known as Australopithecus afarensis, whose bones have been found in the same area and in Ethiopia, including the famous partial skeleton nicknamed Lucy. These creatures had brains not much larger than those of chimpanzees, long arms, and curved fingers that may have helped them to climb. Yet the footprints showed that they walked upright, on the ground, in a way that was clearly human-like. This was important evidence in a long debate. Some scientists had believed that a large brain came first in human evolution, and that walking on two legs followed. Laetoli showed that the order was the other way around: our ancestors were walking upright for millions of years before their brains grew large.

Why our ancestors began to walk on two legs is still not certain, and scientists have proposed many explanations. Walking upright may have been an efficient way to travel long distances between patches of food as forests broke up into more open land. It may have freed the hands for carrying food or infants. It may have helped to reduce the amount of body surface exposed to the midday sun. These explanations are not exclusive, and several may have played a part.

The site has continued to produce surprises. In 2015, researchers working at Laetoli found further footprints from the same period, a short distance from the first trail. Some of them were made by an individual who, judging by the size of the prints, may have been around one and a half meters tall or more, considerably larger than Lucy. The variety of sizes has led some scientists to suggest that males and females of this species may have differed greatly in size, which would tell us something about how they lived together, though this interpretation is debated.

Preserving the trail has been a challenge in its own right. After it was studied, the trail was covered again to protect it, but the roots of trees growing above it began to damage the prints, and in the years after 1990 a team from the Getty Conservation Institute and the government of Tanzania removed the trees and reburied the site under layers designed to keep it safe. Today, visitors see only copies.

There is something striking about the Laetoli prints that bones alone cannot provide. A skeleton tells us what a body was like; a footprint records a single moment of action, the pressure of a foot on soft ground on one particular day. Looking at the trail, it is hard not to imagine the walkers themselves, moving across a gray landscape, unaware that the marks they left would one day show their distant descendants how long ago the human way of walking began.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "Tanzania",
        "British",
        "Mary",
        "Leakey",
        "Laetoli",
        "Australopithecus",
        "afarensis",
        "Ethiopia",
        "Lucy",
        "Getty",
        "Conservation",
        "Institute",
      ],
      glossed: [
        "volcano",
        "ash",
        "cement",
        "hares",
        "antelope",
        "prints",
        "preserving",
        "hardened",
        "uncovered",
        "trail",
        "remarkably",
        "barefoot",
        "heel",
        "chimpanzee",
        "chimpanzees",
        "thumb-like",
        "measurements",
        "walkers",
        "upright",
        "striding",
        "gait",
        "credited",
        "partial",
        "nicknamed",
        "curved",
        "human-like",
        "efficient",
        "patches",
        "infants",
        "midday",
        "exclusive",
        "considerably",
        "interpretation",
        "reburied",
        "striking",
        "unaware",
        "descendants",
        "rounded",
        "lined",
        "pointing",
        "freed",
        "greatly",
        "debated",
      ],
      questions: [
        [
          ["What features of the footprints were similar to a modern human's?", "这些脚印有哪些特征与现代人相似？"],
          ["A rounded heel, an arch, and a big toe lined up with the others", "圆形的脚跟、足弓，以及与其他脚趾并排的大脚趾"],
          [
            ["Long fingers for climbing", "适合攀爬的长手指"],
            ["A big toe pointing out to the side", "向侧面伸出的大脚趾"],
          ],
          [
            '"The prints showed a rounded heel, an arch along the inside of the foot, and a big toe lined up with the other toes."',
            "脚印显示出圆形的脚跟、脚内侧的足弓，以及与其他脚趾并排的大脚趾。",
          ],
        ],
        [
          ["Why were the Laetoli prints important in the debate about human evolution?", "为什么莱托利脚印在人类进化的争论中很重要？"],
          ["They showed that walking upright came long before large brains", "它们表明直立行走远远早于大脑变大"],
          [
            ["They proved that large brains came first", "它们证明大脑先变大"],
            ["They showed that Lucy could not walk", "它们表明露西不会走路"],
          ],
          [
            '"Our ancestors were walking upright for millions of years before their brains grew large."',
            "我们的祖先在大脑变大之前已经直立行走了几百万年。",
          ],
        ],
        [
          ["What contrast does the writer draw in the last paragraph?", "作者在最后一段作了什么对比？"],
          [
            "A skeleton shows what a body was like, while a footprint records a moment of action",
            "骨骼显示身体是什么样子，而脚印记录下一个动作的瞬间",
          ],
          [
            ["Copies are better than the real prints", "复制品比真脚印更好"],
            ["Bones are more useful than footprints", "骨头比脚印更有用"],
          ],
          [
            '"A skeleton tells us what a body was like; a footprint records a single moment of action."',
            "骨骼告诉我们身体是什么样子，脚印则记录下一个动作的瞬间。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-were-humans-built-to-run",
      title: ["Were Humans Built to Run?", "人类天生就是为奔跑而生的吗？"],
      body: `Compared with many animals, human beings are poor runners over short distances. A horse, a dog, a deer or a cheetah can easily outrun even the fastest human sprinter. Over long distances, however, the picture changes. Few mammals can run continuously for hours, especially in the heat, and a trained human can keep going at a steady pace for longer than almost any other animal, apart from a few such as dogs, wolves and horses. In 2004, two scientists, Dennis Bramble, a biologist at the University of Utah, and Daniel Lieberman, a professor at Harvard University, published an article arguing that this ability was no accident. They proposed that long-distance running had played an important part in shaping the human body.

Their argument rested on a list of features that seem to have little use in walking but make running more efficient. Humans have long springy tendons in the legs and feet, including the Achilles tendon above the heel, which store energy with each step and release it in the next, like a spring. We have a large muscle in the buttocks that does little when we walk but works hard when we run, helping to keep the upper body upright. We have a ligament at the back of the neck, also found in running animals such as dogs and horses, that helps to keep the head steady. And we have an unusual way of controlling body heat: instead of panting like a dog, we sweat over almost the whole body, and with little hair to trap the heat, we can cool ourselves while moving.

Why would running long distances have mattered to early humans? One answer that Bramble and Lieberman proposed was a method of hunting called persistence hunting. Before people had weapons that could kill at a distance, a group of hunters might chase an animal through the midday heat, keeping it moving until it overheated and collapsed, since most four-legged animals cannot cool themselves while running and must stop to pant. Researchers have described this method among a small number of groups in recent history, including the San people of the Kalahari Desert in southern Africa.

The idea has been widely discussed, and it has also been strongly criticized. Some researchers have argued that persistence hunting is rare and difficult, and that most hunters in recent times have relied on tracking, traps and weapons rather than on running. Others point out that walking long distances in search of food, which is far more common, would also have favored many of the same features, so they need not be evidence of running at all. In response, supporters have collected further accounts of persistence hunting from different parts of the world, and argue that it does not need to have been common to have been important, especially when other methods failed.

The debate has had consequences outside science. The idea that humans are natural runners encouraged a popular interest in running barefoot or in very light shoes during the early years of this century, on the theory that modern cushioned shoes change the way people run. Lieberman's own research found that many barefoot runners land on the front of the foot rather than the heel, which produces a smaller sudden force. Yet later studies have not shown clearly that one style leads to fewer injuries than another, and experts generally advise runners who want to change their style to do so gradually.

Whatever its origin, the human capacity for long-distance running is real, and it is remarkable. Every year, thousands of people of all ages complete races of forty-two kilometers, a distance that few other animals would choose to run. Whether this ability was shaped mainly by hunting, by walking, or by both, the human body appears to carry within it a long history of moving across open land, mile after patient mile.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "Dennis",
        "Bramble",
        "University",
        "Utah",
        "Daniel",
        "Lieberman",
        "Lieberman's",
        "Harvard",
        "Achilles",
        "San",
        "Kalahari",
        "Desert",
        "Africa",
      ],
      glossed: [
        "runners",
        "runner",
        "cheetah",
        "outrun",
        "sprinter",
        "mammals",
        "continuously",
        "steady",
        "long-distance",
        "shaping",
        "shaped",
        "springy",
        "tendons",
        "tendon",
        "heel",
        "buttocks",
        "upright",
        "ligament",
        "panting",
        "pant",
        "persistence",
        "hunters",
        "midday",
        "overheated",
        "collapsed",
        "four-legged",
        "widely",
        "criticized",
        "tracking",
        "traps",
        "supporters",
        "barefoot",
        "cushioned",
        "injuries",
        "generally",
        "capacity",
        "remarkable",
        "trained",
        "favored",
        "fewer",
      ],
      questions: [
        [
          ["Which feature, according to the passage, helps humans cool down while running?", "根据文章，哪个特征帮助人类在奔跑时降温？"],
          ["Sweating over almost the whole body, with little hair to trap heat", "几乎全身出汗，并且很少有毛发留住热量"],
          [
            ["Panting like a dog", "像狗一样喘气"],
            ["A large muscle in the buttocks", "臀部的一块大肌肉"],
          ],
          [
            '"Instead of panting like a dog, we sweat over almost the whole body, and with little hair to trap the heat, we can cool ourselves while moving."',
            "我们不像狗那样喘气，而是几乎全身出汗，又很少有毛发留住热量，所以能边跑边降温。",
          ],
        ],
        [
          ["What is one criticism of the idea that running shaped the human body?", "对“奔跑塑造了人体”这一观点有什么批评？"],
          ["Walking long distances could have favored the same features", "长距离行走也可能促成同样的特征"],
          [
            ["Humans are actually fast sprinters", "人类其实是快速的短跑者"],
            ["No group has ever been seen persistence hunting", "从没有人见过任何群体进行耐力狩猎"],
          ],
          [
            '"Walking long distances in search of food, which is far more common, would also have favored many of the same features."',
            "为寻找食物而长距离行走要普遍得多，它也会促成许多同样的特征。",
          ],
        ],
        [
          ["How is the passage organized?", "这篇文章是怎样组织的？"],
          [
            "It presents a theory, its evidence, the criticism of it and its wider effects",
            "它先提出一个理论，再给出证据、批评以及更广泛的影响",
          ],
          [
            ["It tells the life story of one runner", "它讲述一位跑步者的生平"],
            ["It compares running shoes from different companies", "它比较不同公司的跑鞋"],
          ],
          [
            'The writer presents the 2004 argument, lists its features, then says it "has also been strongly criticized", and finally describes its "consequences outside science."',
            "作者先介绍2004年的论点，列出相关特征，然后说它也受到了强烈批评，最后描述它在科学之外的影响。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-what-makes-a-cheetah-successful",
      title: ["What Makes a Cheetah Successful", "猎豹靠什么成功"],
      body: `The cheetah is famous as the fastest animal on land, and the image most people have of it is of an animal running in a straight line at extraordinary speed. Its body is built for that purpose. It is light and slim, with long legs, a small head and a deep chest that holds large lungs and a large heart. Its spine is so flexible that it bends and stretches with each stride, adding to the distance the animal covers, and its claws, which never fully pull back as those of most cats do, grip the ground like the spikes on a runner's shoes. A long, heavy tail helps it to keep its balance.

For many years, however, the cheetah's top speed was estimated rather than measured, and much of what was known about its hunting came from watching animals in parks or from film. In 2013, a team led by Alan Wilson of the Royal Veterinary College in Britain published the results of a study in which wild cheetahs in Botswana were fitted with collars containing sensitive instruments and a satellite receiver that recorded where the animals were and how they moved, many times a second. Over the following months, the collars recorded hundreds of runs.

The results confirmed that cheetahs are extremely fast: the highest speed recorded was about ninety-three kilometers an hour. Yet they also showed that top speed was not what made the cheetah successful. In most hunts, the animals ran at well below their maximum, and the hunts that succeeded were not simply the fastest. What stood out instead was the cheetah's ability to change speed and direction. The animals could accelerate and slow down far more sharply than racing horses or greyhounds, and they could turn sharply while running. Since the animals they hunt, such as antelope, escape by changing direction suddenly, the ability to follow every turn appears to matter more than the ability to run fast in a straight line. In this sense, the cheetah is less a sprinter than a highly skilled athlete in a game of chase.

Another long-held belief was also tested at about the same time. It had often been said that cheetahs must end their hunts after a short run because their bodies overheat, a conclusion that came from an experiment published in 1973 in which two captive cheetahs were made to run on a treadmill. When researchers in South Africa measured the body temperature of wild cheetahs during real hunts, they found that it rose only slightly during the chase itself. It rose more in the minutes afterward, even after hunts that had failed, which suggested that the cause was not the effort of running but stress, perhaps because the animals had to stay alert to other predators.

That alertness has good reason. Cheetahs are not strong fighters. After a successful hunt, they are often exhausted, and they may lose their catch to lions or hyenas, which are larger and more powerful. Lions also kill many young cheetahs. For this reason, cheetahs often eat quickly and keep watch while they do so, and they tend to hunt during the day, when some of their competitors are less active.

Today, cheetahs face serious threats. Their numbers have fallen sharply over the past century, and they have disappeared from most of the areas where they once lived, in Africa and Asia. Fewer than ten thousand adults are thought to remain in the wild. They need very large areas of land, and many of them live outside protected parks, where they come into conflict with farmers. Understanding how they really hunt, and how much energy they use, helps conservation workers to judge how much land and prey a population needs.

The cheetah's story is a reminder that a single famous fact can hide a more complicated truth. Speed is what we notice, and speed is what we remember; but it is control, rather than speed alone, that feeds the cheetah.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "Alan",
        "Wilson",
        "Royal",
        "Veterinary",
        "College",
        "Britain",
        "Botswana",
        "South",
        "Africa",
        "Asia",
        "cheetah's",
        "runner's",
      ],
      glossed: [
        "cheetah",
        "cheetahs",
        "extraordinary",
        "slim",
        "lungs",
        "stride",
        "claws",
        "grip",
        "spikes",
        "estimated",
        "fitted",
        "satellite",
        "receiver",
        "extremely",
        "accelerate",
        "sharply",
        "racing",
        "greyhounds",
        "antelope",
        "sprinter",
        "highly",
        "long-held",
        "overheat",
        "captive",
        "treadmill",
        "alert",
        "alertness",
        "predators",
        "exhausted",
        "hyenas",
        "competitors",
        "conservation",
        "fully",
        "tested",
        "fighters",
        "powerful",
        "fewer",
      ],
      questions: [
        [
          ["What did the study in Botswana find mattered most in a cheetah's hunt?", "博茨瓦纳的研究发现猎豹捕猎中最重要的是什么？"],
          ["The ability to change speed and direction quickly", "迅速改变速度和方向的能力"],
          [
            ["Running at top speed in a straight line", "以最高速度直线奔跑"],
            ["Hunting only at night", "只在夜间捕猎"],
          ],
          [
            '"Top speed was not what made the cheetah successful... What stood out instead was the cheetah\'s ability to change speed and direction."',
            "最高速度并不是猎豹成功的原因……突出的反而是猎豹改变速度和方向的能力。",
          ],
        ],
        [
          ["What can be inferred from the measurements of body temperature in wild cheetahs?", "从野生猎豹体温的测量中可以推断出什么？"],
          [
            "The earlier belief about overheating, based on captive animals, was probably wrong",
            "以前基于圈养动物得出的过热说法很可能是错的",
          ],
          [
            ["Cheetahs overheat after every short run", "猎豹每次短跑后都会过热"],
            ["Treadmill experiments are always reliable", "跑步机实验总是可靠的"],
          ],
          [
            'Temperature "rose only slightly during the chase itself", which suggested "the cause was not the effort of running but stress."',
            "体温在追逐过程中只略有上升，这表明原因不是奔跑的劳累，而是紧张。",
          ],
        ],
        [
          [
            'Why does the writer end with the words "it is control, rather than speed alone, that feeds the cheetah"?',
            "作者为什么以“养活猎豹的是控制，而不仅仅是速度”作结？",
          ],
          ["To sum up the contrast between the famous fact and the more complicated truth", "总结那个著名事实与更复杂真相之间的对比"],
          [
            ["To argue that cheetahs are slower than people think", "论证猎豹比人们想象的慢"],
            ["To suggest that cheetahs should be fed in parks", "建议在公园里喂养猎豹"],
          ],
          [
            '"A single famous fact can hide a more complicated truth. Speed is what we notice... but it is control, rather than speed alone, that feeds the cheetah."',
            "一个著名的事实可能掩盖更复杂的真相。速度是我们注意到的……但养活猎豹的是控制，而不仅仅是速度。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-ten-months-in-the-air",
      title: ["Ten Months in the Air", "空中十个月"],
      body: `Every spring, in towns and cities across Europe, the screaming calls of swifts announce that summer has arrived. These dark, narrow-winged birds, which spend the winter in Africa, are often mistaken for swallows, but they belong to a different family, and they are far more completely creatures of the air. Their legs are so short that the scientific name of the common swift, Apus apus, comes from a Greek word meaning without feet. Swifts can cling to walls and the edges of roofs, but they cannot easily walk or perch on wires, and they rarely land except at the nest.

Observers had long suspected that swifts spent much of their lives flying. They feed on insects caught in the air, they drink by flying low over water, and they collect material for their nests from feathers and seeds blowing in the wind. In the middle of the twentieth century, British observers reported seeing swifts climb high into the sky at dusk and apparently spend the night up there. But no one could follow a single bird through a whole year to see whether it ever came down.

The answer came from technology. In 2016, a team led by Anders Hedenström of Lund University in Sweden published the results of a study in which tiny data loggers, weighing about one gram, were attached to swifts breeding in Sweden. The devices recorded whether the bird was flying or still, and how it moved, at regular intervals. The following year, the researchers caught the birds again when they returned to their nests and downloaded the data. The results were remarkable. During the ten months between leaving their breeding sites in summer and returning the next spring, some of the birds never landed at all. Others landed only for short periods, perhaps during bad weather. Over those months, a swift would cover tens of thousands of kilometers without touching the ground.

This raised an obvious question: if a swift does not land for ten months, when does it sleep? The data loggers could not measure sleep directly, but they showed that the swifts regularly rose to high altitudes at dawn and dusk and glided slowly downward, and some researchers have suggested that the birds may sleep during these glides. Evidence from another species supports the idea. In a study also published in 2016, researchers measured the brain activity of frigatebirds, large seabirds that fly over the ocean for weeks at a time, and found that they did sleep in flight, sometimes with only one half of the brain at a time, keeping one eye open, and sometimes with both halves at once. In flight, however, the frigatebirds slept for less than an hour a day in total, compared with more than twelve hours a day on land.

The swift's way of life depends on remarkable efficiency. Its long, narrow wings allow it to glide with little effort, and its small body requires relatively little energy. Young swifts that leave the nest for the first time may not land again until they are old enough to breed, which can be two years or more later. A swift that lives for twenty years, as some do, may fly millions of kilometers in its lifetime.

Swifts have declined in many European countries in recent decades. One reason is the loss of places to nest: traditionally they nested in small holes under the roofs of old buildings, and modern buildings and repairs often leave no space. In response, many towns now fit special nest boxes or bricks with openings designed for swifts. It is a small effort to make room on the ground for a bird that, for most of the year, has no need of the ground at all.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "Europe",
        "European",
        "Africa",
        "Apus",
        "Greek",
        "British",
        "Anders",
        "Hedenström",
        "Lund",
        "University",
        "Sweden",
        "swift's",
      ],
      glossed: [
        "screaming",
        "swifts",
        "swift",
        "narrow-winged",
        "mistaken",
        "swallows",
        "cling",
        "perch",
        "wires",
        "feathers",
        "dusk",
        "loggers",
        "gram",
        "attached",
        "breeding",
        "regular",
        "intervals",
        "downloaded",
        "remarkable",
        "altitudes",
        "dawn",
        "glided",
        "glides",
        "glide",
        "downward",
        "frigatebirds",
        "seabirds",
        "efficiency",
        "lifetime",
        "traditionally",
        "bricks",
        "openings",
        "landed",
        "tens",
        "directly",
        "nested",
        "buildings",
      ],
      questions: [
        [
          ["What did the data loggers show about swifts?", "数据记录器显示了雨燕的什么情况？"],
          ["Some stayed in the air for ten months without landing", "有些雨燕在空中待了十个月都没有落地"],
          [
            ["They slept every night in trees", "它们每晚都在树上睡觉"],
            ["They spent the winter in Sweden", "它们在瑞典过冬"],
          ],
          [
            '"During the ten months between leaving their breeding sites in summer and returning the next spring, some of the birds never landed at all."',
            "从夏天离开繁殖地到第二年春天返回的十个月里，有些鸟根本没有落过地。",
          ],
        ],
        [
          ["Why does the writer describe the study of frigatebirds?", "作者为什么描述关于军舰鸟的研究？"],
          ["To support the idea that birds can sleep while flying", "支持鸟能边飞边睡的观点"],
          [
            ["To show that frigatebirds are related to swifts", "说明军舰鸟与雨燕有亲缘关系"],
            ["To argue that swifts never sleep", "论证雨燕从不睡觉"],
          ],
          [
            '"Evidence from another species supports the idea": frigatebirds "did sleep in flight."',
            "来自另一个物种的证据支持这个观点：军舰鸟确实会在飞行中睡觉。",
          ],
        ],
        [
          ["Why have swifts declined in many European countries?", "为什么雨燕在许多欧洲国家减少了？"],
          ["Modern buildings and repairs leave them fewer places to nest", "现代建筑和维修让它们的筑巢地点变少"],
          [
            ["They are hunted for food", "它们被捕来当食物"],
            ["They have stopped flying to Africa", "它们不再飞往非洲"],
          ],
          [
            '"One reason is the loss of places to nest... modern buildings and repairs often leave no space."',
            "原因之一是失去了筑巢的地方……现代建筑和维修常常不留空间。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-the-machine-that-set-riders-free",
      title: ["The Machine That Set Riders Free", "让骑车人获得自由的机器"],
      body: `The first machine that could be called a bicycle had no pedals. In 1817, Karl Drais, a German inventor in the city of Mannheim, built a wooden frame with two wheels in a line, a seat and a bar for steering. The rider sat on it and pushed against the ground with the feet, rolling forward in long strides. Drais called it a running machine. Some historians have suggested that he was looking for an alternative to the horse after a series of poor harvests had made feeding animals expensive, though this is debated. His machine was briefly fashionable among wealthy young men in Europe and Britain, and was soon forgotten.

Over the next seventy years, inventors tried many ways to make a machine that a rider could drive with the feet alone. In the decade after 1860, makers in France attached pedals directly to the front wheel. Since one turn of the pedals produced one turn of the wheel, the only way to go faster was to make the front wheel larger, and by about 1875 some riders were sitting on top of front wheels well over a meter and a half high, with a tiny wheel behind. These high-wheelers were fast and exciting, but they were also dangerous. A rider who hit a stone could be thrown forward over the handlebars, head first, onto the road. Riding them was a sport for brave, athletic young men, not a means of transport for ordinary people.

The machine that changed this was the safety bicycle. In 1885, the English inventor John Kemp Starley introduced the Rover, which had two wheels of similar size and a chain that connected the pedals to the back wheel. Because the chain allowed the back wheel to turn faster than the pedals, the wheels no longer needed to be huge, and the rider sat low enough to put a foot on the ground. A few years later, the air-filled rubber tire, developed by John Boyd Dunlop in Belfast in 1888, made riding far more comfortable. The basic design of the bicycle has changed remarkably little since.

What followed in the last decade of the century was a bicycle boom in Europe and North America. Factories produced millions of machines, and prices fell until many working people could afford them. For the first time, ordinary people could travel several times faster than walking, at no cost once the machine was bought, and whenever they wished. Workers could live further from factories; young people could visit friends in nearby towns; roads began to improve because cyclists demanded it.

For women, the effect was especially striking. The safety bicycle, unlike the high-wheeler, could be ridden by women, and many seized the opportunity. Riding gave them a freedom of movement that few had known, without needing a horse, a carriage or a male companion. It also challenged ideas about clothing, since long, heavy skirts were difficult and dangerous on a bicycle, and some women began to wear divided skirts or loose trousers, to the alarm of critics. Doctors and writers warned that cycling could harm women's health or encourage improper behavior. Yet the movement continued. In 1896, the American campaigner Susan B. Anthony told a newspaper that she thought the bicycle had done more to free women than anything else in the world, and that she rejoiced every time she saw a woman ride by.

The bicycle boom faded in the early twentieth century as the motor car arrived, though in many countries the bicycle remained the main means of transport for working people for decades. Today, it is returning to the cities of wealthy countries as people look for ways to travel that are cheap, healthy and clean.

The history of the bicycle shows that a machine's importance often depends less on its invention than on the moment it becomes safe, cheap and simple enough for everyone. Drais built a vehicle; Starley and the factories that followed him built a revolution.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "Karl",
        "Drais",
        "German",
        "Mannheim",
        "Europe",
        "Britain",
        "France",
        "English",
        "John",
        "Kemp",
        "Starley",
        "Rover",
        "Boyd",
        "Dunlop",
        "Belfast",
        "North",
        "America",
        "American",
        "Susan",
        "B",
        "Anthony",
        "machine's",
        "women's",
      ],
      glossed: [
        "bicycle",
        "bicycles",
        "steering",
        "strides",
        "historians",
        "alternative",
        "harvests",
        "debated",
        "briefly",
        "fashionable",
        "wealthy",
        "attached",
        "directly",
        "high-wheeler",
        "high-wheelers",
        "handlebars",
        "athletic",
        "transport",
        "air-filled",
        "tire",
        "remarkably",
        "boom",
        "cyclists",
        "cycling",
        "striking",
        "seized",
        "carriage",
        "companion",
        "challenged",
        "divided",
        "alarm",
        "improper",
        "campaigner",
        "rejoiced",
        "faded",
        "vehicle",
        "revolution",
        "frame",
        "rider",
        "makers",
        "riders",
        "demanded",
        "unlike",
        "importance",
      ],
      questions: [
        [
          ["Why were high-wheelers built with such large front wheels?", "为什么高轮自行车的前轮做得那么大？"],
          [
            "Because the pedals turned the front wheel directly, so a bigger wheel meant more speed",
            "因为踏板直接带动前轮，轮子越大速度越快",
          ],
          [
            ["Because large wheels were safer on stones", "因为大轮子在石头上更安全"],
            ["Because they were easier for women to ride", "因为女性骑起来更容易"],
          ],
          [
            '"Since one turn of the pedals produced one turn of the wheel, the only way to go faster was to make the front wheel larger."',
            "由于踏板转一圈，轮子就转一圈，要骑得更快，唯一的办法就是把前轮做大。",
          ],
        ],
        [
          ["What made the safety bicycle safer than the high-wheeler?", "安全自行车为什么比高轮自行车更安全？"],
          ["A chain to the back wheel allowed small wheels, so the rider sat low", "连到后轮的链条让轮子可以很小，骑车人坐得低"],
          [
            ["It had no pedals", "它没有踏板"],
            ["It was made of wood", "它是木头做的"],
          ],
          [
            '"Because the chain allowed the back wheel to turn faster than the pedals, the wheels no longer needed to be huge, and the rider sat low enough to put a foot on the ground."',
            "由于链条让后轮比踏板转得快，轮子不必再很大，骑车人坐得足够低，脚能着地。",
          ],
        ],
        [
          ["What contrast does the writer draw in the final sentence?", "作者在最后一句作了什么对比？"],
          [
            "Inventing a vehicle is different from making it safe and cheap enough to change society",
            "发明一种交通工具，与让它安全便宜到能改变社会，是两回事",
          ],
          [
            ["Drais was a better inventor than Starley", "德莱斯是比斯塔利更好的发明家"],
            ["Bicycles are better than cars", "自行车比汽车好"],
          ],
          [
            '"Drais built a vehicle; Starley and the factories that followed him built a revolution."',
            "德莱斯造出了一种交通工具；斯塔利和追随他的工厂造就了一场革命。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-on-the-tips-of-the-toes",
      title: ["On the Tips of the Toes", "在脚尖上"],
      body: `On 12 March 1832, at the Paris Opera, the dancer Marie Taglioni appeared in the title role of a new ballet, La Sylphide. She played a sylph, a spirit of the air who falls in love with a young Scottish farmer, and to make the audience believe that she was weightless, she rose at moments onto the very tips of her toes and seemed to float across the stage. The effect was sensational. Taglioni became one of the most celebrated performers in Europe, and the ballet helped to establish the ideal of the female dancer as light, graceful and almost unearthly, an ideal that has shaped classical ballet ever since.

Taglioni was not the first dancer to rise onto her toes. In the early nineteenth century, several dancers had experimented with it, sometimes with the help of wires that lifted them from above. But she was the first to make it part of the expression of a role rather than a trick to impress the audience. Her father, Filippo Taglioni, who choreographed La Sylphide, had trained her for years with an extremely demanding routine, and her strength and control allowed her to make difficult movements look effortless.

What is perhaps most surprising is how little her shoes did to help her. Taglioni danced in soft satin slippers, much like ordinary indoor shoes, with some extra stitching at the tip and along the sides to keep their shape. They gave almost no support. She could balance on her toes only briefly, and only because her feet and ankles were exceptionally strong.

The shoes changed gradually over the following decades. By the end of the nineteenth century, dancers in Italy were wearing shoes with a firmer tip and a stiffer sole, which allowed them to hold positions on their toes for much longer and to perform turns that would have been impossible before. In 1893, the Italian dancer Pierina Legnani astonished audiences in St Petersburg by performing thirty-two fast turns on one leg in a row, a feat that became a famous test of skill. The modern pointe shoe, as it is now called, has a hard box at the tip made of layers of fabric, paper and glue, and a stiff strip along the sole. Professional dancers may wear out a pair in a single performance, and many prepare each new pair by hand, bending, cutting and sewing it to fit their own feet.

Even with these shoes, dancing on the toes places great demands on the body. The whole weight of the dancer rests on a very small area, and the bones, muscles and tendons of the feet and ankles must be strong enough to control it. For this reason, teachers generally do not allow young students to begin pointe work until they have trained for several years and their bones have developed sufficiently, often around the age of eleven or twelve, and only after checking their strength and technique. Dancers who start too early risk injury.

There is a paradox at the heart of pointe work. Its purpose is to create an impression of lightness, of a body that hardly touches the ground; its reality is years of hard physical training, sore feet and careful preparation. The audience is meant to see the first and not the second. In this sense, Taglioni's achievement was not only physical but artistic: she understood that the effort had to disappear so that the illusion could appear.

Today, pointe work is still associated above all with female dancers in classical ballet, although male dancers sometimes perform on pointe as well, and some modern choreographers have used it in new ways. Nearly two centuries after La Sylphide, a dancer rising onto her toes still carries with her the image that Taglioni created on that night in Paris.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "March",
        "Paris",
        "Opera",
        "Marie",
        "Taglioni",
        "Taglioni's",
        "La",
        "Sylphide",
        "Scottish",
        "Europe",
        "Filippo",
        "Italy",
        "Italian",
        "Pierina",
        "Legnani",
        "St",
        "Petersburg",
      ],
      glossed: [
        "dancer",
        "dancers",
        "sylph",
        "weightless",
        "float",
        "sensational",
        "celebrated",
        "performers",
        "graceful",
        "unearthly",
        "shaped",
        "classical",
        "wires",
        "choreographed",
        "choreographers",
        "extremely",
        "demanding",
        "routine",
        "effortless",
        "slippers",
        "indoor",
        "stitching",
        "briefly",
        "ankles",
        "exceptionally",
        "firmer",
        "stiffer",
        "stiff",
        "sole",
        "astonished",
        "feat",
        "pointe",
        "fabric",
        "strip",
        "professional",
        "tendons",
        "generally",
        "sufficiently",
        "injury",
        "paradox",
        "lightness",
        "sore",
        "illusion",
        "experimented",
        "trained",
        "surprising",
        "preparation",
        "associated",
      ],
      questions: [
        [
          ["What made Taglioni different from earlier dancers who rose onto their toes?", "塔里奥尼与以前用脚尖站立的舞者有什么不同？"],
          ["She made it part of expressing a role rather than a trick", "她把它变成表现角色的一部分，而不是一种把戏"],
          [
            ["She was the first ever to stand on her toes", "她是有史以来第一个用脚尖站立的人"],
            ["She used wires to lift herself", "她用钢丝把自己吊起来"],
          ],
          [
            '"She was the first to make it part of the expression of a role rather than a trick to impress the audience."',
            "她是第一个把它变成表现角色的一部分、而不是取悦观众的把戏的人。",
          ],
        ],
        [
          ["How could Taglioni balance on her toes in soft satin slippers?", "塔里奥尼穿着软缎鞋怎么能用脚尖保持平衡？"],
          ["Her feet and ankles were exceptionally strong", "她的脚和脚踝格外有力"],
          [
            ["Her shoes had a hard box at the tip", "她的鞋尖有一个硬盒"],
            ["The stage was specially designed", "舞台是特别设计的"],
          ],
          [
            '"She could balance on her toes only briefly, and only because her feet and ankles were exceptionally strong."',
            "她只能短暂地用脚尖保持平衡，而且只是因为她的脚和脚踝格外有力。",
          ],
        ],
        [
          ["What paradox does the writer describe in the sixth paragraph?", "作者在第六段描述了什么悖论？"],
          ["Pointe work looks light and effortless but depends on hard physical training", "足尖舞看起来轻盈不费力，却依赖艰苦的体能训练"],
          [
            ["Ballet shoes are expensive but last a long time", "芭蕾舞鞋很贵但很耐穿"],
            ["Male dancers are lighter than female dancers", "男舞者比女舞者更轻"],
          ],
          [
            '"Its purpose is to create an impression of lightness... its reality is years of hard physical training, sore feet and careful preparation."',
            "它的目的是营造轻盈的印象……它的现实却是多年艰苦的体能训练、酸痛的双脚和细致的准备。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-why-birds-fly-in-a-v",
      title: ["Why Birds Fly in a V", "鸟儿为什么排成人字飞"],
      body: `Anyone who has watched geese or cranes migrating has seen them flying in a V or in a long, slanting line. For more than a century, scientists suspected that the shape helped the birds to save energy. The idea came from the study of aircraft. As a wing moves through the air, it pushes air down behind it, but near the tips of the wing, air also curls upward and around. A bird flying just behind and to the side of another, in exactly the right place, could use this rising air to gain some lift for free, in the same way that a glider rises on a current of warm air. Calculations suggested that a flock in formation could fly considerably further than a single bird using the same energy.

Testing the idea with wild birds, however, was extremely difficult. It was impossible to follow a flock closely enough to measure how each bird moved, and the precise position and timing that the theory required seemed beyond the ability of a bird, which cannot see the air. Some scientists doubted that birds could do it at all. Evidence was indirect: in a study published in 2001, French researchers found that pelicans flying in formation had lower heart rates than pelicans flying alone, which suggested that they were working less hard, but it did not show exactly how.

The opportunity for a direct test came from a project in Austria to bring back the northern bald ibis, a large, dark bird with a long curved beak that had disappeared from central Europe centuries earlier and is now rare in the wild. Because young birds raised in captivity did not know where to migrate, the project taught them by flying in front of them in a very light aircraft, leading them from Austria across the Alps to their winter home in Italy. The birds followed the aircraft as if it were a parent, and their flight could be studied in detail.

In a study published in 2014, a team led by Steven Portugal of the Royal Veterinary College in Britain attached small devices to fourteen of these birds, recording each bird's position and every beat of its wings many times a second. The results were remarkable. The birds tended to fly in the positions that theory predicted would give them the most lift from the bird in front. More surprisingly, they adjusted the timing of their wing beats. When flying in the V, a bird beat its wings in step with the bird ahead, so that its wing tips followed the path of the rising air. When a bird flew directly behind another, where the air is pushed downward, it beat its wings in the opposite rhythm, apparently to reduce the effect of the falling air.

How the birds achieve this is not fully understood. They may feel changes in the air through their feathers, or watch the movements of the bird in front, or both. Whatever the method, it seems to be learned, at least in part, through experience of flying with others.

A further question was why any bird would agree to fly at the front, where it gains no benefit. A later study of the same ibises found that the birds took turns. Pairs of birds traded places, each spending roughly as much time in the leading position as it spent benefiting from the other, a kind of fair exchange that researchers had predicted but rarely observed so clearly in animals.

The study of formation flight has practical interest. Airlines and aircraft makers have tested whether large planes could save fuel by flying in formation, one behind and to the side of another, as the birds do. Early tests suggest that savings are possible, although the safety and organization of such flights raise many questions. Once again, engineers who first used the study of wings to understand birds are now turning to birds to improve their wings.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "French",
        "Austria",
        "Alps",
        "Italy",
        "Europe",
        "Steven",
        "Portugal",
        "Royal",
        "Veterinary",
        "College",
        "Britain",
        "bird's",
        "V",
      ],
      glossed: [
        "cranes",
        "migrating",
        "migrate",
        "slanting",
        "curls",
        "upward",
        "glider",
        "calculations",
        "flock",
        "considerably",
        "extremely",
        "closely",
        "precise",
        "doubted",
        "indirect",
        "pelicans",
        "bald",
        "ibis",
        "ibises",
        "curved",
        "beak",
        "captivity",
        "attached",
        "remarkable",
        "surprisingly",
        "adjusted",
        "directly",
        "downward",
        "rhythm",
        "fully",
        "feathers",
        "traded",
        "roughly",
        "benefiting",
        "airlines",
        "makers",
        "fuel",
        "testing",
        "tested",
      ],
      questions: [
        [
          ["According to theory, how could a bird gain lift from the bird in front?", "按照理论，鸟怎样从前面的鸟那里获得升力？"],
          ["By flying in the rising air that curls up near the other bird's wing tips", "在另一只鸟翼尖附近向上卷起的气流中飞行"],
          [
            ["By flying directly behind it", "紧跟在它正后方飞"],
            ["By holding onto its feet", "抓住它的脚"],
          ],
          [
            '"Near the tips of the wing, air also curls upward and around. A bird flying just behind and to the side of another... could use this rising air."',
            "在翼尖附近，空气还会向上并向四周卷起。一只在另一只鸟侧后方飞行的鸟可以利用这股上升的气流。",
          ],
        ],
        [
          ["Why did the ibis project make a direct test possible?", "为什么朱鹮项目让直接验证成为可能？"],
          [
            "The young birds followed a light aircraft, so their flight could be studied in detail",
            "幼鸟跟着轻型飞机飞，可以对它们的飞行进行详细研究",
          ],
          [
            ["The birds were kept in a laboratory", "这些鸟被养在实验室里"],
            ["The birds flew alone", "这些鸟独自飞行"],
          ],
          [
            '"The birds followed the aircraft as if it were a parent, and their flight could be studied in detail."',
            "这些鸟把飞机当作父母一样跟着飞，它们的飞行可以被详细研究。",
          ],
        ],
        [
          ["What problem does the sixth paragraph answer?", "第六段回答了什么问题？"],
          ["Why any bird would fly at the front, where it gains no benefit", "为什么会有鸟愿意飞在得不到好处的最前面"],
          [
            ["How the birds find their way to Italy", "这些鸟怎样找到去意大利的路"],
            ["Why the ibis disappeared from Europe", "朱鹮为什么从欧洲消失"],
          ],
          [
            '"A further question was why any bird would agree to fly at the front... the birds took turns."',
            "另一个问题是，为什么会有鸟愿意飞在最前面……原来这些鸟轮流领飞。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-when-walking-was-a-sport",
      title: ["When Walking Was a Sport", "当步行是一项运动"],
      body: `In the autumn of 1867, a young American named Edward Payson Weston set out to walk from Portland, Maine, to Chicago, a distance of more than two thousand kilometers, in less than thirty days. Newspapers followed his progress closely, and crowds gathered in the towns along his route to watch him pass, sometimes walking beside him for a few miles. He arrived in Chicago in just under twenty-six days. He did not quite meet every condition of the wager attached to the walk, but that hardly mattered. Weston had become famous, and walking, of all things, had become a sport that people would pay to watch.

Long-distance walking contests, known as pedestrianism, already had a history in Britain, but in the years that followed Weston's walk they became a popular entertainment on both sides of the Atlantic. The most famous events were six-day races held indoors, on small tracks in large halls, in which competitors walked, and later ran, as many laps as they could between Monday morning and Saturday night. Racing on Sundays was generally not allowed. Competitors slept for only a few hours a night, often in small tents beside the track, and ate while moving. The leaders covered more than eight hundred kilometers in the six days.

These races drew enormous crowds. Spectators paid to enter, bands played, and people of every class came to watch, cheer and bet on the outcome. In 1878, a British sportsman, Sir John Astley, offered a valuable belt as a prize for the champion of long-distance walking, and the races for it, held in London and New York, attracted tens of thousands of spectators. The winners could earn large sums of money, far more than most workers earned in years, and several became celebrities. The walkers included immigrants and working men, and in some cases Black competitors, such as Frank Hart, a young immigrant from Haiti, who set a record in New York in 1880, at a time when they were excluded from many other sports.

Pedestrianism also had a darker side. The contests were exhausting, and some competitors finished them in a state of collapse. There were accusations of cheating, and the betting around the races sometimes led to disputes. Some critics regarded the whole business as a cruel spectacle.

The craze faded during the following decade. Part of the reason was the arrival of the safety bicycle, which offered a faster and more exciting kind of endurance racing, and audiences moved on. Running and walking events became part of amateur athletics, with organized rules, and the professional walking matches declined.

Weston himself continued to walk. In 1909, at the age of seventy, he walked from New York to San Francisco, a distance of more than six thousand kilometers, and, unhappy with his time, walked back the following year in fewer days. He promoted walking as a way to stay healthy, at a time when many people were beginning to travel by machine.

The story of pedestrianism is a reminder that what counts as entertainment changes with its time. For a few decades, people paid to watch others do something that almost everyone could do, but few could do for so long. Today, ultramarathons and long-distance walks attract many participants, though few spectators, and the idea of filling a hall to watch people walk in circles for six days seems strange. Yet the same interest lies behind modern endurance sports: the fascination of watching ordinary human abilities pushed to their limits.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "American",
        "Edward",
        "Payson",
        "Weston",
        "Weston's",
        "Portland",
        "Maine",
        "Chicago",
        "Britain",
        "British",
        "Atlantic",
        "Monday",
        "Saturday",
        "Sundays",
        "Sir",
        "John",
        "Astley",
        "London",
        "New",
        "York",
        "Black",
        "Frank",
        "Hart",
        "Haiti",
        "San",
        "Francisco",
      ],
      glossed: [
        "named",
        "closely",
        "route",
        "wager",
        "attached",
        "long-distance",
        "contests",
        "pedestrianism",
        "entertainment",
        "indoors",
        "competitors",
        "laps",
        "racing",
        "generally",
        "spectators",
        "outcome",
        "sportsman",
        "champion",
        "attracted",
        "tens",
        "celebrities",
        "walkers",
        "immigrants",
        "immigrant",
        "excluded",
        "exhausting",
        "collapse",
        "accusations",
        "cheating",
        "betting",
        "disputes",
        "cruel",
        "spectacle",
        "craze",
        "faded",
        "endurance",
        "amateur",
        "athletics",
        "professional",
        "fewer",
        "promoted",
        "ultramarathons",
        "participants",
        "fascination",
        "six-day",
        "bicycle",
        "unhappy",
      ],
      questions: [
        [
          ["What happened as a result of Weston's walk to Chicago?", "韦斯顿走到芝加哥带来了什么结果？"],
          ["Walking became a sport that people would pay to watch", "步行变成了人们愿意花钱观看的运动"],
          [
            ["Walking races were banned", "步行比赛被禁止了"],
            ["Weston lost all his money", "韦斯顿输光了所有的钱"],
          ],
          [
            '"Weston had become famous, and walking, of all things, had become a sport that people would pay to watch."',
            "韦斯顿出了名，而步行——偏偏是步行——成了人们愿意花钱观看的运动。",
          ],
        ],
        [
          [
            "What can be inferred about why Black competitors such as Frank Hart are mentioned?",
            "提到弗兰克·哈特这样的黑人选手，可以推断出什么？",
          ],
          ["Pedestrianism offered chances to people excluded from other sports", "长距离竞走为被其他运动排斥的人提供了机会"],
          [
            ["Only Black athletes could win the races", "只有黑人运动员能赢得比赛"],
            ["Frank Hart invented the six-day race", "弗兰克·哈特发明了六日赛"],
          ],
          [
            'Competitors included Frank Hart, "at a time when they were excluded from many other sports."',
            "选手中有弗兰克·哈特，而当时他们被许多其他运动排斥在外。",
          ],
        ],
        [
          ["Why did pedestrianism decline?", "长距离竞走为什么衰落了？"],
          [
            "The bicycle offered more exciting racing, and walking became organized amateur athletics",
            "自行车提供了更刺激的比赛，步行成了有组织的业余田径",
          ],
          [
            ["People stopped being interested in sport", "人们不再对运动感兴趣"],
            ["The government banned it", "政府禁止了它"],
          ],
          [
            '"Part of the reason was the arrival of the safety bicycle, which offered a faster and more exciting kind of endurance racing."',
            "部分原因是安全自行车的出现，它提供了一种更快、更刺激的耐力比赛。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-how-a-falling-cat-turns-over",
      title: ["How a Falling Cat Turns Over", "下落的猫怎样翻身"],
      body: `It is widely known that a cat dropped upside down will usually turn over in the air and land on its feet. What is less widely known is that, for a long time, this simple fact puzzled some of the best scientists in Europe, because it seemed to break a basic law of physics.

The puzzle appeared in 1894, when the French scientist Étienne-Jules Marey presented a series of photographs to the Academy of Sciences in Paris. Marey had developed a camera that could take many pictures in rapid order, and he used it to study the movement of people and animals. One of his sequences showed a cat being dropped from a height of a meter or so, upside down. Within a fraction of a second, without touching anything, the cat turned itself over and landed safely. Some members of the Academy found this troubling. According to the laws of mechanics, a body that is not spinning when it starts to fall, and that has nothing to push against, cannot begin to rotate by itself. An ice skater can spin faster by pulling in the arms, but only if the skater was already spinning. How, then, could a cat that was not turning at all when it was released manage to turn over completely?

The answer is that the cat does not turn as a single solid body. It bends in the middle and moves the front and back halves of its body separately. First, the cat pulls in its front legs and stretches out its back legs. With its front legs tucked close to the body, the front half is easier to rotate, and it turns a long way, while the back half, with its legs extended, turns only a little in the opposite direction. Then the cat reverses the pattern: it stretches out its front legs and pulls in its back legs, so that now the back half turns easily and catches up with the front. The rotations in opposite directions balance each other, so the total amount of spin remains zero, as the law requires, yet the cat ends up facing the ground. A flexible spine, with no fixed collarbone, makes this possible.

Over the following century, physicists, engineers and biologists returned to the problem many times, proposing more detailed models of how the cat bends and twists. In 1969, two researchers at Stanford University published a mathematical model that treated the cat as two connected cylinders, and it reproduced the movement closely. Interest was not only academic. In the early years of space travel, researchers in the United States filmed cats and people in weightless conditions to understand how astronauts might turn their bodies when floating with nothing to push against, and later studies have used the same ideas to design robots that can turn themselves over in the air.

The cat's ability depends on more than its body. It relies on a balance organ in the inner ear that senses which way is up, and on its eyes, which help it to judge its position. Kittens begin to show the turning movement at about three to four weeks of age and usually perform it well by about seven weeks. The movement is fast: in good conditions, a cat can complete it in a fraction of a second, falling less than a meter.

None of this means that falls are safe for cats. Turning over helps a cat to land on its feet, but it does not prevent injury from a serious fall, and veterinarians regularly treat cats that have fallen from windows and balconies. Owners are advised to keep windows screened.

The falling cat is a good example of how an ordinary observation can lead to deep questions. People had watched cats land on their feet for thousands of years without wondering how they did it. It took a camera to slow the movement down, and a law of physics to make it seem impossible, before anyone realized that there was a puzzle there at all.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "Europe",
        "French",
        "Étienne-Jules",
        "Marey",
        "Academy",
        "Sciences",
        "Paris",
        "Stanford",
        "University",
        "United",
        "States",
        "cat's",
      ],
      glossed: [
        "widely",
        "puzzled",
        "presented",
        "photographs",
        "rapid",
        "sequences",
        "fraction",
        "troubling",
        "mechanics",
        "spinning",
        "rotate",
        "skater",
        "spin",
        "released",
        "separately",
        "tucked",
        "extended",
        "reverses",
        "rotations",
        "flexible",
        "collarbone",
        "physicists",
        "biologists",
        "twists",
        "mathematical",
        "cylinders",
        "reproduced",
        "closely",
        "academic",
        "filmed",
        "weightless",
        "astronauts",
        "floating",
        "robots",
        "senses",
        "kittens",
        "injury",
        "veterinarians",
        "regularly",
        "balconies",
        "screened",
        "upside",
        "landed",
        "safely",
        "facing",
      ],
      questions: [
        [
          ["Why did Marey's photographs trouble some scientists?", "为什么马雷的照片让一些科学家感到困惑？"],
          ["A body that is not spinning should not be able to start rotating by itself", "一个不在旋转的物体不应该能自己开始转动"],
          [
            ["The cat was injured in the fall", "猫在下落中受了伤"],
            ["The camera was not accurate", "相机不准确"],
          ],
          [
            '"A body that is not spinning when it starts to fall, and that has nothing to push against, cannot begin to rotate by itself."',
            "一个开始下落时不在旋转、又没有任何东西可以借力的物体，不能自己开始转动。",
          ],
        ],
        [
          ["How does the cat turn over without breaking the law of physics?", "猫怎样在不违反物理定律的情况下翻身？"],
          [
            "It turns its front and back halves in opposite directions, so the total spin stays zero",
            "它让身体前后两半朝相反方向转动，所以总的旋转量仍为零",
          ],
          [
            ["It pushes against the air with its tail", "它用尾巴推空气"],
            ["It was already spinning when it was dropped", "它被放下时已经在旋转"],
          ],
          [
            '"The rotations in opposite directions balance each other, so the total amount of spin remains zero, as the law requires."',
            "朝相反方向的转动互相抵消，所以总的旋转量仍为零，正如定律所要求的。",
          ],
        ],
        [
          ["Why does the writer include the paragraph about falls not being safe?", "作者为什么写了下落并不安全的那一段？"],
          ["To prevent readers from concluding that cats cannot be hurt by falling", "防止读者得出猫摔不伤的结论"],
          [
            ["To argue that cats should be kept indoors always", "主张猫应该一直关在室内"],
            ["To explain how veterinarians study physics", "解释兽医怎样研究物理"],
          ],
          [
            '"None of this means that falls are safe for cats... it does not prevent injury from a serious fall."',
            "这一切并不意味着下落对猫是安全的……它不能防止严重下落造成的伤害。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-action-the-stairs-that-move",
      title: ["The Stairs That Move", "会动的楼梯"],
      body: `In 1896, visitors to Coney Island, the seaside amusement area in New York, could take an unusual ride. An inventor named Jesse Reno had built a moving slope, a kind of sloping belt that carried passengers up at a gentle angle, and thousands of people tried it in its first weeks, mostly for fun. Within a few years, other inventors were developing moving stairs for practical use, and in 1900, at the great international exhibition in Paris, the Otis Elevator Company won a prize for a moving staircase designed by Charles Seeberger. Seeberger had invented a name for it, combining the Latin word for steps with the word elevator: the escalator.

The new machines made some people nervous. In 1898, the Harrods department store in London installed a moving slope between two floors, and according to the store's own history, staff waited at the top with drinks and smelling salts for customers who felt faint after the ride. Moving stairs were installed in department stores because they encouraged customers to move between floors, and the more floors customers visited, the more they were likely to buy.

Escalators soon spread to railway stations. In 1911, the London Underground opened its first escalator, at Earl's Court station. A popular story claims that a man with a wooden leg was employed to ride it up and down all day to show nervous travelers that it was safe, though there is little evidence that this really happened. Today, the Underground has hundreds of escalators, and some of them are among the longest in Europe.

The name itself had an unusual history. For decades, Escalator was a trademark belonging to the Otis company, and other makers had to call their machines something else. But the word became so common in everyday speech that, in 1950, the United States Patent Office decided that it had become an ordinary word for any moving staircase, and Otis lost the right to control it. The same fate has befallen other brand names that became too successful, such as aspirin in the United States, a reminder that a company's greatest success can cost it ownership of its own name.

Escalators also produced their own etiquette. In London, the rule that people should stand on the right and walk on the left became so familiar that breaking it could provoke an angry reaction. Many cities have similar customs. The rule seems efficient: those in a hurry can walk past, while those who prefer to stand are not disturbed. Yet in 2015 and 2016, the operator of the London Underground tested whether the rule actually helped. At Holborn station, which has very long escalators, staff asked passengers to stand on both sides during busy periods. The results surprised many people. Because few passengers are willing to walk up a very long escalator, the walking side was often half empty, while long queues formed for the standing side. When everyone stood, more people could be carried in the same time, and the queues at the bottom became shorter, by about a third according to the operator's figures.

The result applied mainly to tall escalators at busy times; on short escalators, where more people are willing to walk, the advantage was smaller. Passengers' habits proved hard to change, and when the trial ended, most people went back to walking on the left. The experiment nevertheless showed something interesting about crowds: a rule that makes each individual journey faster can make the whole system slower.

More than a century after Reno's ride at Coney Island, escalators carry millions of people every day in stations, airports and shopping centers around the world. They are so ordinary that most people step onto them without thinking, a sign of how completely a machine that once required smelling salts has become part of the background of daily life.`,
      grammar: ["parallelism-and-antithesis"],
      names: [
        "Coney",
        "Island",
        "New",
        "York",
        "Jesse",
        "Reno",
        "Reno's",
        "Paris",
        "Otis",
        "Elevator",
        "Company",
        "Charles",
        "Seeberger",
        "Latin",
        "Escalator",
        "Harrods",
        "London",
        "Underground",
        "Earl's",
        "Court",
        "Europe",
        "United",
        "States",
        "Patent",
        "Office",
        "Holborn",
        "store's",
        "company's",
        "operator's",
        "Passengers'",
      ],
      glossed: [
        "amusement",
        "named",
        "slope",
        "sloping",
        "staircase",
        "exhibition",
        "escalator",
        "escalators",
        "installed",
        "smelling",
        "salts",
        "faint",
        "railway",
        "travelers",
        "trademark",
        "makers",
        "fate",
        "befallen",
        "brand",
        "aspirin",
        "ownership",
        "etiquette",
        "provoke",
        "efficient",
        "disturbed",
        "operator",
        "tested",
        "queues",
        "advantage",
        "nevertheless",
        "seaside",
        "willing",
        "formed",
      ],
      questions: [
        [
          ["Why did department stores install moving stairs?", "百货商店为什么安装自动扶梯？"],
          ["They encouraged customers to visit more floors and so buy more", "它们鼓励顾客逛更多楼层，从而买更多东西"],
          [
            ["Because the law required it", "因为法律要求"],
            ["Because customers could not climb stairs", "因为顾客爬不了楼梯"],
          ],
          [
            '"They encouraged customers to move between floors, and the more floors customers visited, the more they were likely to buy."',
            "它们鼓励顾客在楼层之间走动，顾客逛的楼层越多，就可能买得越多。",
          ],
        ],
        [
          ["Why did Otis lose control of the word escalator?", "奥的斯为什么失去了对“escalator”一词的控制权？"],
          ["The word had become an ordinary word for any moving staircase", "这个词已经变成了指任何自动扶梯的普通词"],
          [
            ["Otis stopped making escalators", "奥的斯不再生产自动扶梯"],
            ["Another company invented the escalator first", "另一家公司先发明了自动扶梯"],
          ],
          [
            '"The United States Patent Office decided that it had become an ordinary word for any moving staircase."',
            "美国专利局裁定它已经变成了指任何自动扶梯的普通词。",
          ],
        ],
        [
          ["What general lesson does the writer draw from the Holborn trial?", "作者从霍尔本的试验中得出了什么普遍结论？"],
          ["A rule that speeds up each individual can slow down the whole system", "一条让每个人更快的规则可能让整个系统变慢"],
          [
            ["People always obey new rules", "人们总是遵守新规则"],
            ["Walking on escalators is dangerous", "在自动扶梯上行走很危险"],
          ],
          [
            '"A rule that makes each individual journey faster can make the whole system slower."',
            "一条让每个人的行程更快的规则，可能让整个系统变慢。",
          ],
        ],
      ],
    }),
  ],
};
