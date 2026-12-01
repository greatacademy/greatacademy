// Grade 6: writing judged by a model, part two: a letter to a leader, a sports column and the history of a word.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { after } from "../grade-5/links.ts";
import { checkedPiece, criterion } from "../grade-5/writing-judged-a.ts";

/** letterBank gives a change about food or farming to ask a leader for. */
const letterBank: readonly WritingItem[] = [
  {
    task: "Write a letter to your school principal asking for a school garden. Notes you may use: an empty strip of land behind the gym; students could learn science by growing plants; vegetables could go to the cafeteria; a parent who is a farmer has offered to help.",
    model:
      "Dear Principal Harris,\n\nI am writing to ask you to let our students start a vegetable garden on the empty strip of land behind the gym.\n\nFirst, a garden would help us learn. In science we study how plants grow, but we only read about it. In a garden, we could plant seeds, measure how fast they grow and see what happens when they get more or less water.\n\nSecond, the garden could improve our lunches. Tomatoes, lettuce and beans from the garden could go straight to the cafeteria, so students would eat fresher vegetables that they grew themselves.\n\nFinally, the garden would not cost the school much. Mr. Diaz, whose daughter is in my class, is a farmer, and he has offered to help us prepare the soil and choose the right plants.\n\nThank you for considering this idea. I would be glad to meet with you to talk about it.\n\nSincerely,\nMaya Chen\nGrade 6",
  },
  {
    task: "Write a letter to your town's mayor asking for a weekly farmers market in the town square. Notes you may use: the square is empty on Saturdays; local farmers now drive two hours to sell in the city; fresh food is hard to buy in town; markets bring visitors who also shop in local stores.",
    model:
      "Dear Mayor Okafor,\n\nI am writing to ask you to start a weekly farmers market in the town square on Saturday mornings.\n\nOne reason is that it would help our local farmers. Right now, many of them drive two hours each way to sell their fruit and vegetables in the city. A market here would save them time and fuel, and they would earn more by selling directly to us.\n\nAnother reason is that it would help families. Our town has only one small grocery store, and it is hard to buy fresh food here. A market would let people buy fruit and vegetables picked the day before.\n\nA market could also help other businesses. In nearby towns, Saturday markets bring visitors who stay to eat at cafés and shop in local stores.\n\nThe square is empty on Saturday mornings, so the space is already there. Thank you for your time and for reading my letter.\n\nRespectfully,\nDaniel Price",
  },
  {
    task: "Write a letter to the head of your school district asking for less food waste in school cafeterias. Notes you may use: your class weighed thrown-away food for one week, 180 kg; many students throw away fruit they did not choose; a share table lets students leave unopened food for others; leftover food could go to a food bank.",
    model:
      "Dear Superintendent Lopez,\n\nI am writing to ask the district to take steps to reduce food waste in our school cafeterias.\n\nThe problem is bigger than most people think. Last month, my class weighed all the food thrown away at lunch for one week. The total was 180 kilograms from our school alone.\n\nMuch of this waste could be avoided. Many students must take a piece of fruit with every lunch, even if they do not want it, and most of that fruit goes straight into the trash. If students could choose, far less would be wasted.\n\nI also suggest a share table in every cafeteria. Students could leave unopened milk, fruit and snacks there for anyone who is still hungry. Food that is left at the end of the day could be given to the town food bank.\n\nThese changes would save money and help families in need. Thank you for considering my request.\n\nSincerely,\nAisha Rahman\nGrade 6, Lincoln Middle School",
  },
  {
    task: "Write a letter to your city council asking it to protect farmland at the edge of the city from new buildings. Notes you may use: a plan to build a shopping mall on the Miller farm; once paved, farmland cannot grow food again; the farm supplies vegetables to local schools; the empty old factory site could be used instead.",
    model:
      "Dear Members of the City Council,\n\nI am writing to ask you to protect the Miller farm from the plan to build a shopping mall on it.\n\nMy most important reason is that farmland, once paved over, can never grow food again. The soil on the Miller farm took thousands of years to form. A parking lot would destroy it in a few weeks.\n\nThe farm also matters to our community right now. It supplies fresh vegetables to five schools in our city, including mine. If it closes, the schools will have to buy vegetables that travel hundreds of kilometers.\n\nI understand that the city needs new shops and jobs. However, there is another place for them: the old factory site on River Road has been empty for ten years. Building the mall there would bring jobs without losing our farm.\n\nThank you for listening to the views of young people in our city. I hope you will vote to keep the Miller farm.\n\nYours sincerely,\nLeo Martins",
  },
  {
    task: "Write a letter to your principal asking for a longer lunch break. Notes you may use: lunch is 20 minutes; the line takes about 10 minutes; many students throw away half their meal; students who eat well focus better in afternoon classes.",
    model:
      "Dear Ms. Gupta,\n\nI am writing to ask you to make our lunch break longer, from 20 minutes to 30 minutes.\n\nThe main problem is that 20 minutes is not enough time to eat. On most days, the lunch line takes about ten minutes. That leaves only ten minutes to sit down, eat and clean up, so many students throw away half of their meal when the bell rings.\n\nThis matters because food affects learning. Students who do not finish lunch are often hungry and tired by the afternoon. Our health teacher explained that students who eat a full meal find it easier to focus in class.\n\nI know the school day is already full. Perhaps the extra ten minutes could come from the long break between the last two classes, which many students say they do not need.\n\nThank you for reading my letter. I hope you will consider this change for the health of all students.\n\nRespectfully,\nOmar Haddad\nGrade 6",
  },
  {
    task: "Write a letter to the mayor asking for a community garden in your neighborhood. Notes you may use: many families live in apartments with no yards; an empty lot on Elm Street has been fenced off for years; gardens let families grow cheap, healthy food; neighbors would meet and work together.",
    model:
      "Dear Mayor Bennett,\n\nI am writing to ask the city to turn the empty lot on Elm Street into a community garden.\n\nMost families in my neighborhood live in apartments with no yards. A community garden would give them a place to grow their own vegetables. For families with little money, a few garden beds could provide tomatoes, beans and greens all summer for almost nothing.\n\nA garden would also bring neighbors together. Right now, many of us hardly know the people who live in the next building. Working side by side in a garden would give people of all ages a reason to meet, share tips and help one another.\n\nFinally, the lot has been fenced off and empty for years. It is full of weeds and litter. A garden would make our street cleaner and more beautiful.\n\nThank you for considering this idea. My neighbors and I would be happy to help plant and care for the garden.\n\nSincerely,\nGrace Kim",
  },
  {
    task: "Write a letter to your principal asking the school to stop selling sugary drinks. Notes you may use: the vending machine sells soda; one can has about 9 teaspoons of sugar; dentists say sugary drinks are a main cause of tooth decay; water and milk could be sold instead; some students buy soda every day.",
    model:
      "Dear Principal Novak,\n\nI am writing to ask you to replace the sodas in our school vending machine with water and milk.\n\nSugary drinks are very bad for our health. A single can of soda contains about nine teaspoons of sugar, more than a young person should eat in a whole day. Some students in my class buy a can every day.\n\nThese drinks also harm our teeth. My dentist told me that sugary drinks are one of the main causes of tooth decay in children, and fixing cavities is painful and costs families money.\n\nThe change would be simple. The same machine could sell bottled water and small cartons of milk. Students would still have something to drink, and the school would still earn money from the machine.\n\nI know that some students will miss the soda at first. However, I believe the school should make the healthy choice the easy one.\n\nThank you for reading my letter.\n\nRespectfully,\nSofia Rossi\nGrade 6",
  },
  {
    task: "Write a letter to your town council asking for help for farmers during the drought. Notes you may use: no rain for four months; crops are dying; farmers may lose a whole year of work; the town could share water from the reservoir; a small fund could help farmers buy feed for animals.",
    model:
      "Dear Members of the Town Council,\n\nI am writing to ask you to help the farmers of our town during this drought.\n\nIt has not rained for four months. Many fields around town are brown, and crops of corn and wheat are dying. My uncle is a farmer, and he says that without help he may lose a whole year of work.\n\nThe council could help in two ways. First, the town could share some water from the reservoir with farmers, even if only for a few hours each week. This could save crops that are close to harvest.\n\nSecond, the council could set up a small fund to help farmers buy feed for their animals, because the grass in their fields has stopped growing.\n\nOur farmers feed our town, and many of our stores depend on them as customers. Helping them now would help everyone.\n\nThank you for your time. I hope you will act soon.\n\nYours sincerely,\nTomás Rivera",
  },
  {
    task: "Write a letter to the manager of your local supermarket asking the store to sell imperfect fruit and vegetables at a lower price. Notes you may use: farmers throw away produce that looks odd; up to a third of some crops never reach stores; odd-shaped carrots taste the same; other stores sell imperfect boxes at a discount.",
    model:
      "Dear Store Manager,\n\nI am writing to ask your supermarket to sell imperfect fruit and vegetables at a lower price.\n\nEvery year, farmers throw away tons of good food only because it looks odd. A carrot with two legs or an apple with a small mark tastes exactly the same as a perfect one. Yet for some crops, as much as a third never reaches stores, because buyers want only perfect-looking produce.\n\nIf your store sold these foods, it would help in two ways. First, much less food would be wasted. Second, families could buy fresh fruit and vegetables for less money, which matters to many people right now.\n\nOther supermarkets have already tried this. Some sell boxes of imperfect produce at a discount, and they say the boxes sell out quickly.\n\nThank you for reading my letter. I would be happy to tell my friends and family to look for the boxes in your store.\n\nSincerely,\nHannah Weiss",
  },
  {
    task: "Write a letter to your principal asking for cooking lessons at school. Notes you may use: many students cannot cook a simple meal; students who can cook eat less fast food; the school has a kitchen that is used only at lunch; the lessons could be an after-school club.",
    model:
      "Dear Mr. Ahmed,\n\nI am writing to ask you to start cooking lessons for students, perhaps as an after-school club.\n\nMany students in my grade cannot cook even a simple meal. When their parents work late, they eat chips or instant noodles, or they buy fast food. Learning to cook would let them make healthier food for themselves and their families.\n\nCooking is also a skill for life. In my health class, we learned that people who cook at home usually eat more vegetables and less sugar and salt than people who rely on fast food. Cooking also teaches measuring, reading instructions and planning, which help in other subjects.\n\nWe would not need new equipment. The school kitchen is used only at lunchtime, so it is empty in the afternoon. Our cafeteria staff or a volunteer parent might be willing to lead the club.\n\nThank you for considering this. I know several students who would join right away.\n\nRespectfully,\nPriya Nair\nGrade 6",
  },
  {
    task: "Write a letter to your city's mayor asking for free water fountains in parks. Notes you may use: parks have no drinking water; children and athletes get thirsty in summer; many people buy plastic bottles, which become litter; fountains cost little to run.",
    model:
      "Dear Mayor Silva,\n\nI am writing to ask the city to put free drinking fountains in our parks.\n\nAt the moment, none of the three parks in my neighborhood has drinking water. In summer, the parks are full of children playing, people running and teams practicing soccer. On hot days, they all need water, but there is nowhere to get it.\n\nAs a result, many people buy bottled water, and the empty plastic bottles end up as litter on the grass and in the pond. Last month, my class collected more than two hundred bottles in one park in a single afternoon. Fountains would mean fewer bottles and cleaner parks.\n\nFountains also cost very little to run once they are built, and they could be used by thousands of people every week.\n\nI hope you will think about this request. Thank you for working to make our city a better place for young people.\n\nSincerely,\nNoah Bauer",
  },
  {
    task: "Write a letter to your principal asking for free fruit at sports practice. Notes you may use: practice is right after school, when students are hungry; fruit gives quick energy; some students cannot afford snacks; a local grocery has offered to donate fruit that is close to its sell-by date.",
    model:
      "Dear Ms. Johansson,\n\nI am writing to ask you to provide free fruit for students at after-school sports practice.\n\nPractice starts right after the last class, and most of us have not eaten since lunch. Many players feel tired and hungry before practice even begins. Fruit such as bananas and oranges gives quick energy, so we could train harder and stay safer.\n\nNot every student can afford to buy a snack every day. Free fruit would make sure that all players have the same chance to do their best, whatever their families can spend.\n\nThe plan would not have to cost the school anything. The owner of Green Street Grocery has told our coach that the store would donate fruit that is close to its sell-by date but still good to eat. This would also keep that fruit from being thrown away.\n\nThank you for considering my idea. Our team would be glad to help collect the fruit each week.\n\nRespectfully,\nJamal Wright\nGrade 6",
  },

  {
    task: "Write a letter to your principal asking for a salad bar in the cafeteria. Notes you may use: many students skip vegetables on their trays; a salad bar lets students choose what they like; a nearby school added one and vegetable eating went up; the parent association could pay for the equipment",
    model:
      "Dear Principal Okafor,\n\nI am writing to ask you to add a salad bar to our school cafeteria.\n\nRight now, many students skip the vegetables on their trays. I sit with eight friends at lunch, and most days, the green beans and carrots go straight into the trash. The problem is not that we dislike all vegetables. It is that we cannot choose the ones we like.\n\nA salad bar would change that. Students could pick lettuce, cucumbers, tomatoes or corn and take as much as they want. Lincoln Middle School added a salad bar last year, and its staff found that students ate more vegetables than before.\n\nCost does not have to be a problem. The leaders of our parent association have said they would be willing to raise money for the equipment.\n\nThank you for reading my letter. I would be happy to help survey students about which vegetables they would choose.\n\nSincerely,\nSam Rivera\nGrade 6",
  },
  {
    task: "Write a letter to your town's mayor asking for a food bank collection point at the public library. Notes you may use: some families in town do not have enough food; the nearest food bank is across town and hard to reach without a car; the library is open six days a week and many people visit; students could help sort donations",
    model:
      "Dear Mayor Lindqvist,\n\nI am writing to ask you to set up a food bank collection point at our public library.\n\nSome families in our town do not have enough to eat, especially at the end of the month. The only food bank is across town, and it is hard to reach without a car. Many people who would like to give food also find it too far to drive there.\n\nThe library would be a perfect place for a collection point. It is open six days a week, it is in the center of town, and hundreds of people visit it every week. A large bin by the front door would remind visitors to bring a can of soup or a box of pasta when they return their books.\n\nStudents from my school could help, too. My class has offered to sort the donations every Friday and help deliver them to the food bank.\n\nThank you for considering this idea. A small bin could make a big difference for our neighbors.\n\nSincerely,\nAisha Rahman\nGrade 6",
  },
  {
    task: "Write a letter to your principal asking for more time to eat breakfast at school. Notes you may use: the bus arrives only five minutes before class; students who eat the school breakfast have to rush; hungry students find it hard to focus; breakfast could be eaten in the classroom during morning announcements",
    model:
      "Dear Principal Brooks,\n\nI am writing to ask you to give students more time to eat breakfast at school.\n\nMy bus arrives only five minutes before the first bell. If I want the school breakfast, I have to stand in line, grab my food and eat it in about two minutes. Many students on my bus simply give up and go to class hungry.\n\nThis matters for learning. When I skip breakfast, I find it hard to focus by the middle of math class, and my stomach growls so loudly that I am embarrassed. My friends say the same thing.\n\nThere is a simple solution. Students could carry their breakfast to the classroom and eat it during the morning announcements. That way, no class time would be lost, and nobody would have to rush.\n\nThank you for thinking about this request. I believe a calm breakfast would help everyone have a better morning.\n\nSincerely,\nLeo Martins\nGrade 6",
  },
  {
    task: "Write a letter to the owner of a local restaurant asking to give leftover food to a shelter instead of throwing it away. Notes you may use: restaurants throw away good food at closing time; a shelter on Main Street serves dinner to about 60 people; many places have laws protecting businesses that donate food; students could pick up food on weekends",
    model:
      "Dear Ms. Tanaka,\n\nI am a sixth grader who often eats at your restaurant with my family, and I am writing to ask whether you would give your leftover food to a shelter instead of throwing it away.\n\nLast week, I learned in class that restaurants often throw away good food at closing time, simply because it cannot be sold the next day. At the same time, the shelter on Main Street serves dinner to about 60 people every night, and it often runs short.\n\nYour soups, rice and bread could make a real difference there. My teacher told us that many places have laws that protect businesses that donate food in good faith, so you would not have to worry about getting into trouble for helping.\n\nMy class has also offered to help. On weekends, two of us and a parent could pick up the food and take it to the shelter.\n\nThank you for your time. I hope your delicious food can feed even more people.\n\nSincerely,\nNoor Haddad\nGrade 6",
  },
  {
    task: "Write a letter to your principal asking for a school recycling and composting program in the cafeteria. Notes you may use: the cafeteria fills six large trash bags every day; much of it is paper, plastic bottles and food scraps; composting turns scraps into soil for the school garden; student volunteers could watch the bins",
    model:
      "Dear Principal Nguyen,\n\nI am writing to ask you to start a recycling and composting program in our cafeteria.\n\nEvery day after lunch, the custodians carry out six large bags of trash. I looked inside one with my science teacher's permission, and most of it was not really trash at all. There were paper napkins, plastic bottles and a great deal of food scraps.\n\nIf we had separate bins, the bottles and paper could be recycled. The food scraps could be composted, which means letting them break down into rich soil. That soil could go to our school garden and help us grow more vegetables.\n\nStudents would be glad to help. My class has volunteered to stand by the bins during lunch for the first month and show everyone which items go where.\n\nThank you for considering this plan. With a few bins and some volunteers, our school could cut its trash in half.\n\nSincerely,\nGrace Kim\nGrade 6",
  },
  {
    task: "Write a letter to the head of your school district asking for lessons on reading food labels. Notes you may use: many students do not know how much sugar is in their snacks; food labels list sugar, salt and serving size; a short unit in health class would be enough; students could practice with labels from real packages",
    model:
      "Dear Dr. Abara,\n\nI am writing to ask you to add lessons on reading food labels to our district's health classes.\n\nMany students do not know what is in the food they eat. Last month, my class guessed how much sugar was in a bottle of juice that we thought was healthy. Almost everyone guessed too low. The label showed that the bottle had more sugar than a candy bar.\n\nFood labels already give us the answers. They list how much sugar, salt and fat a food has, and they show the serving size. The trouble is that nobody has taught us how to read them.\n\nThese lessons would not take much time. A short unit of two or three weeks in health class would be enough. Students could practice with labels from real packages that they bring from home.\n\nThank you for your attention. Learning to read a label is a skill that we would use for the rest of our lives.\n\nSincerely,\nMateo Silva\nGrade 6",
  },
  {
    task: "Write a letter to your city council asking for a weekly bus route to the farmers market. Notes you may use: the farmers market is on the edge of the city; many older people and families without cars cannot get there; fresh fruit and vegetables cost less there than at many stores; a bus on Saturday mornings would be enough",
    model:
      "Dear Members of the City Council,\n\nI am writing to ask you to add a bus route to the farmers market on Saturday mornings.\n\nOur farmers market sells fresh fruit and vegetables, often for less than many stores charge. However, it is on the edge of the city, and no bus goes there. My grandmother does not drive, and she has told me she misses buying peaches from the farmers she used to know. Many families without cars have the same problem.\n\nThe solution would not need to be large. A single bus that runs every hour on Saturday mornings, from the town square to the market and back, would be enough. More customers would also help the local farmers earn a living.\n\nThank you for considering this request. A small bus route could bring healthy food to people who cannot reach it now, and I would be happy to collect signatures from neighbors who would ride it.\n\nSincerely,\nHana Petrov\nGrade 6",
  },
  {
    task: "Write a letter to your principal asking for a school breakfast club before classes. Notes you may use: some students arrive early because their parents work; they wait outside with nothing to eat; a breakfast club in the library could serve cereal, fruit and milk; teachers or parent volunteers could take turns",
    model:
      "Dear Principal Adeyemi,\n\nI am writing to ask you to start a breakfast club before school.\n\nSome students in our school arrive very early, because their parents have to be at work by seven. They wait outside the front doors for almost an hour, often with nothing to eat. In winter, they stand in the cold. I know this because my friend Dani is one of them.\n\nA breakfast club could solve both problems at once. It could meet in the library, where students would be warm and safe. A simple menu of cereal, fruit and milk would be enough to give everyone a good start to the day. Students could also read or finish their homework while they eat.\n\nThe club would need adults to watch it. Teachers or parent volunteers could take turns, so no one would have to come early every day.\n\nThank you for reading my letter. A warm room and a bowl of cereal could change how many students start their mornings.\n\nSincerely,\nOmar Farouk\nGrade 6",
  },
];

