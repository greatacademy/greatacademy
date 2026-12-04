// C1 words of times and routines: the times of the day and the year and the trips that fill them, and the
// customs and rules of school life (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md;
// every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const times = vocabularyTopic({
  id: "c1-words-times-and-routines-1",
  title: t("Times and routines, 1", "时间与日常（一）"),
  summary: t(
    "Times and trips: daytime, dawn, hourly and seasonal; fortnightly, rush hour and last-minute; long-distance, outing and walkabout.",
    "时间与出行：白天、黎明、每小时的和季节性的；每两周的、高峰时段和最后一刻的；长途的、出游和巡游。",
  ),
  intro: t(
    "The **daytime** is the time when it is light, and **dawn** is the time when the sun comes up. An **hourly** bus comes every hour, and **seasonal** work is done only at one time of the year. A **fortnightly** meeting happens every two weeks. **Rush hour** is the busy time when people travel to and from work, and a **last-minute** change is made just before something happens. A **long-distance** runner runs very far. An **outing** is a short trip for pleasure, and a **walkabout** is a walk among a crowd by a famous person, or, in Australia, a long journey on foot.",
    "**daytime**（白天）是天亮的时候，**dawn**（黎明）是太阳升起的时候。**hourly**（每小时的）公交车每小时一班，**seasonal**（季节性的）工作只在一年中的某个时候做。**fortnightly**（每两周的）会议两周开一次。**rush hour**（高峰时段）是人们上下班的繁忙时间，**last-minute**（最后一刻的）变动是在事情发生前不久做出的。**long-distance**（长距离的）跑者跑得很远。**outing**（出游）是为了消遣的短途旅行，**walkabout**（巡游；徒步远行）是名人在人群中走动，在澳大利亚也指长途徒步旅行。",
  ),
  prerequisites: ["c1-words-town-and-travel-2"],
  words: [
    word(
      "daytime",
      "the time of day when it is light",
      "白天；日间",
      "Owls sleep in the {daytime} and hunt at night.|midnight bedtime | The streets are busy in the {daytime} but quiet at night.|midnight bedtime | Please call me at my {daytime} number.|midnight bedtime",
      "nighttime daydream",
    ),
    word(
      "dawn dawns dawned",
      "the time when the sun comes up; to begin, or to become clear",
      "黎明；开始；（逐渐）明白",
      "Farmers get up at {dawn} to milk the cows.|dusk midnight | We walked through the night and reached the top just before {dawn}.|dusk sunset | It slowly {dawned} on me that I had lost my keys.|faded hid",
      "down yawn",
    ),
    word(
      "hourly",
      "happening every hour; paid by the hour",
      "每小时的；按小时计的",
      "There is an {hourly} bus to the airport.|yearly monthly | The nurse checks the patient's temperature {hourly}.|yearly monthly | Her {hourly} pay went up from twelve to fifteen dollars an hour.|yearly monthly",
      "hourglass horribly",
    ),
    word(
      "seasonal seasonally",
      "happening or needed only at a particular time of the year",
      "季节性的",
      "Strawberry picking is {seasonal} work in early summer.|permanent daily | The shop hires {seasonal} workers before Christmas.|permanent daily | Many birds make {seasonal} journeys south for the winter.|permanent daily",
      "seasoning reasonable",
    ),
    word(
      "fortnightly",
      "happening every two weeks",
      "每两周的；两周一次地",
      "The club holds {fortnightly} meetings on a Monday.|hourly yearly | Our magazine comes out {fortnightly}, twice a month.|hourly yearly | She is paid {fortnightly}, every second Friday.|hourly yearly",
      "fortunately forty",
    ),
    word(
      "rush~hour rush~hours",
      "the busy times of day when many people travel to or from work",
      "高峰时段",
      "The trains are packed during {rush hour}.|bedtime midnight | Leave early to avoid the {rush hour} traffic.|bedtime midnight | The roads are empty in the morning before {rush hour}.|bedtime midnight",
      "rush~job happy~hour",
    ),
    word(
      "last-minute",
      "done or happening at the latest possible time",
      "最后一刻的；紧要关头的",
      "We made a few {last-minute} changes to the speech.|long-term early-bird | He bought a {last-minute} ticket just before the train left.|long-term early-bird | {Last-minute} shoppers filled the stores on Christmas Eve.|Long-term Early-bird",
      "last-ditch minute",
    ),
    word(
      "long-distance",
      "traveling or reaching between places that are far apart",
      "长途的；长距离的",
      "She is a {long-distance} runner who trains every morning.|short-term part-time | I made a {long-distance} call to my uncle in Canada.|short-term part-time | {Long-distance} trucks drive across the whole country.|Short-term Part-time",
      "long-lasting distant",
    ),
    word(
      "outing outings",
      "a short trip for pleasure, often by a group",
      "出游；远足",
      "The class went on an {outing} to the zoo.|exam errand | Our family {outing} to the beach was great fun.|exam errand | The old people's home organizes weekly {outings} to the park.|exams errands",
      "outfit outcome",
    ),
    word(
      "walkabout walkabouts",
      "a walk among a crowd by a famous person; in Australia, a long journey on foot through the outback",
      "（名人的）巡游；（澳大利亚）徒步远行",
      "The queen went on a {walkabout} and shook hands with the crowd.|speech nap | The president's {walkabout} through the market drew big crowds.|speech nap | In Australia, a {walkabout} is a long journey on foot through the outback.|speech nap",
      "walkout workabout",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "The *daytime* is light, *dawn* is sunrise, *hourly* is every hour, *seasonal* is at one time of year, and *fortnightly* is every two weeks.",
        "*daytime* 是白天，*dawn* 是日出，*hourly* 是每小时，*seasonal* 是一年中的某个时候，*fortnightly* 是每两周。",
      ),
      meaning: t(
        "*Rush hour* is busy travel time, *last-minute* is just before, *long-distance* is far, an *outing* is a short trip, and a *walkabout* is a walk among crowds or a long walk.",
        "*rush hour* 是出行高峰，*last-minute* 是最后一刻，*long-distance* 是长距离，*outing* 是短途出游，*walkabout* 是在人群中走动或长途徒步。",
      ),
      spell: t(
        "*Hourly* has a silent h; *fortnightly* comes from *fortnight*, fourteen nights; *last-minute* and *long-distance* take a hyphen before a noun.",
        "*hourly* 中的 h 不发音；*fortnightly* 来自 *fortnight*，即十四夜；*last-minute* 和 *long-distance* 在名词前要加连字符。",
      ),
    },
    notes: `
      daytime|owls asleep;busy streets;a phone number|the daytime is when it is light; nighttime is when it is dark|daytime 是白天；nighttime 是夜晚|midnight=owls hunt at night, so they don't sleep at midnight=midnight 是午夜;bedtime=streets busy *but quiet at night* means the light part of the day, not when you go to bed=bedtime 是就寝时间|in the daytime · a daytime number|*day* + *time*|*day* 加 *time*
      dawn|milking cows;reaching the top after a night walk;lost keys|dawn is when the sun comes up; dusk is when it goes down|dawn 是黎明；dusk 是黄昏|dusk=farmers get up early, and a night walk ends at sunrise, not sunset=dusk 是黄昏;midnight=you don't get up at midnight to milk cows=midnight 是午夜;sunset=walking *through the night* ends before sunrise, not sunset=sunset 是日落;faded=an idea that becomes clear doesn't fade=fade 是消失;hid=an idea that comes to you isn't hiding=hide 是隐藏|at dawn · it dawned on me|*dawn* rhymes with *lawn*|*dawn* 与 *lawn* 押韵
      hourly|a bus to the airport;a patient's temperature;pay per hour|hourly is every hour; an hourglass measures time with sand|hourly 是每小时的；hourglass 是沙漏|yearly=a bus to the airport once a year would be useless, and a patient needs more than yearly checks=yearly 是每年的;monthly=a nurse checks a patient far more often than monthly=monthly 是每月的|an hourly bus · hourly pay|the h is silent|h 不发音
      seasonal|strawberry picking;workers before Christmas;birds going south|seasonal is at one time of year; seasoning is salt and spices|seasonal 是季节性的；seasoning 是调料|permanent=work in early summer only is not lasting all year=permanent 是永久的;daily=birds don't fly south every day=daily 是每天的|seasonal work · seasonal workers|*season* + *-al*|*season* 加 *-al*
      fortnightly|meetings on a Monday;a magazine twice a month;pay every second Friday|fortnightly is every two weeks; fortunately means luckily|fortnightly 是每两周的；fortunately 是幸运地|hourly=*twice a month* and *every second Friday* aren't every hour=hourly 是每小时的;yearly=twice a month is far more often than once a year=yearly 是每年的|fortnightly meetings · paid fortnightly|*fortnight* + *-ly*|*fortnight* 加 *-ly*
      rush hour|packed trains;traffic to avoid;empty roads before it|rush hour is the busy travel time; happy hour is when drinks are cheap|rush hour 是高峰时段；happy hour 是优惠时段|bedtime=trains aren't packed at bedtime, and *bedtime traffic* isn't a time to avoid=bedtime 是就寝时间;midnight=roads in the morning come long after midnight, and trains aren't packed then=midnight 是午夜|during rush hour · rush hour traffic|two words|两个词
      last-minute|changes to a speech;a ticket before the train left;Christmas Eve shoppers|last-minute is just in time; last-ditch is a final, desperate try|last-minute 是最后一刻的；last-ditch 是孤注一掷的|long-term/Long-term=changes and tickets just before the event are not planned for a long time ahead=long-term 是长期的;early-bird/Early-bird=shopping on Christmas Eve and buying just before the train left aren't early=early-bird 是提早的|a last-minute change · last-minute shoppers|hyphen before a noun|名词前加连字符
      long-distance|a runner training every morning;a call to Canada;trucks across a country|long-distance is far; long-lasting goes on for a long time|long-distance 是长距离的；long-lasting 是持久的|short-term/Short-term=a call to Canada and trucks across the country are about distance, not a short time=short-term 是短期的;part-time=*part-time call* doesn't show it reached far=part-time 是兼职的|a long-distance runner · long-distance calls|hyphen before a noun|名词前加连字符
      outing|the zoo with a class;a family day at the beach;weekly trips to a park|an outing is a short trip; an outfit is a set of clothes|outing 是出游；outfit 是一套衣服|exam/exams=a trip to the zoo is fun, not an exam=exam 是考试;errand/errands=a short job like buying milk isn't a fun family day at the beach=errand 是差事|go on an outing · a family outing|*out* + *-ing*|*out* 加 *-ing*
      walkabout|a queen shaking hands;a president in a market;the Australian outback|a walkabout is a walk among people; a walkout is people leaving in protest|walkabout 是巡游；walkout 是罢工离场|speech=shaking hands with the crowd and walking through a market isn't giving a speech=speech 是演讲;nap=a nap is a short sleep, not walking among crowds=nap 是小睡|go on a walkabout · a royal walkabout|*walk* + *about*|*walk* 加 *about*
    `,
  },
});

