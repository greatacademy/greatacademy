// College writing: the tasks of the executive summary and the research proposal, each with a model answer. The
// organizations and figures are invented.

import type { WritingItem } from "@ga/subject-english";

/** executiveSummaryBank asks for a summary of a report that a busy reader can act on without reading the rest. */
export const executiveSummaryBank: readonly WritingItem[] = [
  {
    task: "Write an executive summary of this report for the city council. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Evening hours at the public library. Purpose: decide whether to keep the library open until 9 p.m. Findings: an average of 140 visitors come between 6 and 9 p.m. each weekday; 60% of them are students, and 25% are adults who work during the day; a survey found that 70% of evening visitors could not come at other times. Evening hours cost 85,000 a year in staff. Cutting them to 8 p.m. would save 30,000 and keep two-thirds of visits.",
    model:
      "This report asks whether the public library should continue to open until 9 p.m. on weekdays. It recommends keeping the evening hours, but closing at 8 p.m. instead of 9 p.m.\n\nThe evening hours are well used. An average of 140 people visit between 6 and 9 p.m. each weekday. Most are students (60%) or adults who work during the day (25%), and 70% of evening visitors told us they could not come at any other time. For these residents, the evening hours are the only access they have to the library.\n\nThe hours cost 85,000 a year in staff. Closing at 8 p.m. would save 30,000 a year while keeping about two-thirds of evening visits, since most visitors arrive before 8. We therefore recommend that the council approve an 8 p.m. closing time from next January and review the number of visitors after one year.",
  },
  {
    task: "Write an executive summary of this report for the school board. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: The school recycling trial. Purpose: decide whether to extend a recycling trial from two schools to all twelve. Findings: in the two trial schools, waste sent to landfill fell by 35% in a year; collection costs rose by 4,000 per school, but landfill fees fell by 5,500 per school; students in the trial schools ran the program with one teacher in each school. Extending it to ten more schools would require 20 new bins per school at 50 each.",
    model:
      "This report evaluates a one-year recycling trial in two schools and recommends extending it to all twelve schools in the district from next September.\n\nThe trial worked. In the two schools, the waste sent to landfill fell by 35%. Although recycling collections cost an extra 4,000 per school, landfill fees fell by 5,500, so each school saved 1,500 a year. The program was run largely by students, with one teacher in each school, and required no new staff.\n\nExtending the program to the remaining ten schools would require 20 new bins per school at 50 each, a one-time cost of 10,000. At the trial's rate of savings, this cost would be recovered in less than a year. We recommend that the board approve the purchase and ask each school to name a teacher to lead its program.",
  },
  {
    task: "Write an executive summary of this report for the directors of a company. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Working from home. Purpose: decide whether to make a trial of two days a week at home permanent. Findings: during the six-month trial, productivity stayed the same; staff satisfaction rose from 64% to 81%; sick days fell by 20%; three teams said meetings were harder to organize. Office space could be reduced by a quarter, saving 120,000 a year.",
    model:
      "This report reviews the six-month trial in which staff worked from home two days a week, and recommends making the arrangement permanent.\n\nThe trial brought clear benefits at no cost to output. Productivity stayed the same, while staff satisfaction rose from 64% to 81% and sick days fell by 20%. Because fewer people are in the office on any day, the company could reduce its office space by a quarter, saving about 120,000 a year.\n\nThe main difficulty was organizing meetings: three teams found it harder to bring everyone together. This can be solved by asking each team to choose one shared office day a week.\n\nWe recommend that the directors make two days at home a permanent option from next quarter, require each team to set a shared office day, and begin planning to reduce the office space when the current lease ends.",
  },
  {
    task: "Write an executive summary of this report for the managers of a hospital. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Waiting times in the emergency department. Purpose: find why waits have grown and how to shorten them. Findings: the average wait rose from 2 hours to 3.5 hours in two years; 40% of patients have minor problems that a nurse could treat; the longest waits occur between 6 and 10 p.m.; a nearby hospital cut waits by an hour by opening a nurse-led clinic for minor problems. Cost of such a clinic: 400,000 a year.",
    model:
      "This report examines why waiting times in our emergency department have grown and recommends opening a nurse-led clinic for minor problems.\n\nIn two years, the average wait has risen from 2 hours to 3.5 hours, and the longest waits occur between 6 and 10 p.m. A major cause is that 40% of patients have minor problems, such as small cuts or sprains, which a nurse could treat but which currently wait in the same line as everyone else.\n\nA nearby hospital faced the same problem and cut its waits by an hour by opening a nurse-led clinic for minor problems. A similar clinic here would cost about 400,000 a year.\n\nWe recommend that the hospital open a nurse-led clinic beside the emergency department, staffed at least from 2 p.m. to midnight to cover the busiest hours, and measure its effect on waiting times after six months.",
  },
  {
    task: "Write an executive summary of this report for a charity's board. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: The homework club. Purpose: decide whether to continue funding an after-school homework club. Findings: 45 children attended at least twice a week; their teachers reported better completed homework for 38 of them; 30 parents said the club let them work later; attendance fell in the summer term. Cost: 18,000 a year, of which a local business pays 6,000. The business will stop its support next year.",
    model:
      "This report reviews the charity's after-school homework club and recommends continuing it for another year while seeking a new sponsor.\n\nThe club has served its children well. Forty-five children attended at least twice a week, and their teachers reported that 38 of them now complete their homework more fully. The club also helps families: 30 parents said it allows them to work later. Attendance did fall in the summer term, which suggests that the club should consider shorter summer hours.\n\nThe club costs 18,000 a year. A local business currently pays 6,000 of this, but it will end its support next year, leaving a gap of 6,000.\n\nWe recommend that the board fund the club fully for one more year, reduce its hours in the summer term to save money, and begin approaching other local businesses for support before the end of the autumn term.",
  },
  {
    task: "Write an executive summary of this report for the town council. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: The proposed bike lane on Main Street. Purpose: decide whether to build a protected bike lane. Findings: a survey of 300 shoppers found that 38% came by car, 41% on foot, 14% by bus and 7% by bicycle; shop owners believed 65% came by car; the lane would remove 30 of 80 parking spaces; in similar towns, sales did not fall after lanes were built. Cost: 250,000, half paid by a national grant.",
    model:
      "This report asks whether the town should build a protected bike lane on Main Street. It recommends building the lane, with measures to reassure shop owners.\n\nThe main concern about the lane is that removing 30 of the street's 80 parking spaces would drive customers away. Our evidence suggests this fear is exaggerated. In a survey of 300 shoppers, only 38% had come by car, while 41% had walked and 21% had come by bus or bicycle. Shop owners, by contrast, believed that 65% came by car. In similar towns, sales did not fall after lanes were built.\n\nThe lane would cost 250,000, half of which would be paid by a national grant.\n\nWe recommend that the council approve the lane and apply for the grant. To address owners' concerns, it should add short-stay parking on two side streets and publish a study of sales one year after the lane opens.",
  },
  {
    task: "Write an executive summary of this report for a university's dean. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: The writing center. Purpose: decide whether to expand the writing center's hours. Findings: 1,200 students used the center last year, up from 700; in busy weeks, 35% of students who asked for an appointment could not get one; students who visited three times or more raised their essay grades by half a grade on average. Expansion of 20 hours a week would cost 25,000 a year for two more tutors.",
    model:
      "This report reviews demand for the university's writing center and recommends adding 20 hours of tutoring a week.\n\nUse of the center has grown rapidly: 1,200 students visited last year, compared with 700 the year before. The center can no longer meet demand. In busy weeks, 35% of students who asked for an appointment could not get one, usually just before essays were due.\n\nThe center's tutoring appears to make a difference. Students who visited three or more times raised their essay grades by half a grade on average, although students who return often may also be more motivated than others.\n\nAdding 20 hours a week would require two more part-time tutors, at a cost of 25,000 a year. We recommend that the dean fund the expansion from next term, concentrating the extra hours in the weeks before major deadlines.",
  },
  {
    task: "Write an executive summary of this report for the owner of a small business. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Online sales for the bakery. Purpose: decide whether to start selling online with local delivery. Findings: a survey of 200 customers found that 55% would order online at least once a month; two competitors already deliver; a delivery service would charge 15% of each order; a simple website with ordering would cost 3,000 to build. Expected extra sales: 2,000 a month.",
    model:
      "This report asks whether the bakery should begin selling online with local delivery, and recommends a six-month trial.\n\nThere is clear demand. In a survey of 200 customers, 55% said they would order online at least once a month. Two competitors already offer delivery, so the bakery risks losing customers if it does not.\n\nThe costs are modest. A simple website with ordering would cost 3,000 to build, and a delivery service would charge 15% of each order. If online sales reach the expected 2,000 a month, the bakery would earn about 1,700 a month after delivery fees, recovering the cost of the website in two months.\n\nWe recommend that the bakery build the website and run a six-month trial with the delivery service, then compare actual sales with these estimates before deciding whether to continue.",
  },
  {
    task: "Write an executive summary of this report for a city's parks department. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Lighting in city parks. Purpose: decide whether to dim park lights at night. Findings: in two parks, 7 of 12 nests near lit paths failed, against 3 of 12 in dark areas; residents surveyed want lights on the main paths for safety until 11 p.m.; LED lights that dim after 11 p.m. would cut electricity costs by 40%. Replacing the lights in all parks would cost 180,000.",
    model:
      "This report considers whether the city should dim the lights in its parks at night, and recommends a gradual change to LED lights that dim after 11 p.m.\n\nThe current lighting appears to harm wildlife. In two parks, more than half the nests near lit paths failed, compared with a quarter of those in dark areas. Residents, however, want the main paths lit for safety until 11 p.m.\n\nLED lights that dim automatically after 11 p.m. would meet both needs, keeping the paths bright when people use them and dark later in the night. They would also cut the parks' electricity costs by 40%.\n\nReplacing the lights in all parks would cost 180,000. We recommend that the department replace the lights in the two parks studied first, monitor nests for two springs, and then replace the remaining lights as old ones wear out.",
  },
  {
    task: "Write an executive summary of this report for a school's principal. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: The free breakfast program. Purpose: decide whether to continue free breakfast after a one-term trial. Findings: late arrivals fell from 412 to 305; morning visits to the nurse fell from 96 to 71; the bell was also moved five minutes later; about 180 students ate breakfast each day. Cost: 9,000 per term, of which a grant covers 6,000 for one more year.",
    model:
      "This report reviews the first term of the school's free breakfast program and recommends continuing it for at least one more year.\n\nAbout 180 students ate breakfast each day. During the term, late arrivals fell by about a quarter, from 412 to 305, and morning visits to the nurse fell from 96 to 71. Because the bell was moved five minutes later in the same term, not all of the fall in late arrivals can be credited to the breakfast, but the fall in visits to the nurse is a clearer sign of its benefit.\n\nThe program costs 9,000 per term. A grant will cover 6,000 per term for one more year, leaving the school to find 3,000 per term.\n\nWe recommend that the principal continue the program, keep the bell time unchanged next term so that its effect can be measured, and seek a longer-term source of funding before the grant ends.",
  },
  {
    task: "Write an executive summary of this report for the managers of an office. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: The staff survey. Purpose: report what staff think and recommend action. Findings: 320 of 400 staff responded; 72% are satisfied with their jobs; 58% say they do not get enough feedback; 64% want more flexible hours; satisfaction is lowest among staff in their first year (55%).",
    model:
      "This report presents the results of the annual staff survey and recommends two actions: regular feedback meetings and a review of flexible hours.\n\nThe survey was answered by 320 of our 400 staff. Overall, 72% are satisfied with their jobs. However, 58% say they do not receive enough feedback on their work, and 64% would like more flexible working hours. Satisfaction is lowest among staff in their first year, only 55%, which suggests that new staff in particular need more support.\n\nWe recommend, first, that every manager hold a feedback meeting with each team member at least twice a year, and monthly with new staff during their first year. Second, we recommend that Human Resources prepare options for flexible hours for the directors to consider by the end of the year.",
  },
  {
    task: "Write an executive summary of this report for a museum's board. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Free entry on Sundays. Purpose: decide whether to make entry free on Sundays. Findings: in a three-month trial, Sunday visitors rose from 600 to 1,900; 40% of Sunday visitors said it was their first visit; ticket income fell by 7,000 a month, but sales in the shop and café rose by 4,500 a month; donations rose by 1,000 a month.",
    model:
      "This report reviews a three-month trial of free entry on Sundays and recommends making it permanent.\n\nThe trial greatly widened the museum's audience. Sunday visitors more than tripled, from 600 to 1,900, and 40% of them said it was their first visit to the museum. Free entry is therefore reaching people the museum has not reached before.\n\nThe financial cost was small. Ticket income fell by 7,000 a month, but sales in the shop and café rose by 4,500 a month and donations by 1,000, so the net cost was about 1,500 a month, or 18,000 a year.\n\nWe recommend that the board make Sunday entry free from next month and seek a sponsor to cover the remaining cost. We also recommend inviting first-time visitors to join the museum's mailing list, so that more of them return.",
  },

  {
    task: "Write an executive summary of this report for a college's governing board. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Textbook costs. Purpose: decide whether to replace printed textbooks with free online textbooks in first-year courses. Findings: first-year students spend an average of 450 a year on textbooks; 30% said they had not bought a required book because of its cost; a trial of free online textbooks in four courses saved students 60,000 and pass rates stayed the same; two instructors found the online books harder to adapt. Moving all first-year courses would cost 40,000 in staff time to prepare.",
    model:
      "This report asks whether the college should replace printed textbooks with free online textbooks in first-year courses. It recommends making the change over the next two years.\n\nTextbooks are a real burden for our students. First-year students spend an average of 450 a year on them, and 30% told us they had not bought a required book because it cost too much, which means many students start their courses without the materials they need.\n\nA trial in four courses showed that free online textbooks can work. Students saved 60,000 in total, and pass rates stayed the same. Two instructors found the online books harder to adapt to their teaching, so support will be needed.\n\nMoving every first-year course would cost about 40,000 in staff time to prepare the materials. We recommend that the board approve this cost, phase the change in over two years, and give instructors time and training to adapt the new books.",
  },
  {
    task: "Write an executive summary of this report for a city's transport committee. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: The night bus trial. Purpose: decide whether to keep two night bus routes after a six-month trial. Findings: an average of 380 passengers a night used the routes; 55% were shift workers going to or from work; a survey found that 40% had previously paid for taxis they could not easily afford; the routes cost 210,000 for six months, and fares covered 25% of the cost. Running one route instead of two would cover the busiest areas and halve the cost.",
    model:
      "This report asks whether the city should keep its two night bus routes after a six-month trial. It recommends keeping both routes for another year while seeking ways to reduce their cost.\n\nThe night buses are meeting a real need. An average of 380 passengers used them each night, and more than half were shift workers traveling to or from work. Forty percent of riders told us that before the trial they had paid for taxis they could not easily afford, so the buses make a real difference to people on low incomes.\n\nThe routes are expensive, however. They cost 210,000 for six months, and fares covered only a quarter of that. Running one route instead of two would cover the busiest areas and halve the cost, but it would leave some workers without a service.\n\nWe recommend that the committee fund both routes for one more year, ask local employers to share the cost, and review the numbers of riders before deciding whether to cut one route.",
  },
  {
    task: "Write an executive summary of this report for a hospital's directors. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Missed outpatient appointments. Purpose: find out why patients miss appointments and how to reduce it. Findings: 12% of outpatient appointments were missed last year, costing about 900,000; the most common reasons given were forgetting (45%) and not being able to get through by phone to cancel (30%); a trial of text message reminders in one clinic cut missed appointments from 13% to 7%. Reminders for all clinics would cost 25,000 a year.",
    model:
      "This report examines why patients miss outpatient appointments and how the hospital can reduce the problem. It recommends sending text message reminders to patients in all clinics and making it easier to cancel.\n\nMissed appointments are costly. Last year, 12% of outpatient appointments were missed, costing the hospital about 900,000 and delaying care for other patients who could have used those slots.\n\nMost missed appointments could be avoided. Forty-five percent of patients who missed an appointment said they had forgotten it, and 30% said they had tried to cancel but could not get through by phone. A trial of text reminders in one clinic nearly halved missed appointments, from 13% to 7%.\n\nExtending reminders to all clinics would cost about 25,000 a year, a small fraction of the losses. We recommend that the directors approve text reminders across the hospital and add a way for patients to cancel by replying to the message.",
  },
  {
    task: "Write an executive summary of this report for a school's governors. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: School uniform costs. Purpose: decide whether to change the uniform to reduce its cost for families. Findings: the full uniform costs 280 from the one approved supplier; similar plain items cost about 90 in ordinary shops; 35% of parents surveyed said the cost caused them difficulty; 80% of parents and 70% of students wanted to keep a uniform. Allowing plain items with a school badge sewn or ironed on would keep a uniform look.",
    model:
      "This report asks whether the school should change its uniform to make it cheaper for families. It recommends keeping a uniform but allowing plain items from any shop, with the school badge added.\n\nThe current uniform is expensive. The full set costs 280 from our one approved supplier, while similar plain items cost about 90 in ordinary shops. More than a third of the parents we surveyed said the cost caused them difficulty, which suggests that the uniform places a real burden on many families.\n\nAt the same time, most of our community values the uniform. Eighty percent of parents and 70% of students wanted to keep one, so abolishing it would not be welcome.\n\nAllowing plain items with a badge sewn or ironed on would keep the look of a uniform while cutting its cost by about two-thirds. We recommend that the governors approve this change from next September and sell badges at cost through the school office.",
  },
  {
    task: "Write an executive summary of this report for the owners of a chain of cafés. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Opening on Sunday evenings. Purpose: decide whether the cafés should stay open until 9 p.m. on Sundays instead of closing at 5 p.m. Findings: a trial in two cafés over eight weeks brought an average of 70 extra customers each Sunday; extra sales were 640 per café per Sunday, and extra staff costs were 420; staff in the trial were divided, with 40% happy to work the hours and 35% unwilling. Sales in the trial cafés fell slightly on Monday mornings.",
    model:
      "This report asks whether our cafés should stay open until 9 p.m. on Sundays instead of closing at 5 p.m. It recommends extending the hours only in cafés where enough staff volunteer to work them.\n\nA trial in two cafés over eight weeks showed that Sunday evenings can be profitable. Each café gained an average of 70 extra customers every Sunday, bringing in 640 in extra sales against 420 in extra staff costs, a gain of about 220 a week per café. Sales on Monday mornings fell slightly, which may reduce that gain a little.\n\nStaff, however, were divided. Forty percent were happy to work Sunday evenings, but 35% were unwilling, and forcing unwilling staff to work the hours could cost us good employees.\n\nWe recommend that the owners allow each café to open late on Sundays if enough staff volunteer, and that we review sales and staff views after three months.",
  },
  {
    task: "Write an executive summary of this report for a regional water company's board. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Leaks in the water network. Purpose: decide how to reduce water lost through leaks. Findings: 22% of the water the company treats is lost through leaking pipes before it reaches customers; half of the losses come from 10% of the network, mostly pipes over 60 years old; repairing leaks as they are reported costs 3 million a year; replacing the oldest 10% of pipes would cost 40 million over eight years and cut losses by about half.",
    model:
      "This report asks how the company can reduce the water it loses through leaks. It recommends an eight-year program to replace the oldest tenth of the pipe network.\n\nLeaks are our largest source of waste. Twenty-two percent of the water we treat is lost before it reaches customers. The losses are concentrated: half come from just 10% of the network, mostly pipes more than 60 years old.\n\nOur current approach, repairing leaks as they are reported, costs 3 million a year and does not reduce the losses over time, because old pipes keep breaking. Replacing the oldest 10% of pipes would cost 40 million over eight years, but it would cut losses by about half and reduce the cost of emergency repairs.\n\nWe recommend that the board approve the eight-year replacement program, begin with the pipes that leak most often, and report each year on the water saved.",
  },
  {
    task: "Write an executive summary of this report for a university's library committee. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Twenty-four-hour opening during exams. Purpose: decide whether to keep the main library open around the clock during exam periods. Findings: in the last exam period, an average of 210 students used the library between midnight and 7 a.m. each night; 75% said they had no quiet place to study at home; the night opening cost 18,000 for three weeks; two security incidents were reported, both minor. Opening until 2 a.m. instead would serve 70% of night users and cost 8,000.",
    model:
      "This report asks whether the main library should stay open around the clock during exam periods. It recommends continuing twenty-four-hour opening in exam periods, with improved security.\n\nThe night opening is well used. During the last exam period, an average of 210 students used the library between midnight and 7 a.m. each night, and 75% of them said they had no quiet place to study at home. For these students, the library at night is the only place they can prepare properly.\n\nThe service cost 18,000 for three weeks. Two minor security incidents were reported. Opening only until 2 a.m. would cost 8,000 and still serve about 70% of night users, but it would leave around 60 students a night with nowhere to go.\n\nWe recommend that the committee fund full twenty-four-hour opening in exam periods, add one security guard at night, and review use after the next two exam periods.",
  },
  {
    task: "Write an executive summary of this report for a town's planning committee. State the report's purpose, its main findings and its recommendation, so that a reader who reads nothing else can decide.",
    source:
      "Report: Parking in the town center. Purpose: decide whether to build a new car park. Findings: the town's three car parks are on average 65% full on weekdays and 95% full on Saturdays; shop owners say customers give up when they cannot park; a new car park would cost 4 million; a park-and-ride bus from a field outside town on Saturdays would cost 120,000 a year; in a nearby town, a park-and-ride took 300 cars a day off the center.",
    model:
      "This report asks whether the town should build a new car park in the center. It recommends trying a Saturday park-and-ride service before deciding on any new building.\n\nParking is a problem mainly on Saturdays. On weekdays, the town's three car parks are on average only 65% full, but on Saturdays they are 95% full, and shop owners report that customers give up and leave when they cannot find a space.\n\nA new car park would cost 4 million and would stand mostly empty during the week. A park-and-ride bus from a field outside town on Saturdays would cost 120,000 a year. In a nearby town, a similar service took 300 cars a day out of the center, which would be enough to relieve our Saturday shortage.\n\nWe recommend that the committee run a Saturday park-and-ride for one year and build a car park only if the service fails to reduce the pressure on spaces.",
  },
];