/** columnBank gives a question about sport to take a position on in a column. */
const columnBank: readonly WritingItem[] = [
  {
    task: "Write a sports column answering this question: should every player on a youth team get equal playing time?",
    model:
      "Should Every Player Play?\n\nIn youth sports, every player on the team should get equal playing time. Young athletes join a team to play, and they cannot improve from the bench.\n\nConsider what happens in practice compared with a real game. A player can run drills all week, but only a game teaches how to make quick decisions under pressure. My friend Ana practiced with our soccer team for a whole season and played less than ten minutes. By spring, she had quit.\n\nEqual time also builds a stronger team. When our basketball coach began rotating all twelve players, the starters stopped getting tired in the last quarter, and the bench players became more confident. We won more games, not fewer.\n\nSome people argue that the best players should play most, because winning teaches young people to compete. Winning does matter. However, at this age, the purpose of sport is to learn and to love the game. A team that wins with five players while seven watch has lost something more important.\n\nGive every player a chance, and more of them will still be playing next year.",
  },
  {
    task: "Write a sports column answering this question: should video replay be used to check referees' decisions?",
    model:
      "Let the Cameras Help\n\nVideo replay should be used to check referees' big decisions. The goal of a game is for the better team to win, and replay helps make sure that happens.\n\nReferees are human, and they make mistakes. In the 2010 World Cup, a shot by England clearly crossed the goal line, but the referee did not see it, and the goal did not count. Millions of fans saw the truth on their screens while the referee could not.\n\nReplay has already improved other sports. In tennis, players can challenge a call, and a camera system shows exactly where the ball landed. The arguments that used to stop matches have almost disappeared.\n\nCritics say that replay slows the game down and spoils the excitement of the moment. That can be true when checks drag on too long. However, the solution is to set a time limit, not to give up on the truth. A few seconds of waiting is better than a result that everyone knows is wrong.\n\nUsed wisely, replay does not replace referees. It helps them get it right.",
  },
  {
    task: "Write a sports column answering this question: should schools give out trophies to every player, not only to the winners?",
    model:
      'Not Every Player Needs a Trophy\n\nSchools should save trophies for the players and teams who actually win or achieve something special. When everyone gets a trophy, the trophy stops meaning anything.\n\nThink about why trophies exist. They mark a real achievement, like winning a tournament or breaking a record. Last year, every runner in our school race received the same medal, from first place to last. The girl who had trained for months to win looked at her medal and said, "So what was the point?"\n\nLosing is also part of sport, and it teaches lessons. When my basketball team lost the final, we were disappointed, but we practiced harder all summer. If we had been given trophies anyway, I doubt we would have tried so hard.\n\nSome people say that trophies for everyone make young children feel included and keep them in sport. That is a fair point for very young players. But there are better ways to include everyone, such as certificates for effort or a team photo. A trophy should still mean that you earned it.\n\nPraise every player\'s effort, but keep trophies special.',
  },
  {
    task: "Write a sports column answering this question: should girls and boys play on the same teams in school sports?",
    model:
      "Let Everyone Play Together\n\nIn most school sports, girls and boys should be allowed to play on the same teams. At our age, skill matters more than whether a player is a boy or a girl.\n\nMany girls are as strong and fast as the boys in their grade. On my soccer team, the best goalkeeper in our league is Mia, and she plays on a mixed team. If she had been forced onto a girls' team with fewer games, the league would have lost its best keeper.\n\nMixed teams also teach respect. When boys and girls train and win together, they learn to judge each other by effort and skill. Our coach says that our mixed team has fewer arguments than his old boys' team ever did.\n\nSome people worry that mixed teams are unfair in sports like football, where size and strength can cause injuries. That concern is real, and in contact sports, separate teams may be safer. However, for sports such as soccer, tennis, swimming and track, there is no good reason to keep players apart.\n\nIn most sports, the fairest team is the one chosen by skill.",
  },
  {
    task: "Write a sports column answering this question: should schools require every student to play a sport?",
    model:
      "Sport for Everyone, but Not by Force\n\nSchools should encourage every student to be active, but they should not require everyone to play on a sports team.\n\nNot every student enjoys competitive sport, and forcing them can make them dislike exercise for life. My cousin was made to join the volleyball team at his school. He spent the season afraid of the ball and has hated sport ever since.\n\nThere are many other ways to stay healthy. Some students love dancing, hiking, cycling or climbing, which are not team sports at all. At my school, the walking club has thirty members who would never join the football team, and they exercise three times a week.\n\nSupporters of required sport say that it teaches teamwork and keeps students fit. Those are good goals. However, students can learn teamwork in a band, a robotics club or a play, and they can stay fit through activities they actually enjoy. A required team only works if students want to be there.\n\nGive students many ways to move, and let them choose the one they love.",
  },
  {
    task: "Write a sports column answering this question: is it ever fair to celebrate when an opponent makes a mistake?",
    model:
      "Win With Class\n\nIt is never fair to celebrate an opponent's mistake. Good players cheer for their own team's success, not for someone else's failure.\n\nSport is supposed to test skill against skill. When a tennis player double-faults and the other side's fans cheer, they are not celebrating good play; they are celebrating bad luck. At our school's last basketball game, some students cheered loudly when a player from the other team missed two free throws. The player was close to tears, and even our own coach looked embarrassed.\n\nThe best athletes show the opposite behavior. In a famous race, a runner stopped to help a rival who had fallen, and the crowd gave them both a standing ovation. People remember moments like that far longer than the final score.\n\nSome fans say that cheering at mistakes is just part of the excitement and the pressure of big games. Pressure is part of sport. However, there is a difference between cheering loudly for your team and mocking someone who has slipped.\n\nCelebrate your own team's great plays, and let the other team's mistakes pass in silence.",
  },
  {
    task: "Write a sports column answering this question: should young athletes specialize in one sport or play several?",
    model:
      "Play More Than One Sport\n\nYoung athletes should play several sports instead of focusing on only one. Trying many sports makes better athletes and happier ones.\n\nEach sport trains different skills. Basketball teaches quick footwork, swimming builds strong lungs, and soccer trains players to see the whole field. A girl on my track team says that playing soccer in the fall made her a faster sprinter in the spring.\n\nPlaying only one sport all year can also hurt the body. Doctors who treat young athletes report more injuries in children who repeat the same movements every day, such as young pitchers whose arms wear out. Switching sports gives tired muscles time to rest.\n\nSome people argue that the best players must specialize early to reach the top. It is true that top athletes practice a great deal. However, many professional players, from soccer stars to Olympic swimmers, played several sports as children and chose one only as teenagers.\n\nLet young athletes explore. There is plenty of time to choose later.",
  },
  {
    task: "Write a sports column answering this question: should professional athletes be role models for young people?",
    model:
      "More Than a Game\n\nProfessional athletes should accept that they are role models for young people, and they should act like it, on the field and off.\n\nChildren watch athletes closely. When a star footballer argues with a referee or dives to win a penalty, young players copy it the next weekend. At my brother's soccer game, an eight-year-old fell down and rolled around just like a famous player he had seen on television.\n\nAthletes can also use their fame for good. Some stars have built schools, spoken about mental health or visited children in hospitals. Their fans listen to them in ways they might not listen to parents or teachers.\n\nSome people argue that athletes are paid to play, not to raise other people's children, and that parents should be the real role models. Parents matter most, of course. However, athletes choose to be famous, and fame comes with influence. They cannot choose whether children watch them; they can only choose what children see.\n\nAthletes who play hard and fair teach a lesson no coach can teach alone.",
  },
  {
    task: "Write a sports column answering this question: should school sports teams keep score in games for players under ten?",
    model:
      "Keep the Score\n\nYouth games for players under ten should keep score. Scores make the game exciting, and children can learn to handle both winning and losing.\n\nChildren keep score anyway. In my little sister's soccer league, the referees do not record the score, yet every player on the field knows exactly how many goals each team has. Pretending otherwise only confuses them.\n\nA score also gives players something to work toward. When my sister's team lost three games in a row, they asked their coach to teach them how to defend better. The next week, they lost by only one goal, and they cheered as if they had won. Without a score, they would have had no way to see their progress.\n\nSome parents argue that scores put too much pressure on young children and make losing players feel bad. Young children do need kindness from coaches and parents. However, the problem is not the score; it is adults who shout about it. A calm coach can teach that losing is part of learning.\n\nKeep the score, and teach children what it means.",
  },
  {
    task: "Write a sports column answering this question: should schools spend more money on sports or on arts?",
    model:
      "A Fair Share for the Arts\n\nWhen money is short, schools should not keep giving sports more than the arts. Both matter, and the arts deserve a fair share.\n\nAt many schools, sport receives far more money. At mine, the football team got new uniforms this year, while the band is still playing instruments that are twenty years old. Two of the trumpets do not work at all.\n\nThe arts give students skills that sport does not. Playing in a band teaches students to listen to each other and practice for months toward one concert, just as a team prepares for a match. Art and drama help students who are not athletes find something they are good at.\n\nSupporters of sport point out that games bring the community together and that sport keeps students fit. That is true, and I love playing sport myself. However, a school concert or play also fills the hall with families, and fitness can come from physical education classes for everyone.\n\nA good school builds strong bodies and creative minds, so it should fund both fairly.",
  },
  {
    task: "Write a sports column answering this question: should athletes who cheat by using banned drugs be banned for life?",
    model:
      "No Second Chances for Doping\n\nAthletes who are caught using banned drugs on purpose should be banned from their sport for life. Doping is not a small mistake; it is a choice to cheat everyone else.\n\nA doping athlete steals from honest competitors. When a cyclist won seven Tour de France titles and later admitted to using drugs, the riders who had finished behind him lost years of medals and money they had earned fairly.\n\nShort bans also do not stop cheating. Some athletes have served a two-year ban, returned and been caught again. If the punishment is only a short break, some will decide that cheating is worth the risk.\n\nSome people argue that everyone deserves a second chance, and that some athletes take a banned substance by accident, in a cold medicine for example. That is a fair point. Accidents should be judged more gently. However, an athlete who plans to dope, hides it and lies about it has made a deliberate choice.\n\nA lifetime ban for deliberate doping protects the athletes who play by the rules.",
  },
  {
    task: "Write a sports column answering this question: should young players be allowed to head the ball in soccer?",
    model:
      "Keep Young Heads Safe\n\nPlayers under twelve should not be allowed to head the ball in soccer. Young brains are still growing, and they need protection.\n\nHeading a ball is not a gentle tap. A ball kicked hard can hit a player's head at high speed, and doctors who study young athletes warn that many small hits over time may harm the brain, even when no single hit seems serious. Children's necks are also weaker than adults', so their heads move more when the ball strikes.\n\nSeveral countries have already acted. In the United States and in Scotland, soccer leagues have banned heading for the youngest players, and the game has carried on without it.\n\nSome coaches argue that players who do not learn to head early will be weaker players later. Heading is an important skill. However, players can learn it safely as teenagers, starting with soft balls and short practice. The skill can wait; a healthy brain cannot be replaced.\n\nLet young players use their feet, and save headers for when they are older.",
  },

  {
    task: "Write a sports column answering this question: should schools let students wear fitness trackers during sports?",
    model:
      "Count Your Steps, Not Your Worries\n\nSchools should let students wear fitness trackers during sports. Used well, these small devices can help young athletes train smarter and stay safe.\n\nFirst, a tracker gives honest information. During a long run, it is easy to think you are working hard when your heart rate is actually low. A tracker shows the truth. On our cross-country team, runners who checked their trackers learned to pace themselves and improved their times over the season.\n\nSecond, trackers can protect health. If a player's heart rate climbs too high on a hot day, the coach can see it and call for a water break before anyone gets sick.\n\nSome people worry that trackers distract students or that families who cannot afford them will be left out. These are fair concerns. However, schools can set simple rules, such as no screens during play, and they can keep a set of shared trackers for students who need them.\n\nA tracker will not make anyone a champion. But it can help every student understand their own body, and that is worth a spot on the wrist.",
  },
  {
    task: "Write a sports column answering this question: should youth sports leagues ban parents who yell at referees?",
    model:
      "Let the Referees Referee\n\nYouth sports leagues should ban parents who repeatedly yell at referees. Shouting from the stands hurts the game, the officials and, most of all, the children on the field.\n\nMany youth referees are teenagers themselves. At my brother's soccer games, the referee is often only fifteen. When adults scream at them for every call, many quit after one season, and some leagues now cancel games because they cannot find enough officials.\n\nYelling also teaches players the wrong lesson. When I was ten, a parent on my team shouted at a referee so loudly that our whole team stopped playing to watch. That afternoon, we learned that losing your temper is normal, and that is not a lesson sport should teach.\n\nSome people say a ban is too harsh, since parents care about their children. Caring is good. However, a ban would come only after a warning, and it would apply only to parents who keep breaking the rules.\n\nThe game belongs to the players. Let the referees do their job, and let the parents cheer, not shout.",
  },
  {
    task: "Write a sports column answering this question: should schools offer esports teams?",
    model:
      "Game On for Esports\n\nSchools should offer esports teams, where students compete in video games. These teams can build many of the same skills as traditional sports and reach students who never join a team.\n\nEsports require teamwork. In a team game, five players must talk constantly, plan together and trust each other in fast-moving situations. That is the same teamwork a basketball coach tries to teach.\n\nAn esports team also brings in students who are often left out. My friend Ravi has never played on a school team, but last year he joined our school's new esports club. For the first time, he wore the school colors, traveled to a match and celebrated a win with teammates.\n\nCritics argue that young people already spend too much time on screens and need to move their bodies. They have a point. That is why good programs set limits on practice time and include stretching and exercise, just like other teams.\n\nSports teach teamwork, discipline and pride in your school. If esports can teach those things to more students, schools should welcome them onto the team.",
  },
  {
    task: "Write a sports column answering this question: should youth teams cut players at tryouts?",
    model:
      "No Cuts at This Age\n\nYouth teams for children under thirteen should not cut players at tryouts. At this age, every child deserves the chance to play and to grow.\n\nChildren develop at very different speeds. A player who is small and slow at eleven may be tall and fast at fourteen. If coaches cut that player early, the child may quit the sport before ever reaching their best. Some of the most famous athletes were late bloomers who were overlooked as children.\n\nCuts can also hurt more than they help. When I was ten, I saw a list of names posted on the gym door, and two of my friends were not on it. One of them never played basketball again.\n\nSome people say cuts teach children how to handle disappointment, and that only the best should represent a school. However, there are other ways to learn resilience, and teams can include everyone by forming a second team or by giving everyone some playing time.\n\nAt the youth level, the goal is not to find the best eleven-year-olds. It is to keep as many children playing as possible.",
  },
  {
    task: "Write a sports column answering this question: should schools have a no-phones rule at sports practice?",
    model:
      "Phones on the Bench\n\nSchools should have a no-phones rule at sports practice. Practice time is short, and phones steal it.\n\nOn my volleyball team, practice lasts only ninety minutes. Last season, whenever the coach stopped to explain a drill, several players checked their messages. By the time they looked up, they had missed the instructions, and we had to start again. When our coach began collecting phones in a basket at the door, we suddenly had time for two extra drills.\n\nA no-phones rule also builds the team. Without phones, players talk to each other during breaks. We started cheering for each other more, and new players made friends faster.\n\nSome parents worry that they cannot reach their children in an emergency. That concern is reasonable. However, the coach always has a phone, and parents can call the school office or the coach directly.\n\nPhones are useful tools, but they do not belong on the court. For ninety minutes, players should be all in, and their phones should be on the bench.",
  },
  {
    task: "Write a sports column answering this question: should more schools offer sports for students with disabilities?",
    model:
      "Every Student Belongs in the Game\n\nMore schools should offer sports for students with disabilities. Sport gives young people health, friends and confidence, and every student deserves those things.\n\nSome schools already show how this can work. In unified sports programs, students with and without disabilities play on the same team. At my school's unified basketball game last spring, the gym was packed. When my classmate Eli scored his first basket, the whole crowd stood up and cheered. It was the loudest game of the year.\n\nThese programs help everyone. Students with disabilities get exercise and a chance to compete. Their teammates learn patience and leadership, and they make friends they might never have met in class.\n\nSome people say these programs cost too much. Equipment and extra coaches do cost money. However, many programs need only a gym, a ball and volunteers, and many organizations help schools pay for them.\n\nA school team should represent the whole school. Until every student has a chance to play, that team is not complete.",
  },
  {
    task: "Write a sports column answering this question: should youth baseball limit how many pitches a child can throw?",
    model:
      "Protect the Pitching Arm\n\nYouth baseball should limit how many pitches a child can throw in a game. Young arms are still growing, and too many pitches can cause injuries that last a lifetime.\n\nThrowing a baseball hard puts great strain on the elbow and shoulder. In children, the bones and joints are not yet fully formed. When a young pitcher throws too much, the damage builds up quietly. Some players need surgery before they even reach high school.\n\nPitch limits are simple to follow. A coach or parent counts every pitch, and when the player reaches the limit, another pitcher comes in. Many leagues already use these rules, and they also require days of rest between games.\n\nSome coaches argue that limits make it harder to win, because their best pitcher must leave the game early. That may be true. However, a limit also gives other players a chance to pitch, which makes the whole team stronger in the long run.\n\nWinning one game is never worth an injured arm. Count the pitches, and protect the players.",
  },
  {
    task: "Write a sports column answering this question: should students be allowed to skip gym class if they play a sport outside school?",
    model:
      "Gym Class Is for Everyone\n\nStudents should not be allowed to skip gym class just because they play a sport outside school. Gym class teaches more than one sport can.\n\nA soccer player spends most of the week running and kicking. In gym class, however, that same student might learn to swim, play volleyball, dance or lift weights safely. These activities use different muscles and skills, and they may lead to a sport the student enjoys for life.\n\nGym class is also a place where students of every level move together. My friend Lucia, who plays club tennis, helps other students in our badminton unit, and she says it makes her a better teammate.\n\nSome people argue that athletes already get enough exercise and could use the time for homework. It is true that busy athletes are tired. But gym class is usually only a few hours a week, and it is part of a full education, just like art or music.\n\nPlaying one sport well is great. Learning to stay active in many ways is even better, and that is what gym class is for.",
  },
];