const school = vocabularyTopic({
  id: "c1-words-times-and-routines-2",
  title: t("Times and routines, 2", "时间与日常（二）"),
  summary: t(
    "School life: sleepover, prom, dorm and examinee; elective, compulsory and attendance; punctuality, absentee and recess.",
    "学校生活：留宿聚会、毕业舞会、宿舍和考生；选修课、必修的和出勤；守时、缺席者和课间休息。",
  ),
  intro: t(
    "A **sleepover** is a night when children sleep at a friend's house, and a **prom** is a formal dance for students at the end of high school. A **dorm** is a building where students live and sleep, and an **examinee** is a person taking an exam. An **elective** is a subject you choose, and a **compulsory** subject is one you must take. **Attendance** is being present, or the number of people present. **Punctuality** is being on time, an **absentee** is someone who is not there, and **recess** is a break between lessons.",
    "**sleepover**（留宿聚会）是孩子在朋友家过夜，**prom**（毕业舞会）是高中毕业时学生的正式舞会。**dorm**（宿舍）是学生住宿的楼，**examinee**（考生）是参加考试的人。**elective**（选修课）是自己选的科目，**compulsory**（必修的）科目是必须上的。**attendance**（出勤；出席人数）是到场，或到场的人数。**punctuality**（守时）是准时，**absentee**（缺席者）是没有到场的人，**recess**（课间休息）是两节课之间的休息。",
  ),
  prerequisites: ["c1-words-times-and-routines-1"],
  words: [
    word(
      "sleepover sleepovers",
      "a party at which children stay the night at a friend's house",
      "留宿聚会（在朋友家过夜）",
      "Five girls came to my {sleepover} and we watched films all night.|lecture checkup | My mom said I could have a {sleepover} for my birthday.|lecture checkup | At {sleepovers}, we tell stories in our sleeping bags.|lectures checkups",
      "sleepwalk takeover",
    ),
    word(
      "prom proms",
      "a formal dance for students at the end of high school",
      "（高中）毕业舞会",
      "She bought a long dress for the {prom}.|exam recess | He asked her to go to the {prom} with him.|exam recess | The school {prom} was held in a hotel ballroom.|exam recess",
      "promise pram",
    ),
    word(
      "dorm dorms",
      "a large building or room where students live and sleep; short for dormitory",
      "宿舍",
      "First-year students live in the {dorm} on campus.|gym canteen | My {dorm} room is small but cozy.|gym canteen | The {dorms} were quiet during the holidays.|gyms canteens",
      "dome norm",
    ),
    word(
      "examinee examinees",
      "a person who is taking an exam",
      "考生；应试者",
      "Each {examinee} must show an ID card before the test.|examiner absentee | The {examinees} had three hours to answer the questions.|examiners absentees | One {examinee} finished early and left the room.|examiner absentee",
      "examiner examine",
    ),
    word(
      "elective electives",
      "a subject that a student chooses to study; chosen, not required",
      "选修课；选修的",
      "I chose art as my {elective} this year.|recess attendance | {Elective} courses, which students choose for fun, include music, drama and cooking.|Compulsory Required | Students take four required subjects and two {electives}.|recesses attendances",
      "election electric",
    ),
    word(
      "compulsory compulsorily",
      "that must be done because of a rule or law",
      "必修的；义务的；强制的",
      "Math is {compulsory} for all students.|elective optional | In many countries, school is {compulsory} until the age of sixteen.|elective optional | Wearing a seat belt is {compulsory} in a car.|elective optional",
      "compulsive complimentary",
    ),
    word(
      "attendance",
      "being present at a place, such as school; the number of people present",
      "出勤；出席人数",
      "The teacher takes {attendance} every morning.|punctuality absence | Good {attendance} helps students keep up with their lessons.|recess absence | The {attendance} at the concert was over five thousand.|absence punctuality",
      "attendant attention",
    ),
    word(
      "punctuality",
      "the habit of arriving or doing things on time",
      "守时；准时",
      "Our teacher is strict about {punctuality}: the door closes at eight.|attendance laziness | The airline is proud of its {punctuality}.|laziness absence | {Punctuality} is important at a job interview.|Laziness Absence",
      "punctuation punctual",
    ),
    word(
      "absentee absentees",
      "a person who is not present where they should be",
      "缺席者；不在者",
      "The teacher wrote down the name of each {absentee}.|examinee volunteer | There were three {absentees} from class because of the flu.|examinees volunteers | The {absentee} had to catch up on the work at home.|examinee volunteer",
      "absence attendee",
    ),
    word(
      "recess recesses",
      "a short break between lessons at school; a time when a parliament or court stops work",
      "课间休息；休会",
      "The children play outside during {recess}.|attendance punctuality | The bell rang for {recess} and everyone ran out.|attendance punctuality | Parliament is in {recess} for the summer.|attendance punctuality",
      "recession process",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *sleepover* is a night at a friend's, a *prom* is a school dance, a *dorm* is where students sleep, an *examinee* takes an exam, and an *elective* is chosen.",
        "*sleepover* 是在朋友家过夜，*prom* 是学校舞会，*dorm* 是学生睡觉的地方，*examinee* 参加考试，*elective* 是自己选的。",
      ),
      meaning: t(
        "*Compulsory* must be done, *attendance* is being there, *punctuality* is being on time, an *absentee* is not there, and *recess* is a break.",
        "*compulsory* 是必须做的，*attendance* 是出勤，*punctuality* 是守时，*absentee* 是缺席者，*recess* 是休息。",
      ),
      spell: t(
        "*Examinee* takes the exam and *examiner* gives it; *attendance* ends in *-ance*; *recess* has double s.",
        "*examinee* 参加考试，*examiner* 主持考试；*attendance* 以 *-ance* 结尾；*recess* 有两个 s。",
      ),
    },
    notes: `
      sleepover|films all night;a birthday party;stories in sleeping bags|a sleepover is a night at a friend's; to sleepwalk is to walk while asleep|sleepover 是留宿聚会；sleepwalk 是梦游|lecture/lectures=you don't watch films all night or use sleeping bags at a lecture=lecture 是讲座;checkup/checkups=a visit to a doctor isn't a birthday party=checkup 是体检|have a sleepover · a birthday sleepover|*sleep* + *over*|*sleep* 加 *over*
      prom|a long dress;asking someone to go;a hotel ballroom|a prom is a school dance; a promise is a word you keep|prom 是毕业舞会；promise 是承诺|exam=you don't buy a long dress for an exam or hold one in a ballroom=exam 是考试;recess=a short break between lessons isn't held in a hotel=recess 是课间休息|go to the prom · a prom dress|short for *promenade*|是 *promenade* 的缩写
      dorm|first-year students on campus;a small, cozy room;quiet holidays|a dorm is where students sleep; a dome is a round roof|dorm 是宿舍；dome 是圆屋顶|gym/gyms=students don't live in the gym=gym 是体育馆;canteen/canteens=a canteen is where you eat, not your cozy room=canteen 是食堂|a dorm room · live in a dorm|short for *dormitory*|是 *dormitory* 的缩写
      examinee|showing an ID card;three hours to answer;finishing early|an examinee takes an exam; an examiner gives it|examinee 是考生；examiner 是考官|examiner/examiners=the examiner sets and marks the test, and doesn't have to answer it=examiner 是考官;absentee/absentees=an absentee isn't there to answer questions or finish early=absentee 是缺席者|each examinee · examinees answered|*-ee* is the one it is done to|*-ee* 表示被动的一方
      elective|art this year;music, drama and cooking;two besides required ones|an elective is chosen; an election is a vote|elective 是选修课；election 是选举|recess/recesses=you don't choose art as a break=recess 是课间休息;attendance/attendances=being present isn't a subject you choose=attendance 是出勤;Compulsory=music and cooking listed as choices are not required=compulsory 是必修的;Required=*required courses* are the opposite of those you choose=required 是必需的|an elective course · take electives|*elect* + *-ive*|*elect* 加 *-ive*
      compulsory|math for all;school until sixteen;a seat belt|compulsory must be done; compulsive can't stop doing something|compulsory 是必修的；compulsive 是强迫性的|elective=math *for all students* isn't chosen by some=elective 是选修的;optional=school until sixteen and seat belts are required by law, not left to you=optional 是可选的|compulsory for all · compulsory education|*compulsory* ends in *-sory*|*compulsory* 以 *-sory* 结尾
      attendance|taken every morning;keeping up with lessons;five thousand at a concert|attendance is being present; an attendant serves or helps people|attendance 是出勤；attendant 是服务员|recess=a teacher doesn't take a break every morning in this sense, and five thousand isn't a break=recess 是课间休息;punctuality=*over five thousand* is a number of people, not being on time=punctuality 是守时;absence=missing school doesn't help students keep up, and you can't count five thousand absent at a concert=absence 是缺席|take attendance · good attendance|*attend* + *-ance*|*attend* 加 *-ance*
      punctuality|a door closing at eight;an airline's pride;a job interview|punctuality is being on time; punctuation is commas and full stops|punctuality 是守时；punctuation 是标点|attendance=a door closing at eight is about being on time, not just being there=attendance 是出勤;laziness=nobody is strict about laziness or proud of it=laziness 是懒惰;absence=an airline isn't proud of being missing, and missing an interview is not important to do=absence 是缺席|strict about punctuality · punctuality is important|*punctual* + *-ity*|*punctual* 加 *-ity*
      absentee|names written down;three away with flu;catching up at home|an absentee is not there; an attendee is there|absentee 是缺席者；attendee 是出席者|examinee/examinees=a teacher noting who is missing doesn't list exam-takers, and examinees don't stay home with flu=examinee 是考生;volunteer/volunteers=volunteers come to help, they aren't away with flu=volunteer 是志愿者|each absentee · three absentees|*absent* + *-ee*|*absent* 加 *-ee*
      recess|playing outside;a bell and running out;Parliament in summer|recess is a break; a recession is a time of economic decline|recess 是课间休息；recession 是经济衰退|attendance=children don't play outside during taking the register=attendance 是出勤;punctuality=a bell doesn't ring for being on time, and Parliament isn't in punctuality=punctuality 是守时|during recess · in recess|*recess* has double s|*recess* 有两个 s
    `,
  },
});

/** topics are the word topics of times and routines. */
export const topics: readonly TopicDef[] = [times, school].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [times, school].map((v) => v.batch);
