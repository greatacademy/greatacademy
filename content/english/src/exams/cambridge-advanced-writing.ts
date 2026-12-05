// Cambridge C1 Advanced Writing, judged by a model: Part 1 is an essay of 220 to 260 words that discusses two of three
// points from a seminar or a discussion and says which matters more; Part 2 is a letter or email, a proposal, a report
// or a review of the same length. Every task and model answer is written for this course.

import { type TopicDef, t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { judgedExamTopic } from "./kit.ts";

/** essay builds a task of Part 1 from the event, the question, its three points, three opinions heard and a model. */
function essay(
  event: string,
  question: string,
  points: readonly [string, string, string],
  opinions: readonly [string, string, string],
  model: string,
): WritingItem {
  return {
    task: `Your class has ${event}. You have made the notes below.\n\n**${question}**\n\n- ${points.join("\n- ")}\n\nSome opinions expressed in the discussion:\n\n- *"${opinions.join('"*\n- *"')}"*\n\nWrite an essay discussing **two** of the points in your notes. You should **explain which is more important**, giving reasons in support of your answer. You may, if you wish, make use of the opinions expressed, but you should use your own words as far as possible. Write 220 to 260 words.`,
    model,
  };
}

const essayBank: readonly WritingItem[] = [
  essay(
    "attended a panel discussion on how towns can reduce traffic",
    "Which measure would do most to reduce traffic in towns?",
    ["cheaper public transport", "safer cycle routes", "charges for driving into the center"],
    [
      "People won't leave their cars unless the bus is cheaper.",
      "Nobody cycles if the roads feel dangerous.",
      "Charging drivers just punishes people who have no choice.",
    ],
    "Traffic is one of the most persistent problems of modern towns, bringing noise, pollution and lost time. Of the measures discussed, cheaper public transport and safer cycle routes seem the most promising, although they would work in rather different ways.\n\nLowering the cost of buses and trains addresses the most obvious reason people drive: it often seems cheaper. A family of four may well calculate that a car journey costs less than four tickets, and as long as that remains true, appeals to their conscience will achieve little. Where fares have been cut sharply, passenger numbers have tended to rise, particularly among young people and those on lower incomes.\n\nSafer cycle routes, by contrast, target shorter journeys, which make up a surprising share of town traffic. Many people would happily cycle two or three kilometers to work or school, but are put off by the thought of sharing a busy road with lorries. Separate lanes, protected by a curb rather than a painted line, remove that fear. Their limitation, however, is that they do little for the elderly, for people carrying heavy shopping, or for anyone traveling further.\n\nOn balance, I believe cheaper public transport would have the greater effect. It serves almost everyone, whatever their age, fitness or destination, and it offers a genuine alternative rather than a partial one. Cycle routes are valuable, but they are best seen as a complement to a good, affordable public transport system rather than a substitute for it.",
  ),
  essay(
    "listened to a lecture on how schools can prepare students for working life",
    "What should schools do to prepare students for working life?",
    ["work experience placements", "teaching practical skills such as managing money", "advice on careers"],
    [
      "A week in an office teaches more than a year of lessons.",
      "Most adults were never taught how to deal with money.",
      "Careers advice is often out of date.",
    ],
    "Schools are frequently criticized for producing students who know a great deal about history and chemistry but very little about the world of work. Two responses to this criticism deserve particular attention: work experience placements and lessons in practical skills such as managing money.\n\nWork experience gives students a rare opportunity to see what a job actually involves. A week in a hospital, a law firm or a garage can confirm an ambition or, just as usefully, show a student that a career is not what they imagined. It also teaches habits that are hard to learn in a classroom, such as arriving on time and taking instructions from someone other than a teacher. The difficulty is that good placements are unevenly distributed: students with well-connected parents tend to find the most interesting ones.\n\nPractical skills, on the other hand, can be taught to everyone equally. Knowing how to read a payslip, understand a contract or plan a budget matters in every career, and the consequences of ignorance can be serious. Many young adults fall into debt not because they are careless, but because nobody explained how interest works.\n\nIn my view, teaching practical skills is the more important of the two. Work experience is valuable but brief and dependent on luck, whereas financial and practical knowledge will benefit every student throughout their working life, whatever job they eventually choose. Ideally, of course, schools would offer both.",
  ),
  essay(
    "attended a seminar on protecting wildlife",
    "Which approach would best protect wildlife in your country?",
    ["creating more protected areas", "educating the public", "stricter laws against pollution"],
    [
      "Animals need space more than anything else.",
      "People protect what they understand.",
      "Without punishment, companies will keep polluting.",
    ],
    "The decline of wildlife is one of the clearest signs that human activity is placing the natural world under pressure. Among the approaches suggested, creating more protected areas and educating the public stand out, although they operate on very different timescales.\n\nProtected areas offer the most direct form of help. When a forest, wetland or stretch of coast is set aside, the animals and plants that depend on it have a secure place to live and breed. The results can be remarkably quick: in some reserves, birds and mammals that had almost disappeared have returned within a decade. However, protected areas only work if they are large enough and properly managed, and they can create conflict with local people who rely on the land.\n\nEducation works more slowly but more widely. A public that understands why bees, hedgehogs or wetlands matter is more likely to support conservation, make different choices in their gardens and vote for politicians who take the issue seriously. As one speaker remarked, people protect what they understand. The weakness of education is that knowledge does not always lead to action.\n\nOverall, I would argue that protected areas are the more important measure at present. Many species are declining so fast that they cannot wait for attitudes to change. Education is essential in the long term, and indeed it is needed to keep reserves popular, but the immediate priority must be to give wildlife the space it needs to survive.",
  ),
  essay(
    "watched a documentary about how people can stay healthy",
    "What would do most to improve people's health?",
    ["more sport in schools", "clearer labels on food", "free health checks"],
    [
      "Children who play sport keep the habit for life.",
      "Nobody knows what is really in their food.",
      "Problems caught early are cheaper to treat.",
    ],
    "Governments everywhere are looking for ways to improve public health without spending ever larger sums on hospitals. Of the ideas raised in the documentary, more sport in schools and clearer labels on food are worth comparing, as one aims to change behavior early while the other informs choices made every day.\n\nIncreasing the amount of sport in schools has obvious attractions. Regular exercise improves fitness, concentration and mood, and children who discover an activity they enjoy are likely to continue it as adults. Furthermore, school is the only place where almost every child can be reached, regardless of their family's income. The main obstacle is time: timetables are already crowded, and sport is often the first subject to be reduced when exam pressure rises.\n\nClearer food labels tackle a different problem. Many people genuinely want to eat well, but find it difficult to tell how much sugar or salt a product contains. A simple system, using colors or a single score, allows shoppers to compare products at a glance. Critics point out that labels are easily ignored, especially when the unhealthy option is cheaper.\n\nIn my opinion, more sport in schools is the more significant measure. Food labels can only help people who already intend to choose carefully, whereas school sport shapes habits before unhealthy ones become fixed. A child who learns to enjoy swimming or football at ten may still be active at sixty, and that is a benefit no label can provide.",
  ),
  essay(
    "attended a panel discussion on the role of museums today",
    "How can museums attract more young visitors?",
    ["free entry", "interactive exhibitions", "events in the evenings"],
    [
      "Price is the main reason young people stay away.",
      "Young people want to do things, not just look at them.",
      "Museums close just when people are free.",
    ],
    "Museums hold some of the most remarkable objects ever made, yet many of them struggle to attract visitors under the age of twenty-five. Two possible solutions are free entry and interactive exhibitions, and each addresses a different reason why young people stay away.\n\nFree entry removes a practical barrier. Students and young workers often have little money to spare, and a ticket of fifteen or twenty euros may seem a lot for an experience they are unsure they will enjoy. When entry is free, a museum can become somewhere to drop into for half an hour rather than a planned and expensive outing. Experience in several countries suggests that visitor numbers rise noticeably when charges are abolished, although the cost must then be met from public funds.\n\nInteractive exhibitions, meanwhile, change the experience itself. Rather than reading long labels behind glass, visitors can handle copies of objects, take part in experiments or explore a reconstructed street. Such exhibitions are particularly effective with people who learn by doing. The risk is that they become expensive gimmicks that distract from the objects themselves.\n\nI believe interactive exhibitions are the more important approach. Free entry may bring young people through the door once, but it will not make them come back if what they find inside seems dull. A museum that genuinely involves its visitors will be recommended to friends and visited again, which is ultimately what keeps any institution alive.",
  ),
  essay(
    "attended a seminar on the effects of tourism",
    "How can popular places reduce the harm caused by tourism?",
    ["limiting visitor numbers", "charging a tourist tax", "encouraging visits out of season"],
    [
      "Some places are simply too full in summer.",
      "Tourists should pay for the damage they cause.",
      "Quiet months are bad for local businesses.",
    ],
    "Tourism brings income and jobs to many places, but in the most popular destinations it has also brought crowded streets, rising rents and damage to fragile sites. Two remedies often proposed are limiting visitor numbers and charging a tourist tax.\n\nLimiting the number of visitors tackles overcrowding directly. A historic site that admits only a set number of people each hour can be enjoyed by those inside and protected from the wear of millions of feet. Several famous sites already require timed tickets, with considerable success. The drawback is that limits can make travel more expensive and more difficult to plan, and they may simply push crowds towards places nearby.\n\nA tourist tax, usually added to the cost of a hotel room, works in a different way. It does not keep people away so much as make them contribute to the costs they create, such as cleaning, transport and repairs to monuments. Since the money is often spent locally, residents may also feel more positive about visitors. Unfortunately, a small tax is unlikely to discourage anyone, so it does little to reduce crowds.\n\nIn my view, limiting visitor numbers is the more important measure for places that are already overwhelmed. A tax raises useful money, but it cannot undo the damage of too many people in too small a space. For the most fragile destinations, only a firm limit can ensure that they survive for future generations to enjoy.",
  ),
  essay(
    "attended a lecture on how cities can become better places to live",
    "Which improvement would make cities better places to live?",
    ["more parks and green spaces", "affordable housing", "less noise"],
    [
      "Green space is good for both body and mind.",
      "Young people can no longer afford to live where they work.",
      "Noise is the pollution nobody talks about.",
    ],
    "As more of the world's population moves into cities, the question of how to make them pleasant places to live becomes increasingly urgent. Two improvements that deserve discussion are more green spaces and more affordable housing.\n\nParks and green spaces bring benefits that are easy to underestimate. They give children somewhere to play, provide shade on hot days and reduce flooding by absorbing rain. Research also suggests that time spent among trees and grass lowers stress. In dense neighborhoods, even a small park can become the center of community life. Their weakness is that land in cities is expensive, and new parks are often created only where few people live.\n\nAffordable housing, on the other hand, determines who can live in a city at all. When rents rise faster than wages, nurses, teachers and young workers are forced to move further out and spend hours commuting. Neighborhoods then lose their variety, and the services that everyone depends on struggle to find staff. Building affordable homes is costly and slow, but the consequences of failing to do so are serious.\n\nOn balance, I consider affordable housing the more important priority. A beautiful park is of little value to people who cannot afford to live near it, and a city that drives out its workers will eventually stop functioning properly. Green space should certainly be part of every new development, but the first duty of a city is to provide homes for the people who keep it running.",
  ),
  essay(
    "attended a panel discussion on young people and reading",
    "How can young people be encouraged to read more?",
    ["school libraries", "letting students choose what they read", "authors visiting schools"],
    ["Many children have no books at home.", "Reading should not feel like homework.", "Meeting a real writer can change everything."],
    "It is often claimed that young people read less than previous generations, as screens compete for their attention. Among the ways of encouraging them to read, well-stocked school libraries and freedom to choose their own books seem particularly worth considering.\n\nSchool libraries provide access, which is the starting point for any reading habit. A significant number of children grow up in homes with very few books, and for them the school library may be the only place where they can borrow freely. A good librarian can also guide students towards books suited to their interests and level. Sadly, libraries are often among the first things to be cut when schools are short of money.\n\nAllowing students to choose what they read addresses motivation rather than access. Teenagers who are made to read set texts they find dull may come to associate reading with duty. If, instead, they can pick a graphic novel, a sports biography or a fantasy series, they are far more likely to read for pleasure, and pleasure is what turns occasional readers into regular ones.\n\nIn my opinion, choice is the more important of the two. Access matters, but a library full of books will remain unused if students see reading as a chore. Once young people discover that reading can be enjoyable, they tend to seek out books wherever they can find them. The best approach, therefore, is to combine a generous library with real freedom to explore it.",
  ),
  essay(
    "attended a seminar on reducing waste",
    "What would do most to reduce the amount of waste people produce?",
    ["banning single-use plastic", "repair cafés and services", "charging for household rubbish by weight"],
    [
      "Most plastic is used for a few minutes and kept for centuries.",
      "We throw away things that could easily be fixed.",
      "If rubbish cost more, people would produce less of it.",
    ],
    "Rich countries produce enormous quantities of waste, much of which ends up buried, burned or floating in the sea. Two ways of reducing it are banning single-use plastic and encouraging repair, and they target very different kinds of rubbish.\n\nA ban on single-use plastic deals with items that are used briefly and then thrown away, such as bags, straws and food containers. Because such bans apply to everyone, they can bring about rapid change: where plastic bags have been banned or taxed, their use has fallen dramatically. Nevertheless, bans can lead to replacements that are not much better, such as paper bags that require more energy to produce.\n\nRepair services aim at larger objects, from clothes and furniture to phones and washing machines. Many of these are discarded because of a minor fault that could be fixed in minutes by someone with the right skills. Repair cafés, where volunteers help people mend their belongings, also bring communities together and teach useful skills. Their reach, however, is limited, and manufacturers often make repair deliberately difficult.\n\nAlthough both measures are worthwhile, I believe banning single-use plastic would have the greater impact. It affects billions of items every year, requires no effort from individuals once it is in place, and sends a clear signal to manufacturers. Repair is an important part of changing our attitude to possessions, but it depends on goodwill, whereas a ban changes behavior whether people are enthusiastic or not.",
  ),
  essay(
    "attended a lecture on the benefits of learning languages",
    "What is the main benefit of learning a foreign language?",
    ["better job opportunities", "understanding other cultures", "keeping the brain active"],
    [
      "Employers always ask which languages you speak.",
      "You can't really know a country without its language.",
      "Learning a language keeps the mind young.",
    ],
    "In an age of instant translation apps, some people question whether learning a foreign language is still worthwhile. Two of its benefits, better job opportunities and a deeper understanding of other cultures, suggest that it remains extremely valuable.\n\nThe effect on employment is the most practical argument. Companies that trade internationally need staff who can build relationships with clients and partners abroad, and a candidate who speaks a second or third language often stands out. In some fields, such as tourism, diplomacy and international law, languages are essential. Translation software may handle simple exchanges, but it cannot yet replace the trust that comes from speaking to someone in their own language.\n\nUnderstanding other cultures is a less measurable but perhaps more profound benefit. A language carries a way of seeing the world: its humor, its forms of politeness and the things it finds important. Someone who has struggled to express themselves in another language also tends to become more patient and open-minded towards people who are learning their own.\n\nIn my view, cultural understanding is the more important benefit. Job opportunities matter, but they apply only to some people and some careers, and they may well change as technology develops. The ability to see the world through someone else's eyes, on the other hand, enriches every part of life, from travel and friendship to how we treat newcomers in our own communities. That is something no app can provide.",
  ),
  essay(
    "attended a panel discussion on how to improve life in villages",
    "What would do most to keep young people living in villages?",
    ["fast internet connections", "better bus services", "affordable homes"],
    [
      "Without good internet, nobody can work from home.",
      "Teenagers can't go anywhere without their parents.",
      "Holiday homes have pushed prices up.",
    ],
    "In many countries, villages are losing their young people to the cities, leaving behind an aging population and closing schools and shops. Two measures that could reverse this trend are fast internet connections and better bus services.\n\nFast internet has transformed the possibilities of rural life. Many jobs can now be done from home, at least for part of the week, which means that young professionals no longer have to choose between their career and the countryside. Reliable connections also allow village businesses to sell online and students to study remotely. Without them, a village is cut off from much of modern economic life.\n\nBetter bus services address a different kind of isolation. Teenagers without a driving license and adults who cannot afford a car depend on public transport to reach colleges, jobs, doctors and friends. In many rural areas, buses run only a few times a day, if at all, which makes independent life almost impossible without a car. Improving them, however, is expensive, as there are few passengers to pay for each route.\n\nOn balance, I believe fast internet would do more to keep young people in villages. It opens up work and education without the need to travel, and once installed, it serves everyone at relatively low cost. Buses remain important, especially for teenagers, but a village where young adults can earn a good living from home has a far better chance of surviving than one where they must leave every morning.",
  ),
  essay(
    "attended a seminar on how people can save energy at home",
    "Which measure would do most to reduce the energy used in homes?",
    ["grants for insulation", "smart meters that show energy use", "higher prices for energy"],
    [
      "Most heat escapes through walls and roofs.",
      "People don't know how much they are using.",
      "Higher prices hurt the poorest families most.",
    ],
    "Heating and powering homes accounts for a large share of the energy a country uses. Two measures for reducing it are grants for insulation and smart meters, and the contrast between them is instructive.\n\nInsulation tackles the physical cause of waste. In older houses, a great deal of heat escapes through roofs, walls and windows, so that families pay to warm the air outside. Insulating a loft or filling the walls can cut heating bills significantly for decades. Since the work is expensive, however, many households, particularly those on low incomes, cannot afford it without help, which is why grants are so important.\n\nSmart meters work on behavior. By showing how much energy is being used, and what it costs, they make an invisible resource visible. Some households discover that appliances left on standby or an overheated room are costing them far more than they realized. The difficulty is that interest in the display often fades after a few weeks, and a meter cannot change a poorly built house.\n\nIn my opinion, insulation grants would achieve far more. Smart meters encourage small savings that depend on people remembering to act, whereas insulation saves energy every day without any effort at all. Moreover, grants help the households that most need lower bills, making the measure fair as well as effective. Information has its place, but the most efficient energy is the energy that never leaves the house.",
  ),
  essay(
    "attended a lecture on how employers can keep their staff happy",
    "What do employers need to do to keep their staff?",
    ["offering flexible working hours", "providing training", "paying higher salaries"],
    ["People value time as much as money.", "Staff stay where they can grow.", "In the end, it always comes down to pay."],
    "Losing experienced staff is costly for any organization, both in money and in knowledge. Two ways in which employers can encourage people to stay are flexible working hours and opportunities for training.\n\nFlexible hours recognize that employees have lives outside work. Parents need to collect children from school, some people care for elderly relatives, and others simply work better early in the morning or late in the evening. When an employer trusts staff to organize their own time, they often respond with greater loyalty and productivity. Not every job allows flexibility, of course: a hospital or a shop must be staffed at particular hours.\n\nTraining, meanwhile, appeals to people's desire to develop. Employees who feel they are learning new skills and moving towards more responsible roles are less likely to look elsewhere. Training also benefits the employer directly, by creating a more capable workforce. The risk, which some employers fear, is that staff will take their new skills to a competitor.\n\nIn my view, training is the more important of the two. Flexibility makes a job more comfortable, but it does not make it more meaningful, and people who feel they are standing still will eventually leave, however convenient their hours. An employer who invests in its staff shows that it values their future, and in my experience that is what earns long-term commitment. The fear of training people who then leave is real, but not training them is a far greater risk.",
  ),
  essay(
    "attended a panel discussion on how communities can help older people",
    "How can communities best support older people living alone?",
    ["volunteer visiting schemes", "community centers with activities", "help with using technology"],
    [
      "Loneliness can be as harmful as illness.",
      "Older people want to be active, not just looked after.",
      "So many services are now only online.",
    ],
    "As people live longer, more older people find themselves living alone, often far from their families. Two ways in which communities can support them are volunteer visiting schemes and community centers offering activities.\n\nVisiting schemes match volunteers with older people who would otherwise see very few visitors. A weekly conversation over a cup of tea may seem a small thing, but for someone who has not spoken to anyone for days, it can be extremely important. Visitors also notice when something is wrong, such as an illness or a problem at home, and can alert others. Their limitation is that they depend on a steady supply of reliable volunteers.\n\nCommunity centers take a different approach. Rather than bringing company to people's homes, they invite older people out to take part in exercise classes, lunches, games and courses. This allows them to form friendships with one another and to remain active members of the community rather than simply receivers of help. However, centers are of little use to those who are too frail to leave home or have no means of getting there.\n\nIn my opinion, community centers are the more valuable of the two, at least for those who can reach them. They treat older people as participants with something to offer, and the friendships formed there continue outside. Visiting schemes remain essential for the most isolated, but where possible, helping people to stay active and connected is better than visiting them in their loneliness.",
  ),
  essay(
    "listened to a lecture on how to reduce food waste",
    "Which measure would do most to reduce food waste?",
    ["shops giving unsold food to charities", "clearer dates on packaging", "teaching people to plan meals"],
    [
      "Supermarkets throw away tons of good food every day.",
      "Nobody understands the dates on food.",
      "Most waste happens in our own kitchens.",
    ],
    "A remarkable proportion of the food produced in rich countries is never eaten. Two measures that could reduce this waste are requiring shops to give unsold food to charities and making the dates on packaging clearer.\n\nDonations from shops have an obvious appeal: food that would otherwise be thrown away is given to people who need it. Some countries already require large supermarkets to do this, and charities have received millions of meals as a result. The system does require organization, though, as food must be collected, stored and distributed quickly, and small charities may lack the space to do so.\n\nClearer dates, by contrast, target waste in people's homes, which in many countries accounts for the largest share of all. Many shoppers do not understand the difference between a date that marks when food is at its best and one that marks when it may no longer be safe, and so they throw away food that is perfectly good. A simpler system, or removing some dates altogether, could prevent a great deal of unnecessary waste.\n\nIn my view, clearer dates would have the greater effect. Donations from shops are admirable, but they deal with only a small fraction of the problem, whereas households throw away far more. Since a change to labels costs little and affects every purchase, it seems the most efficient way to make a real difference. Shops should still donate their surplus, but the biggest gains lie in our own kitchens.",
  ),
  essay(
    "attended a seminar on the role of sport in society",
    "What is the most important benefit of sport for society?",
    ["improving public health", "bringing communities together", "teaching young people teamwork"],
    [
      "Active people need fewer visits to the doctor.",
      "A local team gives a town something to share.",
      "On the field, children learn to work with others.",
    ],
    "Governments and local councils spend considerable sums on sport, and it is fair to ask what society gains in return. Two benefits are often put forward: improved public health and the way sport brings communities together.\n\nThe health argument is the easiest to measure. Regular physical activity reduces the risk of many serious illnesses and helps people to remain independent in old age. A population that takes regular exercise places less pressure on hospitals and doctors, which saves public money. However, the people who play sport are often those who were already healthy, while those who would benefit most may never take part.\n\nThe social benefit is less tangible but no less real. A local football club, a weekend park run or a town's annual race gives people of different ages and backgrounds a shared interest and a reason to meet. In places where traditional meeting points, such as shops and churches, have declined, sports clubs may be among the few remaining institutions that bring neighbors together.\n\nIn my view, bringing communities together is the more important benefit. Health matters greatly, but there are many other ways to improve it, from diet to medical care. Few institutions, on the other hand, are as good as sport at connecting people who would otherwise never meet. In an age when many people feel isolated, that sense of belonging may be what society most needs from sport.",
  ),
  essay(
    "attended a lecture on improving road safety",
    "Which measure would do most to make roads safer?",
    ["lower speed limits in towns", "more cameras to catch dangerous drivers", "better training for new drivers"],
    [
      "A few kilometers per hour make all the difference in a crash.",
      "Drivers only slow down where they will be caught.",
      "Most accidents involve young, inexperienced drivers.",
    ],
    "Every year, road accidents kill and injure large numbers of people, many of them pedestrians and cyclists. Two ways of reducing this toll are lower speed limits in towns and better training for new drivers.\n\nLower speed limits address the severity of accidents as well as their frequency. A pedestrian hit by a car at thirty kilometers per hour is much more likely to survive than one hit at fifty, and slower traffic gives everyone more time to react. Towns that have reduced their limits have generally seen fewer serious injuries. The difficulty lies in enforcement: limits that are not respected achieve little.\n\nBetter training focuses on the drivers most at risk. Young drivers are involved in a disproportionate number of accidents, often because they have passed their test without experience of driving at night, in bad weather or on fast roads. Longer training periods, or restrictions in the first year, could help them to develop judgment before they face the most dangerous situations alone.\n\nOn balance, I believe lower speed limits in towns would save more lives. Training improves the skills of a particular group, but speed affects every journey and every road user, and its effect on the outcome of a collision is beyond dispute. Moreover, towns are where cars meet the most vulnerable road users. Training should certainly be improved, but no amount of skill can change the physics of a car striking a person at speed.",
  ),
  essay(
    "attended a panel discussion on the future of the high street",
    "What would do most to keep town centers alive?",
    ["lower rents for small shops", "turning empty shops into homes", "more markets and events"],
    [
      "Rents are driving independent shops away.",
      "Town centers need people living in them.",
      "People come for an experience, not just to shop.",
    ],
    "Across many countries, town centers are in decline, with empty shops and quiet streets where crowds once gathered. Two ideas for reviving them are converting empty shops into homes and holding more markets and events.\n\nTurning empty shops into homes accepts that town centers can no longer depend on shopping alone. People living in the center create life at all hours: they walk the streets, use cafés and local services, and make the area feel safer in the evening. Converting buildings also puts empty property to use instead of leaving it to decay. The risk is that, if too many shops disappear, the center may become a purely residential area with nothing to attract visitors.\n\nMarkets and events offer something that online shopping cannot: an experience. A weekly food market, a festival or an open-air concert gives people a reason to come into town, and while they are there, they may visit other shops and restaurants. Events can also help a town develop a distinctive identity. Their effect, however, is often temporary, with streets emptying again once the event is over.\n\nIn my opinion, turning empty shops into homes would do more to keep town centers alive. Events bring visitors occasionally, whereas residents bring life every day of the year, and their presence supports the businesses that remain. A town center where people live, work and shop is far more resilient than one that relies on attracting crowds for special occasions.",
  ),
  essay(
    "attended a seminar on the use of technology in education",
    "How can technology best be used in schools?",
    ["online practice that adapts to each student", "video lessons from expert teachers", "computers for every student"],
    [
      "Every student learns at a different speed.",
      "Not every school has an expert in every subject.",
      "A device on every desk is a distraction on every desk.",
    ],
    "Schools have invested heavily in technology, sometimes with disappointing results. Two uses of technology seem especially promising, however: online practice that adapts to each student and video lessons from expert teachers.\n\nAdaptive practice responds to a problem every teacher recognizes: in a class of thirty, some students are bored while others are lost. Software that adjusts the difficulty of each question according to previous answers allows students to work at their own pace, revising what they have not yet mastered and moving on when they are ready. It also gives teachers detailed information about where each student is struggling. Its limitation is that it works best for subjects with clear right answers, such as mathematics.\n\nVideo lessons, on the other hand, can bring outstanding teaching to schools that lack specialist staff. A small rural school without a physics teacher, for instance, could use recorded lessons from an expert, while a local teacher supervises and answers questions. Students can also replay explanations they did not understand the first time. Nevertheless, watching a video is a passive experience, and many students find it hard to concentrate on a screen for long.\n\nIn my view, adaptive practice is the more valuable use of technology. Students learn far more by doing than by watching, and practice that meets each learner at the right level is something a single teacher cannot easily provide. Video lessons are useful where expertise is lacking, but adaptive practice improves learning in every classroom.",
  ),
  essay(
    "attended a lecture on how to encourage people to volunteer",
    "What would encourage more people to do voluntary work?",
    ["flexible, short-term roles", "recognition such as certificates", "time off work for volunteering"],
    [
      "Few people can promise every Saturday for a year.",
      "Volunteers like to feel their work is valued.",
      "People would volunteer if they had the time.",
    ],
    "Charities and community groups depend heavily on volunteers, yet many find it increasingly difficult to recruit them. Two possible solutions are offering more flexible, short-term roles and giving employees time off work to volunteer.\n\nFlexible roles respond to the way people live today. Many are willing to help, but cannot commit to a fixed time every week for months on end, especially if they work irregular hours or care for family members. Roles that can be done for a single day, or from home, open volunteering to a much wider range of people. Organizations may find them harder to manage, though, since short-term volunteers need training and supervision each time.\n\nTime off work addresses the lack of time directly. Some employers already give staff a few paid days a year to spend on volunteering, which allows people to help without sacrificing their weekends. Such schemes can also benefit companies, by improving staff morale and their reputation in the community. Their reach, however, is limited to those whose employers choose to offer them.\n\nIn my opinion, flexible roles are the more important measure. Time off work helps only some employees, whereas flexibility makes volunteering possible for students, parents, retired people and workers alike. Moreover, people who have a good first experience in a short role often go on to commit more time later. By lowering the barrier to entry, charities can turn many occasional helpers into loyal, long-term volunteers.",
  ),
];

/** part2 builds a task of Part 2 from the situation, the kind of text and a model. */
function part2(situation: string, kind: string, model: string): WritingItem {
  return { task: `${situation}\n\nWrite your ${kind} in 220 to 260 words.`, model };
}

const part2Bank: readonly WritingItem[] = [
  part2(
    "Your college wants to improve its library and has asked students for ideas. Write a **proposal** for the principal, explaining what is wrong with the library at present, suggesting two or three improvements and saying how students would benefit.",
    "proposal",
    "Proposal for Improving the College Library\n\nIntroduction\nThe purpose of this proposal is to outline the main problems with the college library and to suggest how it could better meet students' needs. It is based on a short survey of sixty students.\n\nCurrent problems\nThe most common complaint concerns space. During exam periods, it is almost impossible to find a seat after ten in the morning, and many students give up and study at home. Secondly, the library closes at six, just when many students finish their classes. Finally, a number of respondents mentioned that the collection of recent books in subjects such as computing and psychology is very limited.\n\nSuggested improvements\nThe large storage room on the ground floor could be cleared and turned into a quiet study area with around forty additional desks. Extending opening hours until nine in the evening, at least during the exam period, would also make a significant difference, and could be managed by employing students as assistants. In addition, a small annual budget could be set aside for books recommended by students and teachers.\n\nBenefits\nThese changes would give students a calm place to work at times that suit them, which is particularly important for those who share small rooms at home. A more up-to-date collection would also reduce the cost of buying expensive textbooks.\n\nRecommendation\nI would recommend beginning with the longer opening hours, as this could be introduced quickly and at little cost, while the other changes are planned.",
  ),
  part2(
    "The organizers of a young people's environmental project in your town want to know how well it worked. Write a **report** for the organizers, describing what the project did, assessing how successful it was and recommending how it could be improved next year.",
    "report",
    "Report on the Green Streets Project\n\nIntroduction\nThis report describes the Green Streets project, which ran from March to September, assesses its success and makes recommendations for next year. It draws on my own experience as a volunteer and on conversations with other participants.\n\nWhat the project did\nAround fifty young people took part. The main activities were planting trees and flowers along three streets in the town center, organizing monthly litter collections and running a stall at the Saturday market to explain the project to residents.\n\nHow successful it was\nIn many respects, the project was a success. Over two hundred plants were added to streets that previously had none, and the litter collections removed a considerable amount of rubbish from the river bank. Residents were generally enthusiastic, and several shops offered water for the plants during the summer. However, attendance fell sharply after June, partly because of exams and partly because volunteers felt there was little variety in the tasks. In addition, some plants died in the hot weather because nobody was responsible for watering them.\n\nRecommendations\nFirstly, I would recommend giving each street a small team of volunteers who take responsibility for its plants throughout the summer. Secondly, the activities could be made more varied, for example by including workshops on building bird boxes or visits to a local nature reserve. Finally, the project should avoid the exam period when planning major events. With these changes, I believe the project could be even more successful next year.",
  ),
  part2(
    "An international magazine has asked readers to send in **reviews** of a book that changed the way they think. Write a review, describing the book briefly, explaining how it changed your thinking and saying who else would benefit from reading it.",
    "review",
    "A Book That Taught Me to Slow Down\n\nI picked up *The Quiet Hours* on a friend's recommendation, expecting an ordinary self-help book full of tips for being more productive. What I found was something far more thoughtful, and it has genuinely changed the way I spend my days.\n\nThe author, a former doctor, writes about the year she spent recovering from exhaustion after working too hard for too long. Rather than lecturing the reader, she describes her own slow return to health: learning to walk without checking her phone, rediscovering the pleasure of cooking, and noticing the seasons change in her small garden. Each chapter ends with a short reflection rather than a list of rules, which makes the book feel like a conversation with a wise friend.\n\nBefore reading it, I measured a good day by how much I had done. I filled every spare minute with study, messages or entertainment, and I was always slightly tired. The book made me realize that rest is not wasted time but a necessary part of doing anything well. I now take a walk every evening without headphones, and I am surprised by how much clearer my thinking has become.\n\nThe book is not perfect. Some chapters repeat earlier ideas, and readers looking for scientific evidence may find it too personal. Nevertheless, I would warmly recommend it to students under pressure, busy parents and anyone who feels that life is rushing past them. It is short, gentle and, in its quiet way, quite powerful.",
  ),
  part2(
    "You recently stayed in a hotel abroad with your family, and you were disappointed with several aspects of the stay. Write a **letter** to the hotel manager, explaining what the problems were, how they affected your stay and what you would like the hotel to do.",
    "letter",
    "Dear Mr. Laurent,\n\nI am writing to express my disappointment with my family's recent stay at the Hotel Belvedere from 2 to 9 August, and to ask what action you intend to take.\n\nWe chose your hotel because your website promised quiet rooms with a sea view and a swimming pool open throughout the day. Unfortunately, our experience was quite different. Our room looked directly onto the car park, and when I asked to change it, I was told that no other rooms were available, although I later learned that several sea-view rooms were empty. Furthermore, the pool was closed for repairs for four of our seven days, without any warning or apology.\n\nThese problems had a considerable effect on our holiday. My children, who had been looking forward to swimming every day, were extremely disappointed, and we were obliged to spend money on trips to a public pool some distance away. The noise from the car park, which continued late into the night, also meant that none of us slept well.\n\nI appreciate that repairs are sometimes necessary, but I believe guests should be informed in advance so that they can make other arrangements. In the circumstances, I would ask you to refund part of the cost of our stay, which I consider a reasonable response to a holiday that did not match what was advertised.\n\nI look forward to hearing from you within the next two weeks.\n\nYours sincerely,\nElena Marković",
  ),
  part2(
    "This is part of an email you have received from an English friend, Alex:\n\n*I've been offered a place on a year-long volunteering program abroad, but I'd have to put off starting university. My parents think it's a waste of time. What do you think I should do? What would I gain, and what should I think about before deciding?*\n\nWrite your **email** in reply.",
    "email",
    "Hi Alex,\n\nThanks for your email, and congratulations on being offered a place! It's a big decision, so I'm glad you're thinking it through carefully.\n\nHonestly, I don't think a year like that would be a waste of time at all. You'd come back with experiences most people your age simply don't have: living in another culture, probably learning a new language and taking responsibility for real work. My cousin spent a year teaching in a village school before university, and she says it made her far more confident and independent. She also found it much easier to focus on her studies afterwards, because she knew exactly why she was there.\n\nThat said, there are a few things I'd think about before you decide. First, check that the university will definitely keep your place for a year, and get that in writing. Second, find out exactly what the program involves and who runs it, because some are much better organized than others. It might be worth talking to people who have already done it. And finally, think about the money: will you need to pay for flights or accommodation, and can you afford it?\n\nAs for your parents, I suspect they're mainly worried you won't go back to studying. If you show them you've got a clear plan, they might be more convinced.\n\nWhatever you choose, let me know how it goes!\n\nAll the best,\nSofia",
  ),
  part2(
    "Your town council wants to make better use of an empty building in the town center and has invited residents to send ideas. Write a **proposal** for the council, describing the building's possible use, explaining who would benefit and suggesting how the project could be funded.",
    "proposal",
    "Proposal: A Community Hub for the Old Post Office\n\nPurpose\nThis proposal suggests turning the former post office on Market Street, which has been empty for three years, into a community hub. It outlines how the building could be used, who would benefit and how the project might be funded.\n\nProposed use\nThe ground floor, with its large windows, would make an ideal café and meeting space, open to everyone during the day. The upper floor could be divided into three rooms available for hire by local groups, such as language classes, youth clubs and support groups for parents. One room could also serve as a small shared office for people who work from home and would welcome company.\n\nWho would benefit\nAt present, the town has no central, affordable place for groups to meet, and many rely on the church hall, which is often fully booked. Young people in particular have few places to go in the evenings apart from the street. A hub would also bring more people into the town center, which would help the shops nearby.\n\nFunding\nThe initial cost of repairs could be met through a combination of a council grant and contributions from local businesses, several of which have already expressed interest. Once open, the hub could largely pay for itself through the café and the hire of rooms.\n\nRecommendation\nI would recommend that the council hold a public meeting to gather further ideas before reaching a decision. With careful planning, the old post office could once again become the heart of our town.",
  ),
  part2(
    "You recently attended a music festival. A website for young people has asked readers to write **reviews** of festivals they have been to. Write a review, describing the festival, saying what was good and what could be better, and whether you would recommend it.",
    "review",
    "Riverside Sounds: Great Music, Shame About the Queues\n\nRiverside Sounds, held over three days in a park on the edge of the city, has quickly become one of the most talked-about festivals of the summer. Having finally been this year, I can see why, although it is far from perfect.\n\nThe setting is genuinely beautiful. Three stages are spread along the river, and watching a band as the sun sets over the water is an experience I will not forget. The line-up was impressively varied, mixing well-known names with young local bands, and the smaller stage in particular offered some wonderful surprises. I also appreciated the festival's efforts to reduce waste: cups were reusable, and there were plenty of water points where you could refill bottles for free.\n\nUnfortunately, the organization did not always live up to the music. On the first evening, I spent almost an hour queueing to get in, and the food stalls were so crowded that many people missed the start of the main performances. The toilets, as at most festivals, were best avoided. Ticket prices are also high, which may put off students.\n\nWould I recommend it? Yes, but with some advice. Arrive early on the first day, bring your own snacks if you can, and spend time at the smaller stages rather than following the crowds. If the organizers can solve the problems with queues next year, Riverside Sounds could become one of the best festivals in the country.",
  ),
  part2(
    "You are a member of a student committee. The director of your language school wants to know how students feel about the school's social program. Write a **report** for the director, describing the current program, saying how students feel about it and recommending changes.",
    "report",
    "Report on the Student Social Program\n\nIntroduction\nThe aim of this report is to describe the school's current social program, summarize students' views of it and recommend some changes. The information was gathered through a questionnaire completed by seventy students and through informal discussions.\n\nThe current program\nAt present, the program consists of a weekly film evening, a monthly trip to a place of interest and an end-of-term party. Activities are advertised on the noticeboard in the main hall.\n\nStudents' views\nOverall, students value the program, and the monthly trips are particularly popular, as they provide a chance to see the region and practice English outside the classroom. The film evenings, however, attract very few people. Many students said the films were old and that the evenings felt rather passive. A second common complaint was that information is hard to find: several students only discovered activities after they had taken place. Finally, a number of older students felt that the program was aimed mainly at teenagers.\n\nRecommendations\nFirstly, I would suggest replacing the film evening with more active events, such as a quiz night, a cooking evening or conversation sessions with local volunteers. Secondly, activities should be announced through the school's messaging app as well as the noticeboard, so that all students are informed in good time. Thirdly, it would be worth offering at least one activity each month designed specifically for adult students. If these changes are made, I am confident that participation would increase significantly.",
  ),
  part2(
    "You have seen this announcement on an English-language website for teachers and students:\n\n**Reviews wanted: a learning app.** Many people use apps to learn languages, music or other skills. Write a review of an app you have used, saying what it does well, where it falls short and who would find it most useful.\n\nWrite your **review**.",
    "review",
    "Practice Makes Progress: A Review of NoteByNote\n\nLike many adults who gave up piano lessons as a child, I have always regretted it. Last year I decided to try again with NoteByNote, an app that claims to teach the piano to complete beginners in just fifteen minutes a day. After eight months of regular use, here is my verdict.\n\nThe app's greatest strength is the way it listens. Using your phone's microphone, it recognizes the notes you play and gives instant feedback, highlighting mistakes and slowing down passages you find difficult. Lessons are short and carefully ordered, so that each new skill builds on the last, and the songs range from classical pieces to film music. I was surprised by how quickly I was able to play simple tunes with both hands.\n\nHowever, the app has clear limitations. It is excellent at teaching which notes to play, but much weaker on how to play them: it cannot see whether your hands are in the right position, and bad habits can develop without anyone noticing. The monthly subscription is also rather expensive, and some of the most interesting songs are only available at an even higher price.\n\nOverall, NoteByNote is an enjoyable and well-designed tool for adult beginners who want to play for pleasure, especially those who cannot fit regular lessons into a busy schedule. Anyone hoping to play seriously, though, should combine it with at least occasional lessons from a real teacher, who can correct what the app cannot see.",
  ),
  part2(
    "You have seen this advertisement in an international newspaper:\n\n**Wanted: young guides for a city museum.** We are looking for people aged 18 to 25 to show international visitors around our museum during the summer. Applicants should speak English well and be good at working with people. Write to the museum director explaining why you would be suitable.\n\nWrite your **letter** of application.",
    "letter",
    "Dear Director,\n\nI am writing to apply for the position of summer guide at the City Museum, which I saw advertised in last Saturday's edition of The International Times.\n\nI am twenty years old and currently in my second year of a degree in history at the local university, where I am particularly interested in the history of our city's port and trade. I have visited the museum many times, and I would welcome the opportunity to share my enthusiasm for its collections with visitors from abroad.\n\nMy English is fluent: I passed the C1 Advanced examination last year, and I spent four months studying in Ireland on an exchange program. I also speak some Spanish, which may be useful with visitors from Latin America and Spain.\n\nAs regards working with people, I have considerable experience. For the past two summers, I have worked at the tourist information center near the station, where I dealt with a wide variety of questions from international visitors, often under pressure during busy periods. I also lead a weekly reading group for children at the city library, which has taught me how to make information interesting for different audiences.\n\nI am friendly, reliable and patient, and I enjoy explaining things in a clear and engaging way. I am available from the beginning of June until the end of September and would be happy to attend an interview at any time.\n\nThank you for considering my application.\n\nYours faithfully,\nDaniel Novak",
  ),
  part2(
    "Your college is planning to celebrate its fiftieth anniversary and has asked students to suggest how. Write a **proposal** for the college principal, suggesting two or three events, explaining why they would be suitable and saying how students could be involved.",
    "proposal",
    "Celebrating Fifty Years: A Student Proposal\n\nIntroduction\nThis proposal puts forward three ideas for celebrating the college's fiftieth anniversary, based on suggestions gathered from the student council. Each aims to involve current students while recognizing the college's history.\n\nAn exhibition of the college's history\nThe library could host an exhibition of photographs, documents and objects from the past fifty years. Former students and staff could be invited to lend items and record short interviews about their memories. History and media students could research and design the exhibition as part of their coursework, which would give them practical experience while creating something of lasting value.\n\nA day of open workshops\nOn one Saturday, each department could run short, practical workshops open to local residents, from science experiments to cooking and drama. This would show the community what the college offers today and might attract future students. Current students would act as assistants and guides.\n\nA celebration concert\nFinally, an evening concert in the main hall could bring together current students and former students who have gone on to perform professionally. Music students could rehearse with them in the weeks beforehand, which would be an inspiring opportunity.\n\nConclusion\nI believe these events would together celebrate the college's past, present and future. If the principal approves them in principle, I would recommend setting up a small committee of staff and students to plan them in detail. Student volunteers have already said they would be eager to help.",
  ),
  part2(
    "You recently took part in a week-long exchange with a school in another country. Write a **report** for your school's head teacher, describing the activities, assessing what students gained and recommending whether the exchange should continue.",
    "report",
    "Report on the Exchange with Lindenberg School\n\nIntroduction\nThis report describes the exchange visit to Lindenberg School in March, assesses its value for the twenty students who took part and makes a recommendation about its future. It is based on my own experience and on feedback from the other participants.\n\nActivities\nDuring the week, we stayed with host families and attended lessons with our exchange partners each morning. In the afternoons, the school organized a range of activities, including a visit to a local factory, a joint science project and a guided tour of the old town. On the final evening, both groups performed songs and short scenes at a farewell party.\n\nWhat students gained\nThe most significant benefit was the improvement in students' confidence in speaking the language. Living with a family meant we had to communicate in real situations, and many of us were surprised by how much we could manage. Students also gained an insight into a different education system: several were struck by how much more independent study was expected there. Not all aspects were positive, however. A few students found the schedule tiring, and two felt their host families had not been well prepared.\n\nRecommendations\nI strongly recommend that the exchange should continue. To improve it, I would suggest providing host families with more information in advance and including one free afternoon in the timetable. It would also be beneficial to hold a meeting beforehand at which students can ask questions about what to expect.",
  ),
  part2(
    "A cultural website has asked readers to send **reviews** of a museum or exhibition they have visited recently. Write a review, describing what you saw, commenting on how it was presented and saying who would enjoy it.",
    "review",
    "Under the Sea, Under the City: The New Water Gallery\n\nThe city's science museum has spent two years and a considerable sum creating its new Water Gallery, and the result is one of the most absorbing exhibitions I have visited for a long time.\n\nThe gallery follows the journey of water from rain falling on the hills to the taps in our kitchens and, eventually, out to sea. The first room recreates a mountain stream, complete with the sound of running water, while later rooms explore the hidden tunnels and treatment works beneath the city. The final section, on the oceans, includes a large tank of fish native to our coast, which younger visitors found irresistible.\n\nWhat impressed me most was the presentation. Instead of long texts, information is given through models that can be operated, short films and questions that encourage visitors to think. One display, which shows how much water is needed to produce everyday items such as a cotton shirt, stopped almost everyone in their tracks. The lighting and design are also excellent, giving each room its own atmosphere.\n\nMy only criticisms are that the gallery becomes very crowded at weekends, and that some of the more detailed displays are placed too high for children to see easily.\n\nOverall, this is an exhibition that manages to be both entertaining and genuinely thought-provoking. Families with children over six will find plenty to enjoy, but adults visiting alone should not be put off: I learned a great deal, and I will certainly return.",
  ),
  part2(
    "You recently bought a laptop online, and it has developed several faults. Write a **letter** to the company's customer service department, explaining what you bought, describing the problems and saying what you expect the company to do.",
    "letter",
    "Dear Sir or Madam,\n\nI am writing to complain about a laptop I purchased from your website on 14 October (order number 58217), and to request a replacement.\n\nI chose this model because it was described as suitable for students, with a battery that would last a full day and a reliable keyboard. Within three weeks of delivery, however, it developed a number of faults which make it practically unusable for my studies.\n\nFirstly, the battery lasts no more than two hours, even when the laptop is only being used to write documents. Secondly, several keys on the keyboard have stopped working consistently, so that letters are missed when I type. Finally, the laptop switches itself off without warning, and on two occasions I have lost work as a result.\n\nI contacted your helpline on 6 November and was advised to update the software, which I did immediately. Unfortunately, this has made no difference. I was then told that I would have to send the laptop away for repair, which could take up to four weeks. As I have important assignments to submit before the end of term, this is not an acceptable solution.\n\nSince the faults appeared so soon after purchase, I believe I am entitled to a replacement. I would therefore be grateful if you could arrange for a new laptop to be delivered and the faulty one to be collected as soon as possible.\n\nI look forward to your prompt reply.\n\nYours faithfully,\nLiu Yang",
  ),
  part2(
    "This is part of an email you have received from your English-speaking friend, Morgan:\n\n*I'm going to be living in your country for six months next year for work. I'm a bit worried about fitting in. What should I know about everyday life there? How can I make friends and avoid making mistakes?*\n\nWrite your **email** in reply.",
    "email",
    "Dear Morgan,\n\nWhat exciting news! Six months is long enough to really get to know a place, and I'm sure you'll fit in better than you expect.\n\nAs for everyday life, the first thing you'll notice is the timing. People here eat late, often around nine in the evening, and many shops close for a couple of hours after lunch, so it's worth planning your errands around that. Public transport is excellent and cheap, so you won't need a car, but do remember to validate your ticket before getting on the train, because the fines are surprisingly high.\n\nMaking friends is easier than people imagine, as long as you take the first step. Colleagues often go for a coffee together in the morning, and accepting those invitations is the quickest way to get to know people. You could also join a club or a class: there are language exchange evenings in most cities, where locals practice English and you could pick up some of our language at the same time.\n\nIn terms of avoiding mistakes, people here tend to be quite formal at first, so use surnames with older people until they invite you to do otherwise. And don't be offended if people stand closer to you or interrupt in conversation; it's simply a sign that they're interested.\n\nAbove all, don't worry about getting things wrong. People will appreciate your efforts, especially if you try a few words of the language.\n\nLet me know when you arrive, and we'll meet up!\n\nWarm wishes,\nAna",
  ),
  part2(
    "The sports center in your area is planning changes and has asked users for their views. Write a **proposal** for the manager, describing what the center offers now, identifying what could be improved and recommending changes that would attract more young people.",
    "proposal",
    "Proposal for Attracting Young People to Westside Sports Center\n\nIntroduction\nThis proposal describes the center's current facilities, identifies areas for improvement and recommends changes designed to attract more people aged between sixteen and twenty-five. It reflects the views of friends and fellow users I spoke to.\n\nWhat the center offers\nThe center has a well-equipped gym, a swimming pool and a large sports hall used mainly for basketball and badminton. Classes, such as yoga and aerobics, are offered in the mornings and early evenings.\n\nAreas for improvement\nAlthough the facilities are good, few young people use them. The most frequently mentioned obstacle is cost: a monthly membership is beyond the reach of many students. In addition, the classes are held at times when most students are still at school or college, and the program has changed little in recent years. Several people also commented that the center is poorly promoted on social media, so they are simply unaware of what it offers.\n\nRecommendations\nFirstly, I would recommend introducing a reduced student membership, perhaps limited to quieter times of day so that it does not affect income from other members. Secondly, the center could offer classes that appeal to young people, such as climbing, dance or martial arts, in the later evening. Finally, a more active presence on social media, with photographs of events and offers, would help to raise awareness.\n\nConclusion\nThese relatively inexpensive changes would make the center far more attractive to young people, who could become loyal members for many years.",
  ),
  part2(
    "You are on the student council of your college. The principal has asked for a **report** on how students use the college's outdoor spaces. Write the report, describing how the spaces are used at present, identifying any problems and suggesting improvements.",
    "report",
    "Report on the Use of Outdoor Spaces\n\nIntroduction\nThe purpose of this report is to describe how students currently use the college's outdoor spaces, to identify the main problems and to suggest improvements. The findings are based on observation over two weeks and a short survey of students.\n\nCurrent use\nThe college has three main outdoor areas: the front lawn, the courtyard behind the canteen and the sports field. The lawn is popular at lunchtime in fine weather, when students eat and relax there. The courtyard, by contrast, is used mainly as a shortcut between buildings, while the sports field is used almost exclusively for timetabled lessons.\n\nProblems\nThe main problem is a lack of seating. On sunny days, many students sit on the ground or return inside because there is nowhere to sit. Secondly, there is no shelter, so the outdoor spaces are of little use in wet or very hot weather. Several students also pointed out that the courtyard is gray and unattractive, with nothing to encourage anyone to stay.\n\nSuggested improvements\nI would recommend installing benches and tables on the lawn and in the courtyard, and building a simple covered area so that students can be outside whatever the weather. The courtyard could be made more welcoming with plants, perhaps maintained by the gardening club. Finally, the sports field could be opened at lunchtime for informal games. These changes would encourage students to spend more time outdoors, which would benefit both their health and their concentration.",
  ),
  part2(
    "A website about travel has asked readers to write **reviews** of a restaurant or café that offers something unusual. Write a review, describing the place and its food, saying what makes it unusual and whether you would recommend it.",
    "review",
    "Breakfast in the Library: A Review of The Reading Room\n\nTucked away on a side street near the university, The Reading Room looks from outside like an ordinary bookshop. Step inside, however, and you will find one of the most unusual and charming cafés in the city.\n\nWhat makes it special is that the café and the bookshop are one and the same. The walls are lined with shelves of second-hand books, and customers are encouraged to take any book they like to their table while they eat. If you become absorbed, you can buy it at the counter for a few euros, or simply leave a bookmark and return to it on your next visit. The atmosphere is calm and friendly, and conversation tends to be quiet, which suits it perfectly.\n\nThe food is simple but carefully prepared. Breakfasts are the highlight: the homemade bread, served with local cheese and fruit, is excellent, and the pancakes are generous and light. Lunch is limited to a few soups and salads, which change every day according to what is in season. Prices are reasonable, although the coffee is slightly expensive for its size.\n\nThe main drawback is space. With only a dozen tables, the café fills quickly, and at weekends you may have to wait.\n\nI would strongly recommend The Reading Room to anyone who enjoys books, good food and a peaceful place to spend an hour. Go on a weekday morning, choose a novel from the shelves, and you may find it difficult to leave.",
  ),
  part2(
    "You have read an article in an English-language newspaper claiming that young people today are not interested in politics or in their local community. Write a **letter** to the editor, responding to the article and giving examples of how young people are involved.",
    "letter",
    'Dear Editor,\n\nI am writing in response to the article "A Generation That Doesn\'t Care", which appeared in your newspaper last Tuesday. As a nineteen-year-old who is actively involved in my local community, I found its claims both inaccurate and unfair.\n\nThe article suggests that because fewer young people join political parties or attend council meetings, they have no interest in public life. In my view, this confuses one particular form of involvement with involvement as a whole. Many young people may not join parties, but they are deeply engaged with issues that affect them, from the environment to housing and mental health.\n\nIn my own town, for instance, a group of students organized a campaign last year to save a local park from development. They collected over three thousand signatures, spoke at a public meeting and eventually persuaded the council to change its plans. Similarly, young volunteers run a weekly homework club for children from low-income families and help at the food bank every Saturday.\n\nIt is also worth noting that young people often express their views in ways that older generations may not notice, such as through online campaigns or by choosing carefully what they buy. These are not signs of indifference but of a different approach to change.\n\nI would therefore urge your writer to look beyond traditional measures before drawing such sweeping conclusions. Young people care a great deal; they simply show it in their own way.\n\nYours faithfully,\nRaj Patel',
  ),
  part2(
    "This is part of an email you have received from a former teacher, Ms. Hughes, who is writing a guide for students who are about to leave school:\n\n*I'd love to include advice from former students. What was the most difficult thing about your first year after school, how did you deal with it, and what would you tell students who are about to leave?*\n\nWrite your **email** in reply.",
    "email",
    "Dear Ms. Hughes,\n\nThank you for your email. I'm delighted to hear about the guide, and I'm very happy to contribute, as it's exactly the kind of advice I wish I'd had.\n\nThe most difficult thing about my first year at university, without a doubt, was managing my own time. At school, every hour was planned for us, and teachers reminded us about deadlines. Suddenly, I had only twelve hours of classes a week and a great deal of freedom. For the first two months, I filled that freedom with almost everything except studying, and I ended up writing two essays in a single, rather desperate weekend.\n\nAfter that, I realized I needed to treat university more like a job. I started working in the library from nine until five on weekdays, even when I had no classes, and kept my evenings and weekends free. I also began writing all my deadlines in one calendar, with my own earlier deadlines a week before the real ones. It sounds simple, but it transformed both my results and my stress levels.\n\nMy advice to students about to leave would be to plan your week before it plans you, and not to be afraid to ask for help. University staff are generally very approachable, but they won't come looking for you if you are struggling. I'd also encourage them to join at least one club in the first few weeks, as it's the easiest way to make friends.\n\nI hope this is useful. Please give my best wishes to everyone at school.\n\nKind regards,\nTom Chen",
  ),
];

/** caeEssay is Part 1 of C1 Advanced Writing, judged by a model. */
export const caeEssay: TopicDef = judgedExamTopic({
  id: "cae-writing-an-essay",
  title: t("C1 Advanced Writing Part 1: the Essay", "C1 Advanced 写作第 1 部分：议论文"),
  summary: t(
    "Write an essay of 220 to 260 words that discusses two of three points and says which matters more, as in Part 1 of C1 Advanced Writing.",
    "按照 C1 Advanced 写作第 1 部分的要求，写一篇 220 至 260 词的议论文：讨论三点中的两点，并说明哪一点更重要。",
  ),
  intro: t(
    "At B2 the essay used both notes and added an idea of your own. At C1 you choose **two** of three points, weigh them against each other and say which is more important, in 220 to 260 words: an argument, not a list.",
    "在 B2，议论文要用上两点提示并加一个自己的观点。到了 C1，你要从三点中**选两点**，相互比较，再说明哪一点更重要，篇幅 220 至 260 词：这是论证，不是罗列。",
  ),
  prerequisites: ["fce-writing-an-essay"],
  encompasses: [{ topic: "fce-writing-an-essay", weight: 0.4 }],
  criteria: ["cae-essay-points", "cae-register-and-range", "cae-organized"],
  point: {
    id: "essay",
    title: t("Two points weighed against each other", "两点相互比较"),
    explanation: t(
      "Part 1 is compulsory. The task names a question, three points and three opinions heard in a discussion. Choose the two points you can say most about, and plan four or five paragraphs in about 45 minutes:\n\n1. **Introduction**: why the question matters, and which two points you will compare.\n2. **The first point**: how it works, with a reason or an example, and one weakness.\n3. **The second point**, the same way, contrasting it with the first (*by contrast*, *on the other hand*).\n4. **Conclusion**: say which point is more important and **why**, comparing the two directly rather than repeating them.\n\nUse the opinions only as ideas, in your own words. Write in a formal or neutral style for a teacher, with a range of structures (*Where fares have been cut, …*; *Not only … but also …*) and precise words.\n\n> **Watch out.** Discuss two points, not three, and do not stop at describing them: an essay that never says which is more important, or gives no reason, does not complete the task.",
      "第 1 部分是必答题。任务给出一个问题、三点提示和讨论中听到的三种意见。选出你最有话可说的两点，用约 45 分钟安排四到五段：\n\n1. **引言**：说明这个问题为什么重要，以及你要比较哪两点。\n2. **第一点**：它如何起作用，配上理由或例子，再指出一个不足。\n3. **第二点**：同样处理，并与第一点对比（*by contrast*、*on the other hand*）。\n4. **结论**：说明哪一点更重要以及**为什么**，直接比较两点，而不是把它们重复一遍。\n\n那些意见只能当作思路，要用自己的话表达。用适合写给老师的正式或中性文体，句式多样（*Where fares have been cut, …*；*Not only … but also …*），用词准确。\n\n> **注意。** 讨论两点，不要写三点；也不要只停留在描述：如果始终不说哪一点更重要，或者不给理由，就没有完成任务。",
    ),
  },
  question: t(
    "Write an essay of 220 to 260 words in English for the task below, as in Part 1 of C1 Advanced Writing. You have about 45 minutes.",
    "按照 C1 Advanced 写作第 1 部分的要求，用英语就下面的任务写一篇 220 至 260 词的议论文。时间约 45 分钟。",
  ),
  bank: essayBank,
  limits: { minWords: 220, maxChars: 2200 },
  xp: 35,
  what: t("essay", "议论文"),
  check: t(
    "Confirm your essay is 220–260 words, discusses exactly two of the three points, and ends by saying which is more important and why, in a formal style with varied structures.",
    "核对议论文在 220–260 词之间，恰好讨论了三点中的两点，结尾说明哪一点更重要及其理由，文体正式，句式多样。",
  ),
});

/** caePart2 is Part 2 of C1 Advanced Writing, judged by a model. */
export const caePart2: TopicDef = judgedExamTopic({
  id: "cae-writing-part-2",
  title: t("C1 Advanced Writing Part 2", "C1 Advanced 写作第 2 部分"),
  summary: t(
    "Write a letter or email, a proposal, a report or a review of 220 to 260 words, in the form and register its reader expects, as in Part 2 of C1 Advanced Writing.",
    "按照 C1 Advanced 写作第 2 部分的要求，写一篇 220 至 260 词的信件或电子邮件、提案、报告或评论，形式和语体要符合读者的期待。",
  ),
  intro: t(
    "B2 First asked for articles, letters, reports and reviews; C1 Advanced adds the **proposal**, which looks ahead and persuades, and asks every text to do more for its reader: evaluate, recommend and justify.",
    "B2 First 考文章、信件、报告和评论；C1 Advanced 增加了面向未来、意在说服的**提案**，并要求每种文本为读者做得更多：评价、建议并给出理由。",
  ),
  prerequisites: ["fce-writing-part-2", "writing-a-proposal"],
  encompasses: [
    { topic: "fce-writing-part-2", weight: 0.4 },
    { topic: "writing-a-proposal", weight: 0.2 },
  ],
  criteria: ["cae-part2-task", "cae-register-and-range", "cae-organized"],
  point: {
    id: "part-2",
    title: t("Four kinds of text, one of them a proposal", "四种文本，其中一种是提案"),
    explanation: t(
      "In the test you choose one of three tasks. Find the reader and every point the task lists, then write in the form that reader expects:\n\n- **Letter or email**: a greeting and closing that fit the reader (*Dear Sir or Madam* … *Yours faithfully*; *Dear Mr. Laurent* … *Yours sincerely*; *Hi Alex* … *All the best*), the purpose in the first lines, and a clear request or advice.\n- **Proposal**: a title and headings, the present situation, **suggestions for the future** and their benefits, and a final recommendation. Persuade the reader, such as a principal or a council.\n- **Report**: a title and headings, a neutral account of **what has happened** or what is the case, an assessment and recommendations.\n- **Review**: a title, what is reviewed, a description, a balanced evaluation and who would enjoy it.\n\nCover every point the task lists, and stay within 220 to 260 words.\n\n> **Watch out.** A proposal looks forward and a report looks back: if the task asks what *should* happen, write recommendations for the future, not an account of the past.",
      "考试中要从三个任务里选一个。找出读者和任务列出的每一点，再写成读者期待的形式：\n\n- **信件或电子邮件**：称呼和结束语要适合读者（*Dear Sir or Madam* … *Yours faithfully*；*Dear Mr. Laurent* … *Yours sincerely*；*Hi Alex* … *All the best*），开头几句说明目的，提出明确的请求或建议。\n- **提案**：有标题和小标题，说明现状，提出**面向未来的建议**及其好处，最后给出推荐。要说服读者，比如校长或市政委员会。\n- **报告**：有标题和小标题，中性地陈述**已经发生**或现有的情况，做出评估并提出建议。\n- **评论**：有标题，说明评论的对象，加以描述，做出平衡的评价，并说明适合谁。\n\n涵盖任务列出的每一点，字数控制在 220 至 260 词。\n\n> **注意。** 提案着眼未来，报告回顾过去：如果任务问的是*应该*怎么做，就要写面向未来的建议，而不是叙述过去的经过。",
    ),
  },
  question: t(
    "Write a text of 220 to 260 words in English for the task below, as in Part 2 of C1 Advanced Writing. You have about 45 minutes.",
    "按照 C1 Advanced 写作第 2 部分的要求，用英语就下面的任务写一篇 220 至 260 词的文本。时间约 45 分钟。",
  ),
  bank: part2Bank,
  limits: { minWords: 220, maxChars: 2200 },
  xp: 35,
  what: t("answer", "范文"),
  check: t(
    "Verify the word count (220–260 words), the form the task asks for (headings for a proposal or report, a greeting and closing for a letter), a register that suits the reader, and every point of the task covered.",
    "核对字数（220–260 词）、任务要求的体裁格式（提案或报告的小标题，信件的称呼和落款）、适合读者的语体，以及是否涵盖了任务的每一点。",
  ),
});