/** researchProposalBank asks for a short research proposal: the question, its rationale, the method, and a feasible plan. */
export const researchProposalBank: readonly WritingItem[] = [
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: phone use before bed and sleep among students at your school. Resources: one semester; permission from the school; a budget of 200 for small rewards for participants.",
    model:
      "Research question: Do students at our school who stop using their phones an hour before bed fall asleep sooner and feel more alert in the morning?\n\nRationale: Students are often told to put their phones away before bed, but the advice is rarely tested in real conditions. If it works, it is a free and simple change; if it does not, students and families can stop worrying about it.\n\nMethod: I will recruit 40 volunteers through the school. For two weeks, they will use their phones as usual; for the next two, they will stop an hour before bed. Each morning they will record when they fell asleep and rate their alertness from 1 to 5. I will compare each student's two periods.\n\nSchedule: weeks 1 to 3, permission and recruitment; weeks 4 to 7, data collection; weeks 8 to 11, analysis; weeks 12 to 14, writing.\n\nBudget: 200, for a 5 gift card for each participant who completes the diary.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: why the city's textile mills closed between 1960 and 1980. Resources: one academic year; access to the city archive and the newspaper archive; a budget of 300 for copying and travel.",
    model:
      "Research question: Why did the city's textile mills close between 1960 and 1980, and how did the local newspaper explain the closures to readers at the time?\n\nRationale: The closures cost thousands of jobs and shaped the city that exists today, yet residents still disagree about their causes. Comparing the records with the newspaper's account will show both what happened and what people were told.\n\nMethod: In the city archive, I will study the mills' company records and government reports on the industry to identify the causes of each closure. In the newspaper archive, I will read every article about the mills in the period and record the explanations they gave. I will then compare the two.\n\nSchedule: autumn term, archive research; winter, analysis of the newspaper articles; spring, comparison and writing, with a draft by April.\n\nBudget: 300, of which 200 is for copying documents and 100 for travel to the regional archive.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether placing fruit at the front of the school cafeteria line increases how much students eat. Resources: two months; cooperation from cafeteria staff; no budget needed beyond printing.",
    model:
      "Research question: When our school cafeteria places fruit at the front of the line instead of at the end, do students take and eat more of it?\n\nRationale: Studies suggest that where food is placed changes what people choose, but some find the effect fades quickly. A test in our own cafeteria would show whether a free change could improve students' diets here.\n\nMethod: For four weeks, the cafeteria will keep fruit at the end of the line; for the next four, at the front. Cafeteria staff already record how much fruit is served each day, and I will weigh the fruit left on trays at the end of lunch. I will compare the amounts taken and eaten in the two periods, and check whether the effect weakens over the second four weeks.\n\nSchedule: week 1, planning with cafeteria staff; weeks 2 to 9, data collection; weeks 10 and 11, analysis and writing.\n\nBudget: none beyond printing record sheets, which the school will provide.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: who uses the public library in the evening and what they would lose if evening hours were cut. Resources: six weeks; permission from the library; a budget of 100.",
    model:
      "Research question: Who uses our public library between 6 and 9 p.m., and what do they say they would lose if evening hours were cut?\n\nRationale: The library's board will decide next year whether to cut evening hours to save money. At present it knows only how many people visit in the evening, not who they are or how they would be affected. This study will give the board that evidence.\n\nMethod: For three weeks, I will count evening visitors and ask each to complete a short questionnaire about their age, their reason for visiting and whether they could come at another time. I will also interview ten regular evening visitors for about fifteen minutes each.\n\nSchedule: week 1, permission and preparation of the questionnaire; weeks 2 to 4, counts, questionnaires and interviews; weeks 5 and 6, analysis and a report for the board.\n\nBudget: 100, for printing questionnaires and for coffee vouchers for interviewees.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether listening to music with or without lyrics affects reading comprehension. Resources: one month; access to a classroom; 60 student volunteers; a budget of 150.",
    model:
      "Research question: Do students who listen to music without lyrics while reading remember more of a passage than students who listen to songs with lyrics or to nothing?\n\nRationale: Most students study with music, and many believe it helps them focus. Earlier research suggests that lyrics may compete with reading for attention, but few studies have tested this with students like ours. The results could help students choose how they study.\n\nMethod: I will divide 60 volunteers at random into three groups of 20. Each group will read the same 800-word passage in the same classroom, one with instrumental music, one with songs with lyrics and one in silence. They will then answer ten questions about the passage. I will compare the groups' average scores.\n\nSchedule: week 1, preparing the passage and questions and recruiting volunteers; week 2, the sessions; weeks 3 and 4, analysis and writing.\n\nBudget: 150, for headphones and snacks for participants.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: how immigration after 2000 changed the small businesses on the city's main street. Resources: one semester; access to the city's business license records; a budget of 250.",
    model:
      "Research question: How did the arrival of immigrant families after 2000 change the number and kinds of small businesses on our city's main street?\n\nRationale: Debates about immigration often rely on national figures or opinions. This study will provide local evidence of how one street changed, which residents and the city council can use in their own discussions.\n\nMethod: Using the city's business license records, I will list every business on the main street in 2000, 2010 and 2020, noting its type and how long it lasted. I will then interview eight owners, including both newer immigrant owners and owners of older shops, about how the street has changed.\n\nSchedule: weeks 1 to 5, collecting and organizing the license records; weeks 6 to 9, interviews; weeks 10 to 12, analysis; weeks 13 to 15, writing.\n\nBudget: 250, for copying records and for small thank-you gifts for interviewees.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether students who take notes by hand understand a course better over a whole term. Resources: one term; two sections of the same course; permission from the teacher; no budget.",
    model:
      "Research question: Over a whole term, do students who take notes by hand understand a course's ideas better than students who type their notes?\n\nRationale: Studies of single lectures suggest that handwriting helps students understand ideas, but students take notes over whole courses and review them. No study has compared the methods over a term, which is the setting that matters most to students.\n\nMethod: With the teacher's permission, students in each of two sections of the same course will be assigned at random to take notes either by hand or on a laptop for the whole term. At the end, I will compare the two groups' scores on the final exam's essay questions, which test ideas, and its multiple-choice questions, which test facts.\n\nSchedule: weeks 1 and 2, consent and random assignment; weeks 3 to 14, the course; weeks 15 and 16, analysis of exam scores and writing.\n\nBudget: none; the course and exams already exist.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether young people in the Tolo villages would use the language online. Resources: three months; help from a local teacher; a budget of 500 for travel and a simple website.",
    model:
      "Research question: Would young people in the Tolo villages use their language more if it had a place online?\n\nRationale: Tolo has about 300 speakers left, and young people see it as useful only at home. Schools and radio have helped other minority languages, but the villages control neither. The internet could give Tolo a public role that the community controls itself.\n\nMethod: First, with the help of a local teacher, I will survey about 45 people aged 14 to 25 about their use of Tolo and their interest in online content. Then I will create a simple page with Tolo music and short audio news for one month and record how many young people visit and share it, to see whether their stated interest becomes real use.\n\nSchedule: month 1, survey; month 2, building the page and recording content with local speakers; month 3, running the page and analyzing visits.\n\nBudget: 500, of which 300 is for travel to the villages and 200 for the website.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: how much cooler shaded pavement is than sunlit pavement on summer afternoons. Resources: one summer; an infrared thermometer, which costs 60; no other budget.",
    model:
      "Research question: On summer afternoons, how much cooler is pavement in the shade of trees than pavement in full sun, and how does the difference compare with the difference in air temperature?\n\nRationale: Studies of trees in cities measure the temperature of the air, but people walking and children playing also feel the heat of the ground. If trees cool the ground much more than the air, the city's tree-planting plan may be undervaluing them.\n\nMethod: I will choose three streets with different amounts of tree cover. On ten afternoons in July, I will measure the surface temperature at 20 points on each street with an infrared thermometer, half in shade and half in sun, and the air temperature a meter above each point. I will compare the averages.\n\nSchedule: June, choosing streets and testing the thermometer; July, measurements; August, analysis and writing.\n\nBudget: 60, for the infrared thermometer.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: how teenagers judge whether a headline is true when a friend shares it. Resources: two months; access to 120 students through classes; permission from the school; no budget.",
    model:
      "Research question: Are students at our school more likely to believe a false headline when it appears to have been shared by a friend?\n\nRationale: Most teenagers get their news from social media, and interviews suggest that they trust friends more than news outlets. If an experiment confirms this, media lessons should focus on the influence of friends, not only on judging websites.\n\nMethod: With the school's permission, 120 students will each see ten headlines, half true and half false. For half of the students, each headline will appear to be shared by a named friend; for the other half, posted by an unknown account. Students will rate how believable each headline is. I will compare the ratings of false headlines in the two conditions. Afterward, I will explain which headlines were false.\n\nSchedule: weeks 1 to 3, permission and preparation of the headlines; weeks 4 and 5, sessions in classes; weeks 6 to 8, analysis and writing.\n\nBudget: none; the survey will run on school computers.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: how changes in the date the river first freezes have affected local farmers. Resources: one academic year; the city's records of the river since 1950; a budget of 150 for travel.",
    model:
      "Research question: How have the dates on which our city's river first freezes changed since 1950, and what do local farmers say those changes have meant for their planting?\n\nRationale: Climate change can feel distant when it is described only in global averages. This study connects it to a local record that residents know and to the decisions of farmers who depend on the seasons.\n\nMethod: First, I will collect the date on which the river first froze each winter from the city's records since 1950 and look for a trend, using ten-year averages to smooth out unusual years. Second, I will interview six farmers who have worked near the river for at least twenty years about how the seasons have changed and how they have adapted.\n\nSchedule: autumn, collecting and analyzing the records; winter, interviews; spring, combining the two and writing.\n\nBudget: 150, for travel to the farms.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: how the town's high street shops have responded to online shopping since 2010. Resources: one semester; the town's business directories; a budget of 100.",
    model:
      "Research question: How have the shops on our town's high street responded to online shopping since 2010, and which kinds of shop have survived?\n\nRationale: The town council is planning how to support the high street, but it lacks evidence about which shops have succeeded and why. Many people blame online shopping for every empty shop, while rents and parking may matter as much.\n\nMethod: Using the town's business directories, I will list the shops on the high street in 2010, 2015 and 2020, and record which closed, which opened and what kind each was. I will then interview ten owners, five who have stayed and five who have left, about the reasons for their decisions and what they changed in response to online shopping.\n\nSchedule: weeks 1 to 4, directories; weeks 5 to 9, interviews; weeks 10 to 12, analysis; weeks 13 to 15, writing a report for the council.\n\nBudget: 100, for printing and small thank-you gifts for the owners.",
  },

  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether a charge on disposable cups changes how many customers at the campus café bring reusable cups. Resources: one semester; permission from the café's manager; a budget of 100 for printing and a counter.",
    model:
      "Research question: When our campus café replaces its discount for reusable cups with a charge on disposable cups, does the share of drinks served in reusable cups change?\n\nRationale: Studies elsewhere suggest that people respond more to avoiding a cost than to gaining a reward, but the evidence comes from few places. The café is planning this change anyway, so studying it offers a cheap, real test that could guide other cafés on campus.\n\nMethod: With the manager's permission, I will count the cups used for hot drinks during the same busy hours on three days each week. I will count for four weeks before the change and four weeks after, and record the weather, since cold days bring more hot drinks.\n\nSchedule: weeks 1 to 2, permission and planning; weeks 3 to 10, counting; weeks 11 to 13, analysis; weeks 14 to 15, writing.\n\nBudget: 100, for a hand counter and printed tally sheets.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: how the town's newspaper reported the cholera outbreak of 1849. Resources: one academic year; access to the town archive and its newspaper collection; no budget beyond photocopying.",
    model:
      "Research question: How did the town's newspaper report the cholera outbreak of 1849, and how did its account differ from the evidence of the parish burial register?\n\nRationale: Historians know that deaths in the town rose sharply in 1849, but the newspaper reported few deaths and blamed bad air. Comparing the two records can show how local interests, such as protecting the market, shaped what the public was told during an epidemic.\n\nMethod: I will read every issue of the newspaper from June to December 1849 in the town archive and note each mention of illness, deaths or causes. I will then count burials in the parish register for the same months and compare the two week by week.\n\nSchedule: months 1 to 2, reading on the period; months 3 to 5, newspaper; months 6 to 7, register; months 8 to 9, writing.\n\nBudget: about 40 for photocopies, covered by the department's archive allowance.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether reading aloud to a library dog changes struggling readers' confidence. Resources: one school term; permission from two schools and the library's reading program; a budget of 150.",
    model:
      "Research question: Does reading aloud to a library dog for one term increase struggling readers' confidence about reading aloud in class, compared with similar children who do not take part?\n\nRationale: Reading to dogs is popular, but studies disagree about whether it improves skills, and some suggest its main benefit is confidence. If that benefit carries over to the classroom, schools would have good reason to support the program; if not, they could spend their time elsewhere.\n\nMethod: In two schools, I will ask teachers to name struggling readers aged 8 to 10. Half, chosen at random, will join the library's weekly dog program; the others will join later. All will answer a short confidence questionnaire at the start and end of term.\n\nSchedule: weeks 1 to 3, permissions and selection; weeks 4 to 13, the program; weeks 14 to 16, analysis and writing.\n\nBudget: 150, for printing and small books given to every child who takes part.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether wildflower strips along town roads attract more bumblebees than mown verges. Resources: one summer; permission from the town council; a budget of 80 for equipment.",
    model:
      "Research question: Do the wildflower strips our town has sown along its roads attract more bumblebees than nearby mown verges, and are more bees killed by traffic beside them?\n\nRationale: Many towns sow wildflowers to help pollinators, but traffic kills bees near roads, so the strips may do harm as well as good. Few studies have measured both effects. The results could help our council decide where to sow strips in future.\n\nMethod: I will choose ten wildflower strips and ten mown verges nearby on similar roads. Twelve times over the summer, I will count bumblebees on each for ten minutes in fine weather and search the road edge beside each for dead bees.\n\nSchedule: May, choosing sites and permission; June to August, twelve rounds of counts; September, analysis; October, writing.\n\nBudget: 80, for a timer, a field guide to bumblebees and a high-visibility vest.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether keeping phones in lockers during lessons affects students' quiz scores. Resources: one school year; permission from the principal; four teachers willing to take part; no budget needed beyond printing.",
    model:
      "Research question: Do students score higher on weekly quizzes in terms when their phones are kept in lockers during lessons than in terms when they keep them in their bags?\n\nRationale: Schools disagree about whether banning phones helps learning, and some research suggests that a phone distracts simply by being visible. Testing where phones are kept, rather than whether they are banned, can show whether out of sight really means out of mind.\n\nMethod: Four teachers will each teach two classes of the same course. In the first term, one class of each teacher will use lockers and the other will not; in the second term, the classes will swap. I will compare quiz scores in each class across the two terms, so that each teacher and class serves as its own comparison.\n\nSchedule: September, permission and planning; October to March, two terms of quizzes; April, analysis; May, writing.\n\nBudget: none beyond printing, which the school will provide.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether free entry brought new visitors to the city museum. Resources: one semester; access to the museum's visitor records; a budget of 120 for a short survey.",
    model:
      "Research question: Since the city museum dropped its entry fee, has the share of its visitors who come from the city's lowest-income neighborhoods increased?\n\nRationale: Museums often drop fees in the hope of reaching new audiences, but research suggests that free entry mostly brings back people who visited already. Knowing whether our museum has reached new neighborhoods would help it decide where to spend its outreach budget.\n\nMethod: I will compare the postcodes that visitors gave at the desk in the year before and the year after free entry. I will also survey 200 visitors on four weekends, asking whether it is their first visit and what brought them.\n\nSchedule: weeks 1 to 3, permission and survey design; weeks 4 to 8, analyzing postcodes; weeks 9 to 12, the survey; weeks 13 to 15, writing.\n\nBudget: 120, for printing surveys and small thank-you cards for the museum café.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether outdoor breaks improve pupils' attention in the next lesson. Resources: one term; permission from one primary school; two student volunteers to help observe.",
    model:
      "Research question: Are primary school pupils more attentive in the lesson after a break spent outdoors than after a break spent indoors in the same weather?\n\nRationale: Schools have shortened breaks to make time for lessons, yet some research suggests that time outdoors helps children concentrate. If the place of a break matters, schools could improve attention without adding time.\n\nMethod: Over one term, the school will hold some morning breaks indoors on dry days, chosen at random, as well as its usual outdoor breaks. In the next lesson, two observers who do not know which kind of break pupils had will record every five minutes whether each pupil is on task.\n\nSchedule: weeks 1 to 2, permission and training observers; weeks 3 to 12, observations; weeks 13 to 15, analysis and writing.\n\nBudget: none needed; the observers are student volunteers, and the school will provide the space.",
  },
  {
    task: "Write a short research proposal. Include your research question, why it matters, how you will answer it, and a schedule and budget that show the project is feasible.",
    source:
      "Topic: whether students who listen to songs with lyrics while reading understand less. Resources: one semester; permission from the school; a budget of 60 for headphones.",
    model:
      "Research question: Do secondary school students understand less of what they read when they listen to songs with lyrics than when they read in silence, and does the effect differ for students who regularly study with music?\n\nRationale: Most students study with music and believe it helps, but experiments with adults suggest that lyrics reduce comprehension. If the same is true for students, schools could give clearer advice about how to study.\n\nMethod: I will recruit 60 students. Each will read two passages of similar difficulty, one in silence and one while hearing popular songs through headphones, in a random order, and answer ten questions on each. A short questionnaire will ask how often they study with music.\n\nSchedule: weeks 1 to 3, permission and choosing passages; weeks 4 to 8, sessions with students; weeks 9 to 11, analysis; weeks 12 to 14, writing.\n\nBudget: 60, for three pairs of headphones that the school will keep.",
  },
];