/** wordHistoryBank gives notes on the history of a word. */
const wordHistoryBank: readonly WritingItem[] = [
  {
    task: "Write a paragraph on the history of the word sandwich, from these notes. Notes: named after John Montagu, the Earl of Sandwich, 1700s England; said to have eaten meat between bread so he could keep playing cards; others asked for the same as Sandwich; the name of a town became the name of a food; now means any food between two pieces of bread.",
    model:
      'The word *sandwich* began as the name of a place and a person. In the 1700s, John Montagu was the Earl of Sandwich, a title taken from a town in England. According to a popular story, he did not want to stop playing cards to eat a proper meal, so he asked for meat served between two slices of bread. That way, he could eat with one hand and keep playing with the other. Other people began to order "the same as Sandwich," and over time the name of the earl came to mean the food itself. The meaning has grown since then: today, a *sandwich* is any food served between two pieces of bread, and the word is used in many languages around the world.',
  },
  {
    task: "Write a paragraph on the history of the word boycott, from these notes. Notes: Charles Boycott, a land agent in Ireland, 1880; he tried to force poor farmers off their land; the whole village refused to work for him, sell to him or speak to him; newspapers wrote about it; his name became a verb; now means refusing to buy from or deal with someone as a protest.",
    model:
      'The word *boycott* comes from the name of a man who was very unpopular. In 1880, Charles Boycott was a land agent in Ireland, collecting rents for a rich landowner. When poor farmers asked for lower rents after a bad harvest, he tried to force them off their land. In response, the whole village decided to have nothing to do with him. Workers left his fields, shops refused to sell to him, and even the postman would not deliver his letters. Newspapers across Britain reported the story, and soon people began to use his name as a verb, saying that someone had been "boycotted." Today, to *boycott* means to refuse to buy from or deal with a person, a company or a country as a form of protest.',
  },
  {
    task: "Write a paragraph on the history of the word salary, from these notes. Notes: from Latin salarium; linked to sal, the Latin for salt; salt was precious in ancient times for keeping food; some say Roman soldiers were paid in salt or given money to buy it; meaning moved from salt money to any fixed pay; now means money paid regularly for a job.",
    model:
      "The word *salary* is connected to something we now take for granted: salt. It comes from the Latin word *salarium*, which is related to *sal*, the Latin word for salt. In ancient times, salt was very valuable, because it was one of the few ways to keep meat and fish from spoiling. Some historians believe that Roman soldiers were given an amount of money to buy salt, while others say they were sometimes paid in salt itself. Either way, *salarium* came to mean an allowance paid to someone for their work. Over the centuries, the link to salt was forgotten, and the meaning widened. Today, a *salary* is any fixed amount of money paid regularly for a job.",
  },
  {
    task: "Write a paragraph on the history of the word nice, from these notes. Notes: from Latin nescius, meaning not knowing, ignorant; in English in the 1300s it meant foolish or silly; later fussy and careful; then delicate or precise; by the 1700s pleasant; now means kind or pleasant.",
    model:
      'The word *nice* has changed its meaning more than almost any other word in English. It comes from the Latin *nescius*, which meant "not knowing" or ignorant. When it entered English in the 1300s, *nice* still had a bad meaning: a nice person was foolish or silly. Over the next centuries, the meaning shifted step by step. First it came to mean fussy, then careful about small details, and then delicate or precise, as in *a nice difference*. Because being careful and delicate was seen as good, the word slowly became positive. By the 1700s, people were using *nice* to mean pleasant. Today it means kind or agreeable, the very opposite of the insult it once was.',
  },
  {
    task: "Write a paragraph on the history of the word disaster, from these notes. Notes: from Italian disastro, through French; dis- means bad, astro means star; people once believed the stars and planets controlled events; a disaster was an event caused by an unlucky position of the stars; belief faded but the word stayed; now means any sudden event that causes great damage.",
    model:
      'The word *disaster* comes from an old belief about the stars. It entered English in the 1500s from the Italian word *disastro*, through French. The word is built from two parts: *dis-*, meaning bad, and *astro*, meaning star. At that time, many people believed that the positions of the stars and planets controlled what happened on Earth. A disaster, then, was an event caused by an unlucky arrangement of the stars, literally a "bad star." Over time, most people stopped believing that the stars decided their fate, but the word remained. Today, a *disaster* is any sudden event that causes great damage or suffering, such as a flood or an earthquake, and no one thinks of the stars when they use it.',
  },
  {
    task: "Write a paragraph on the history of the word ketchup, from these notes. Notes: probably from a word in a Chinese language, kê-tsiap, a fish sauce; British sailors and traders met it in Southeast Asia in the 1600s and 1700s; British cooks made their own versions with mushrooms, walnuts or oysters; tomatoes added in the 1800s in America; now means a sweet tomato sauce.",
    model:
      "The word *ketchup* has traveled a long way, and so has the sauce. It probably comes from *kê-tsiap*, a word in a Chinese language of southern China for a sauce made from salted fish. In the 1600s and 1700s, British sailors and traders tasted this sauce in Southeast Asia and brought the word home. Back in Britain, cooks tried to make their own versions, but they used ingredients such as mushrooms, walnuts and oysters instead of fish. In the 1800s, cooks in the United States began making ketchup from tomatoes, and their sweet red version became popular around the world. Today, *ketchup* almost always means this tomato sauce, which has little in common with the fish sauce that gave it its name.",
  },
  {
    task: "Write a paragraph on the history of the word clue, from these notes. Notes: from Old English cliwen, a ball of thread or yarn; in a Greek myth Theseus used a ball of thread to find his way out of the labyrinth; a clew came to mean anything that guides you out of a puzzle; spelling changed to clue; now means a piece of information that helps solve a mystery.",
    model:
      "The word *clue* began as a simple ball of thread. In Old English, a *cliwen* or *clew* was a ball of yarn. Its meaning changed because of a famous Greek myth. In the story, the hero Theseus entered a maze called the labyrinth to fight a monster. To find his way out again, he unrolled a ball of thread behind him and followed it back. Because of this story, a clew came to mean anything that guides a person through a difficult problem. Over time, the spelling changed to *clue*, and people forgot about the thread. Today, a *clue* is a piece of information that helps solve a mystery or a puzzle, from a detective's case to a crossword.",
  },
  {
    task: "Write a paragraph on the history of the word marathon, from these notes. Notes: Marathon, a plain in Greece; battle of Marathon, 490 BCE, Greeks defeated the Persians; legend says a messenger ran about 40 km to Athens with the news and then died; first modern Olympics, 1896, a long race named after the legend; distance later fixed at 42.195 km; now also means any long, tiring activity.",
    model:
      "The word *marathon* comes from the name of a place in Greece. Marathon is a plain near the sea, where the Greeks defeated a Persian army in a famous battle in 490 BCE. According to a legend, a messenger ran all the way from Marathon to Athens, about 40 kilometers, to announce the victory, and then fell dead from exhaustion. When the first modern Olympic Games were held in Athens in 1896, the organizers created a long-distance race to honor this story and called it the marathon. Later, the distance was fixed at 42.195 kilometers. Since then, the word has also grown a wider meaning: today, a *marathon* can be any long, tiring activity, such as a marathon study session.",
  },
  {
    task: "Write a paragraph on the history of the word robot, from these notes. Notes: from a Czech play by Karel Čapek, 1920; based on the Czech robota, meaning forced labor or hard work; in the play, robots were artificial workers made in a factory; the play was translated and performed around the world; now means a machine that can do tasks by itself.",
    model:
      "The word *robot* is only about a hundred years old, and it was born in a play. In 1920, the Czech writer Karel Čapek wrote a play about a factory that made artificial workers. To name them, he used a word based on the Czech *robota*, which meant forced labor or hard, boring work. In the play, the robots did all the work that people did not want to do, until they rebelled. The play was translated into many languages and performed around the world, and the new word spread with it. At first, *robot* meant a human-like machine from a story. Today, it means any machine that can carry out tasks by itself, from a factory arm to a vacuum cleaner.",
  },
  {
    task: "Write a paragraph on the history of the word school, from these notes. Notes: from Greek skholē, meaning free time or leisure; free time was used for talking and learning; the word came to mean a place for discussion and lessons; passed through Latin schola into English; now means a place where children are taught.",
    model:
      "Surprisingly, the word *school* once meant free time. It comes from the Greek word *skholē*, which meant leisure, the time when a person did not have to work. In ancient Greece, people who had free time often spent it talking, arguing and learning from wise teachers. Because of this, *skholē* came to mean the discussions themselves, and then the place where they happened. The word passed into Latin as *schola*, meaning a place of lessons, and from Latin into English. Over many centuries, the meaning narrowed to the kind of school we know. Today, a *school* is a place where children are taught, and few students would describe it as free time.",
  },
  {
    task: "Write a paragraph on the history of the word tycoon, from these notes. Notes: from Japanese taikun, meaning great lord; taken from Chinese words for great and prince; used by foreigners for the military ruler of Japan in the 1850s; Americans used it as a nickname for President Lincoln; later for powerful businessmen; now means a rich and powerful person in business.",
    model:
      'The word *tycoon* traveled from East Asia to American business. It comes from the Japanese word *taikun*, meaning great lord, which itself was built from Chinese words for great and prince. In the 1850s, foreign visitors used *taikun* as a title for the shogun, the military ruler of Japan. Americans who had been to Japan brought the word home, and some of President Abraham Lincoln\'s assistants even called him "the Tycoon" as a joke. After that, the word moved from politics to money. People began to use it for powerful businessmen who controlled railways, oil or steel. Today, a *tycoon* is a very rich and powerful person in business, and its link to Japanese lords is mostly forgotten.',
  },
  {
    task: "Write a paragraph on the history of the word quarantine, from these notes. Notes: from Italian quaranta giorni, meaning forty days; Venice in the 1300s during the plague; ships from infected places had to wait forty days before people could land; the time showed whether anyone was sick; now means any period in which people or animals are kept apart to stop a disease spreading.",
    model:
      "The word *quarantine* comes from a number. In the 1300s, a terrible disease called the plague spread across Europe, and port cities such as Venice were afraid of ships that came from infected places. To protect the city, officials ordered these ships to wait offshore for forty days before anyone could come ashore. In Italian, forty days is *quaranta giorni*, and the waiting period came to be called a *quarantena*. Forty days was long enough to show whether anyone on board was sick. Over time, the word spread into English and other languages, and the exact number was dropped. Today, a *quarantine* is any period in which people or animals are kept apart to stop a disease from spreading, whether it lasts forty days or only a few.",
  },

  {
    task: "Write a paragraph on the history of the word muscle, from these notes. Notes: from Latin musculus, meaning little mouse; mus means mouse; Romans thought a moving muscle under the skin looked like a mouse running; came into English through French in the 1500s; related to mouse in English",
    model:
      "The word *muscle* comes from a surprising animal: the mouse. In Latin, *mus* meant mouse, and *musculus* meant little mouse. The Romans used *musculus* for a muscle because, when a person flexed an arm, the moving muscle under the skin seemed to look like a small mouse running beneath a blanket. The word passed from Latin into French and then came into English in the 1500s. Today, few people think of mice when they lift weights, but the connection is still hiding in the language: the English word *mouse* and the word *muscle* grew from the same old root. So the next time you flex your arm, you are showing off a little mouse.",
  },
  {
    task: "Write a paragraph on the history of the word companion, from these notes. Notes: from Latin com, meaning with, and panis, meaning bread; a companion was someone you shared bread with; came into English through Old French compaignon, about 1300; related words: company, accompany",
    model:
      "The word *companion* began with a meal. It comes from two Latin parts: *com*, which meant with, and *panis*, which meant bread. A companion, then, was someone you shared bread with, the kind of person you sat down and ate with. The word traveled through Old French as *compaignon* and reached English around 1300. Its meaning grew wider over time, and today a companion is anyone who goes along with you, whether or not you eat together. The same roots appear in related words, such as *company*, a group of people together, and *accompany*, which means to go along with someone. Every time we call friends our companions, we are remembering that sharing food is one of the oldest ways to share a life.",
  },
  {
    task: "Write a paragraph on the history of the word alphabet, from these notes. Notes: from the first two Greek letters, alpha and beta; Greek letters came from Phoenician letters aleph and beth; aleph meant ox, beth meant house; first shapes looked like an ox head and a house; came into English in the 1500s",
    model:
      "The word *alphabet* is made from the names of the first two letters of the Greek alphabet, *alpha* and *beta*. Putting them together was a little like calling the English alphabet the ABCs. The Greeks had borrowed their letters from the Phoenicians, whose first two letters were *aleph* and *beth*. In the Phoenician language, *aleph* meant ox and *beth* meant house, and the earliest shapes of these letters were simple drawings of an ox's head and a house. Over many centuries, the drawings changed into the letters A and B that we write today. The word *alphabet* came into English in the 1500s, and with it came a reminder that our writing began with pictures of everyday things.",
  },
  {
    task: "Write a paragraph on the history of the word goodbye, from these notes. Notes: started as God be with ye, a blessing, in the 1500s; spoken quickly, it was shortened to forms like godbwye; people changed God to good, probably because of good day and good night; now just a word for leaving",
    model:
      'The word *goodbye* began as a short blessing. In the 1500s, English speakers often said "God be with ye" when they parted, wishing that God would protect the other person. Because people said it so often and so quickly, the phrase was squeezed into shorter forms, such as *godbwye*, written as one word. Over time, the first part changed from *God* to *good*. This probably happened because people already said other parting phrases, such as "good day" and "good night," and the new word began to sound like them. Today, *goodbye* is simply the word we use when we leave, and most speakers have no idea that every time they say it, they are giving a blessing.',
  },
  {
    task: "Write a paragraph on the history of the word bus, from these notes. Notes: short for omnibus; omnibus is Latin for for all; used in France in the 1820s for horse-drawn coaches that anyone could ride for a small fare; came into English soon after; shortened to bus by the 1830s; now used for motor vehicles",
    model:
      'The word *bus* is a shortened form of a Latin word, *omnibus*, which means "for all." In France in the 1820s, a new kind of horse-drawn coach appeared that anyone could ride for a small fare, instead of only the rich people who owned carriages. Because it was meant for everyone, it was called an *omnibus*. The idea and the name soon spread to England, and English speakers quickly found the long word too slow to say. By the 1830s, they had cut it down to just its last part, *bus*. The horses have long since been replaced by engines, but the name still describes the idea that a bus is a vehicle for all.',
  },
  {
    task: "Write a paragraph on the history of the word volcano, from these notes. Notes: from the island of Vulcano, near Sicily, Italy; the island was named after Vulcan, the Roman god of fire and metalworking; Romans believed his forge was under the island; smoke and fire came from it; came into English in the 1600s through Italian",
    model:
      "The word *volcano* comes from a real island and an ancient god. Near Sicily, in Italy, there is a small island with a smoking mountain called Vulcano. The Romans named it after Vulcan, their god of fire and metalworking. They believed that Vulcan's forge, the workshop where he made weapons for the gods, lay deep beneath the island, and that the smoke and fire rising from it came from his work. Italians used the name for other fire-breathing mountains as well, and the word passed into English in the 1600s. Today, scientists know that volcanoes are caused by melted rock, not by a god, but the old story is still alive in the word.",
  },
  {
    task: "Write a paragraph on the history of the word astronaut, from these notes. Notes: from two Greek words: astron, meaning star, and nautes, meaning sailor; so an astronaut is a star sailor; first used in English in the 1920s and 1930s in stories; became common in the late 1950s and 1960s when people began to travel into space",
    model:
      'The word *astronaut* means "star sailor." It is made from two Greek words: *astron*, which means star, and *nautes*, which means sailor, the same root found in *nautical*. The word was first used in English in the 1920s and 1930s, mostly in stories about imaginary journeys into space. At that time, no one had actually left Earth. In the late 1950s and 1960s, however, real people began traveling into space, and the word suddenly became common. Of course, astronauts do not sail to the stars, which are far too distant. Still, the name captures the spirit of exploration, comparing space travelers to the sailors who once crossed unknown oceans.',
  },
  {
    task: "Write a paragraph on the history of the word jeans, from these notes. Notes: from Genoa, a port city in Italy; a strong cotton cloth from Genoa was called jean; the French name for Genoa was Gênes; worn by sailors and workers; in 1873 Levi Strauss and Jacob Davis made work pants with metal rivets from denim; the pants came to be called jeans",
    model:
      "The word *jeans* comes from the name of a city. In Genoa, a busy port in Italy, workers made a strong cotton cloth that sailors and laborers wore because it lasted a long time. In French, the city was called *Gênes*, and in English the cloth from Genoa came to be called *jean*. Much later, in 1873, Levi Strauss and Jacob Davis made work pants in the United States from a similar sturdy cloth called denim, and they added metal rivets to make the pockets stronger. These pants were popular with miners and farmers, and over time people called them *jeans*. Today, jeans are worn all over the world, but their name still points back to an Italian harbor.",
  },
];

/** writingJudgedTopics6b are the grade 6 writing topics judged by a model, part two. */
export const writingJudgedTopics6b: readonly TopicDef[] = [
  {
    id: "writing-a-letter-to-a-leader",
    title: t("Writing a Letter to a Leader", "给领导人写信"),
    summary: t(
      "Write a letter to a principal, mayor or council that asks for one change about food or farming, with at least two relevant reasons backed by facts and a respectful tone throughout.",
      "给校长、市长或议会写一封信，就食物或农业提出一项改变的请求，至少给出两个有事实支持的相关理由，并自始至终保持尊重的语气。",
    ),
    intro: t(
      "A persuasive letter to a mayor or principal works best when it opens with one clear request, backs up each reason with concrete evidence (such as kilograms of wasted food or saved travel time), and keeps a courteous tone from greeting to signature.",
      "写给市长或校长的倡议信最有说服力的写法，是开篇直截了当提出一项具体请求，用真实数据或事实支撑每条理由，并从称呼到落款都保持礼貌尊重。",
    ),
    prerequisites: after("writing-an-opinion-piece", "choosing-relevant-reasons"),
    encompasses: [{ topic: "writing-an-opinion-piece", weight: 0.2 }],
    xp: 22,
    strand: "writing",
    criteria: ["g6-states-request", "g6-relevant-reasons", "g6-respectful-tone", "w4-concludes"].map(criterion),
    knowledgePoints: [
      point(
        "the-request-and-the-reasons",
        t("The Request and the Reasons", "请求与理由"),
        t(
          "A letter to a leader states its **request** early and clearly, in one sentence: *I am writing to ask you to let our students start a vegetable garden behind the gym.* Then it gives at least two **relevant reasons**, each in its own paragraph, and backs each one with a fact or an example: a number you counted, something that happened or what an expert said. Leave out reasons that are only feelings or about something else.\n\n> **Watch out.** Check that every reason is backed by a concrete fact or example—saying *“it would be nice”* is not evidence.",
          "给领导人的信要尽早、清楚地用一句话说出**请求**：*I am writing to ask you to let our students start a vegetable garden behind the gym.* 然后至少给出两个**相关的理由**，每个理由一段，并用事实或例子支持：你统计的数字、发生过的事或专家说的话。不要写只是感觉或与请求无关的理由。\n\n> **注意。** 确保每条理由背后都有具体事实或例子——只说“这样会很好”不算证据。",
        ),
        writingGenerator(
          t(
            "Write the letter in English, stating your request early and giving at least two reasons backed by facts.",
            "用英语写这封信，尽早说出你的请求，并至少给出两个有事实支持的理由。",
          ),
          letterBank,
          ["g6-states-request", "g6-relevant-reasons", "w4-concludes"],
          { minWords: 120, maxChars: 4000 },
          checkedPiece(
            "Check that your opening paragraph states the exact request, that at least two body paragraphs give relevant reasons backed by facts from the notes, and that the letter closes cleanly.",
            "检查首段是否明确提出请求、至少两个主体段给出了有笔记事实支撑的相关理由，且信末收尾得体。",
          ),
        ),
      ),
      point(
        "a-respectful-tone",
        t("A Respectful Tone", "尊重的语气"),
        t(
          "A leader is more likely to listen to a letter that is **polite**. Open with a greeting (*Dear Mayor Okafor,*) and close with a sign-off (*Sincerely,* or *Respectfully,*) and your name. Ask rather than demand, never insult, and show that you understand the leader's side: *I know the school day is already full.* End by thanking the reader and, if you can, offering to help.\n\n> **Watch out.** Read your sentences aloud for pushy words like *must*, *stupid*, or *you never*—replace them with polite requests and practical offers to help.",
          "**礼貌**的信更容易让领导人听进去。用称呼开头（*Dear Mayor Okafor,*），用结束语（*Sincerely,* 或 *Respectfully,*）和你的名字结尾。要请求而不是要求，绝不侮辱，并表明你理解领导人的立场：*I know the school day is already full.* 最后感谢读者，如果可以的话，表示愿意帮忙。\n\n> **注意。** 大声读一遍草稿，排查 *must*、*you never* 等生硬或指责性措辞，换成礼貌的请求和切实的协助意愿。",
        ),
        writingGenerator(
          t(
            "Write the letter in English with a greeting, a closing and a polite, respectful tone throughout.",
            "用英语写这封信，要有称呼和结束语，并自始至终保持礼貌、尊重的语气。",
          ),
          letterBank,
          ["g6-respectful-tone", "g6-states-request", "w4-concludes"],
          { minWords: 120, maxChars: 4000 },
          checkedPiece(
            "Verify the formal greeting, courteous wording throughout, acknowledgment of any constraint, thank-you closing, and sign-off with your name.",
            "核对是否包含规范称呼、全程礼貌措辞、对现实难处的体谅、致谢结尾以及落款署名。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-sports-column",
    title: t("Writing a Sports Column", "写体育专栏"),
    summary: t(
      "Write a column that takes a clear position on a question about sport, supports it with specific examples from games, teams or rules, and answers the other side fairly.",
      "写一篇专栏文章，对一个体育问题表明清楚的立场，用比赛、球队或规则中的具体例子来支持，并公正地回应对方的观点。",
    ),
    intro: t(
      "A great sports column takes a clear stand right away—say, on whether video replay improves a match—backs it up with vivid examples from real games, and answers the strongest counterargument fairly before landing a punchy final line.",
      "一篇精彩的体育专栏开篇就鲜明表态——例如视频回放是否该用于判罚——用真实赛场事例支撑观点，公正回应反对声音，最后用一句有力的话收尾。",
    ),
    prerequisites: after("writing-a-letter-to-a-leader"),
    encompasses: [{ topic: "writing-a-letter-to-a-leader", weight: 0.2 }],
    xp: 22,
    strand: "writing",
    criteria: ["g6-takes-a-position", "g6-supports-with-examples", "g6-answers-other-side"].map(criterion),
    knowledgePoints: [
      point(
        "a-position-and-examples",
        t("A Position and Examples", "立场与例子"),
        t(
          "A column takes a **position** and says it where no reader can miss it, often in the first two sentences: *In youth sports, every player should get equal playing time.* A title can help: *Should Every Player Play?* Then it supports the position with **specific examples** from sport: a game you saw, a team you played on, a rule, a famous match. One real example convinces more than three general claims.\n\n> **Watch out.** Do not sit on the fence (*“Both sides are good”*)—pick one clear side and prove it with concrete sports examples.",
          "专栏文章要表明**立场**，并把它放在读者不会错过的地方，通常在前两句：*In youth sports, every player should get equal playing time.* 标题也有帮助：*Should Every Player Play?* 然后用体育中的**具体例子**来支持立场：你看过的一场比赛、你参加过的球队、一条规则、一场著名的比赛。一个真实的例子比三个笼统的说法更有说服力。\n\n> **注意。** 不要模棱两可地说“两边都有道理”——明确站定一方，并用具体的赛场或规则实例加以证明。",
        ),
        writingGenerator(
          t(
            "Write the sports column in English, stating your position clearly and supporting it with specific examples from sport.",
            "用英语写这篇体育专栏，清楚地表明你的立场，并用体育中的具体例子来支持。",
          ),
          columnBank,
          ["g6-takes-a-position", "g6-supports-with-examples", "g6-answers-other-side"],
          { minWords: 140, maxChars: 4000 },
          checkedPiece(
            "Check that your opening states one clear position, each body paragraph uses a specific sports example rather than vague generalities, and you address the opposing view.",
            "检查开头是否亮明唯一清晰的立场、主体段是否用具体体育实例而非空泛议论，并回应了反方观点。",
          ),
        ),
      ),
      point(
        "answering-the-other-side",
        t("Answering the Other Side", "回应对方的观点"),
        t(
          "A strong column admits that some people disagree. State their view **fairly**, the way they would say it (*Some people argue that the best players should play most, because winning teaches young people to compete.*), grant what is true in it, and then explain why your position is still stronger: *However, at this age, the purpose of sport is to learn.* End by returning to your position in a short, memorable line.\n\n> **Watch out.** Do not caricature the other side as foolish—state their best reason honestly, then show why your argument outweighs it.",
          "有力的专栏文章会承认有人不同意。**公正地**说出他们的观点，就像他们自己会说的那样（*Some people argue that the best players should play most, because winning teaches young people to compete.*），承认其中正确的部分，然后解释为什么你的立场仍然更有力：*However, at this age, the purpose of sport is to learn.* 最后用一句简短、令人难忘的话回到你的立场。\n\n> **注意。** 不要把反方观点丑化成荒唐的说法——如实陈述对方最有力的理由，再说明为什么你的立场更占上风。",
        ),
        writingGenerator(
          t(
            "Write the sports column in English, stating the other side fairly and explaining why your position is still stronger.",
            "用英语写这篇体育专栏，公正地说出对方的观点，并解释为什么你的立场仍然更有力。",
          ),
          columnBank,
          ["g6-answers-other-side", "g6-takes-a-position", "g6-supports-with-examples"],
          { minWords: 140, maxChars: 4000 },
          checkedPiece(
            "Verify that your counterargument paragraph states the opposing view fairly, pivots with *however* or *yet* to explain why your side still wins, and closes with a memorable final line.",
            "核对反方回应段是否公正陈述了对方理由、用 *however* 或 *yet* 转折说明己方更强，并以有力的结尾句收束。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-word-history",
    title: t("Writing a Word History", "写词语的历史"),
    summary: t(
      "Write a paragraph from notes on where a word came from, how its meaning or form changed over time and why, ending with what it means now.",
      "根据笔记写一段话，说明一个词的来源、它的意思或形式随时间发生了怎样的变化以及原因，最后说出它现在的意思。",
    ),
    intro: t(
      "Every word carries a mini-story: *clue* began as a ball of thread in Old English before a Greek maze myth turned it into a hint for solving mysteries. A word history traces that journey from origin to shift to modern meaning.",
      "每个词背后都藏着一段小历史：*clue* 最初在古英语里指一团线球，后来借由希腊迷宫神话演变成了“破案线索”。写词语历史，就是按时间串起它的起源、演变与今义。",
    ),
    prerequisites: after("writing-a-history-explanation", "words-from-other-languages"),
    encompasses: [{ topic: "words-from-other-languages", weight: 0.2 }],
    xp: 22,
    strand: "writing",
    criteria: ["g6-word-origin", "g6-explains-change", "w4-concludes"].map(criterion),
    knowledgePoints: [
      point(
        "where-the-word-began",
        t("Where the Word Began", "这个词从哪里来"),
        t(
          "A word history begins at the **origin**: the language, person or place the word came from and what it first meant. *The word salary comes from the Latin salarium, which is related to sal, the Latin word for salt.* Use the facts in the notes exactly, and set the word you are writing about in italics or quotation marks so the reader knows you are talking about the word itself.\n\n> **Watch out.** Include *both* where the word came from (source language, place, or person) and its earliest meaning before moving on to how it changed.",
          "词语的历史从**来源**写起：这个词来自哪种语言、哪个人或哪个地方，最初是什么意思。*The word salary comes from the Latin salarium, which is related to sal, the Latin word for salt.* 准确使用笔记中的事实，并把你要写的词用斜体或引号标出，让读者知道你说的是这个词本身。\n\n> **注意。** 在写词义演变之前，务必把“来自哪里（源语言、人物或地名）”和“最初的意思”两项都交代清楚。",
        ),
        writingGenerator(
          t(
            "Write the history of the word in English from the notes, beginning with where it came from and what it first meant.",
            "根据笔记用英语写出这个词的历史，从它的来源和最初的意思写起。",
          ),
          wordHistoryBank,
          ["g6-word-origin", "g6-explains-change", "w4-concludes"],
          { minWords: 90, maxChars: 3200 },
          checkedPiece(
            "Check that your opening names the exact source and original meaning from the notes, marks the target word clearly, and traces the shift up to its modern meaning.",
            "检查开头是否准确写出笔记中的来源与原义、清晰标出目标词，并一直交代到它的现代含义。",
          ),
        ),
      ),
      point(
        "how-the-meaning-changed",
        t("How the Meaning Changed", "意思是怎样变化的"),
        t(
          "The heart of a word history is the **change**. Take the reader through it in order, with time words (*in the 1300s*, *over the next centuries*, *by the 1700s*), and give the **reason** for each change: a story, a belief, a new invention, a word that traveled with traders. End with what the word means **now**, and, if you can, how far that is from where it began.\n\n> **Watch out.** Do not jump straight from the ancient root to today's meaning—explain *what caused* the shift in between.",
          "词语历史的核心是**变化**。用时间词（*in the 1300s*、*over the next centuries*、*by the 1700s*）按顺序带读者了解这个变化，并说出每次变化的**原因**：一个故事、一种信仰、一项新发明、一个随商人传播的词。最后说出这个词**现在**的意思，如果可以的话，再说说它与最初的意思相差多远。\n\n> **注意。** 不要从古老起源直接跳到现代意思——必须交代中间*是什么原因*推动了词义转变。",
        ),
        writingGenerator(
          t(
            "Write the history of the word in English from the notes, explaining how and why its meaning changed and what it means now.",
            "根据笔记用英语写出这个词的历史，说明它的意思是怎样以及为什么变化的，以及它现在的意思。",
          ),
          wordHistoryBank,
          ["g6-explains-change", "g6-word-origin", "w4-concludes"],
          { minWords: 90, maxChars: 3200 },
          checkedPiece(
            "Trace the timeline in your paragraph: origin, cause of each shift in chronological order, and a clear closing sentence stating what the word means today.",
            "顺着段落检查时间线：来源、按时间顺序交代每次演变的原因，以及点明现代含义的结尾句。",
          ),
        ),
      ),
    ],
  },
];
