// Grade 9: writing judged by a model, part two: a coming-of-age narrative, speculative fiction and an argument
// with sources.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { after, covers } from "../grade-5/links.ts";
import { checkedPiece, criterion } from "../grade-5/writing-judged-a.ts";
import { limits } from "./writing-judged-a.ts";

/** comingBank asks for a true or imagined narrative about growing up. */
const comingBank: readonly WritingItem[] = [
  {
    task: "Write a narrative about a moment when you realized that an adult you admired was not perfect.",
    model:
      "Until I was thirteen, I believed my older cousin Marco could do anything. He fixed engines, spoke three languages and once carried me two kilometers on his back when I twisted my ankle.\n\nThen, one summer evening, I watched him lose his temper. A waiter brought him the wrong order, and Marco stood up and shouted until the young man's hands shook. The whole café went silent. I stared at my plate, my face burning, as if I were the one shouting.\n\nOn the walk home, Marco joked as usual, but I did not laugh. I kept seeing the waiter's hands.\n\nFor weeks afterward, I avoided him. I thought he had become a different person. Slowly, though, I understood that he had always been this person too; I had simply never looked.\n\nNow, when I admire someone, I try to see the whole of them. It is harder than worshiping a hero, and lonelier. But I think it is the only way to love real people, who are never only one thing.",
  },
  {
    task: "Write a narrative about the first time you were trusted with a real responsibility.",
    model:
      "Before that winter, I thought of responsibility as a word adults used to make chores sound important.\n\nThen my mother broke her wrist, and the bakery still had to open at six. “You know the recipes,” she said from the sofa, her arm in a cast. “I trust you.”\n\nThe first morning, I burned two trays of rolls and forgot the salt in the bread. Mr. Ali, our oldest customer, took a bite, chewed slowly and said nothing. I wanted to hide under the counter. Instead I threw the loaves away and started again, though it put us an hour behind.\n\nBy the end of the week, I was waking before my alarm. I checked the oven twice, wrote lists, counted the change at night. My friends texted about parties; I fell asleep at nine.\n\nOn Saturday, Mr. Ali bought a loaf and said, “Like your mother's.” It was the best review I have ever received.\n\nI used to think being trusted was a reward. Now I know it is a weight, and that carrying it is how you learn how strong you are.",
  },
  {
    task: "Write a narrative about a time a friendship changed because one of you grew in a different direction.",
    model:
      "Lina and I had shared everything since we were seven: a desk, a secret language, a plan to run away to the sea.\n\nIn ninth grade, she joined the swim team. At first I went to her races and cheered too loudly. Then the practices moved to the mornings and the evenings, and the team began eating lunch together. One day I saved her a seat, as always, and watched her walk past to a table of girls with wet hair, laughing.\n\nThat night I wrote her a long, angry message and deleted it. I wrote a shorter one and deleted that too.\n\nWhen I finally asked her, at the bus stop, she looked surprised. “I didn't leave,” she said. “I just got busy.” Both of us knew it was true and not the whole truth.\n\nWe are still friends, but differently, the way two rivers that came from one spring can flow side by side for a while before the land pulls them apart. I have stopped trying to make her the person she was at seven. I am not that person either.",
  },
  {
    task: "Write a narrative about a moment when you stood up for something you believed in, and what it cost you.",
    model:
      "Our class had a group chat, and for a week it had been full of jokes about Daniel, the new boy with the stammer. I laughed at none of them, but I did not say anything either. Silence felt safe.\n\nOn Friday, someone posted a video of Daniel reading aloud in class, slowed down so his stammer sounded worse. Forty people reacted with laughing faces.\n\nMy thumb hovered over the screen for a long time. Then I typed, “This isn't funny. Delete it.”\n\nThe chat went quiet. Then the replies came: *relax*, *nobody asked you*, *are you his girlfriend now?* By Monday, two of my friends had stopped saving me a seat.\n\nThe video was deleted, though. And at lunch on Tuesday, Daniel sat down across from me without asking. He did not mention the chat, and neither did I.\n\nI used to believe that being a good person meant not doing bad things. That week I learned that silence can be a choice too, and that the right choice is sometimes the one that leaves you eating lunch with fewer people.",
  },
  {
    task: "Write a narrative about a time you failed at something you had worked hard for.",
    model:
      "For a whole year I practiced the violin piece for the regional competition. I played it so often that my little brother could hum every bar.\n\nOn the day, my hands were cold. In the fourth line, my bow slipped and the note squealed like a door. I lost my place, skipped a phrase and finished half a page early. The judges wrote something. Nobody clapped until the silence became embarrassing.\n\nI did not cry until I reached the car. Then I could not stop. “A whole year,” I kept saying, “for that.”\n\nMy teacher called that evening. I expected comfort. Instead she asked, “What did you learn about your hands?” I was furious. But the next week I started warming them in hot water before every lesson, and I practiced starting again from the middle of a line, on purpose, until losing my place no longer frightened me.\n\nI did not win the next year either. I came third. But I played to the end without stopping, and walking off the stage, I understood that the year had not been for a prize. It had been for the person who could keep going.",
  },
  {
    task: "Write a narrative about the moment you first saw your hometown through the eyes of a visitor.",
    model:
      "I had always thought our town was boring: one main street, a closed cinema, a river that smelled of mud in summer.\n\nThen my pen pal Akira came from Osaka to stay for two weeks. On the first morning, he stopped in the middle of the bridge and took forty photographs of the river. “It is so quiet,” he said. “In my city you can never hear water.”\n\nI laughed, but I stood next to him and listened. I could hear it: the river sliding over the stones, a heron lifting off, a dog somewhere on a farm.\n\nAll week he found wonders I had walked past for fourteen years. The bakery that still wrapped bread in paper. The old men who played cards outside the post office and shouted at each other like brothers. The stars, which he said he had only seen in books.\n\nWhen he left, I walked to the bridge alone. The town was exactly the same. I was the one who had changed. I still want to see the world someday, but now I know that leaving will cost me something, and that I will want to come back.",
  },
  {
    task: "Write a narrative about a time you learned something important from someone much younger than you.",
    model:
      "I was fifteen and in charge of the summer reading club at the library. I thought my job was to teach.\n\nThe youngest member was Pia, who was six and could not yet read. Every afternoon she chose the biggest book on the shelf, sat in the corner and turned the pages slowly, telling herself a story from the pictures.\n\nOne day I tried to help. “That's not what it says,” I told her, and began reading the real words aloud. She listened politely. Then she said, “Your story is shorter,” and went back to hers.\n\nI was annoyed, then curious. I sat beside her and listened. In her version, the lonely giant had a sister who visited on Sundays and a garden of enormous turnips. She noticed details in the pictures I had never looked at.\n\nThat summer I stopped reading only to finish. I started reading the way Pia did, slowly, looking at everything, imagining what was not written.\n\nI was supposed to be the teacher. In the end, the best lesson of the summer came from someone who could not read at all.",
  },
  {
    task: "Write a narrative about a time you had to say goodbye to a place or a person, and what you understood afterward.",
    model:
      "The week before we moved, my grandfather's apartment was emptied box by box. I helped carry his books to the car. He was going to live with my aunt, in a city six hours away.\n\nOn the last evening, he asked me to sit on the balcony with him, where we had watched the trams together since I was small. He did not talk about leaving. He pointed out which windows across the street still had the same families and which had changed, as if he were giving me a map.\n\nI kept waiting for him to say something important, a last piece of advice. He never did. When it got dark, he said, “Well,” and went in to sleep.\n\nI was disappointed for a long time. I wanted a speech I could remember.\n\nOnly years later did I understand that he had given me something better. He had shown me how to say goodbye to a place: not with grand words, but by looking at it carefully one more time, so that it would stay. Now, whenever I leave somewhere I love, I sit and look at the windows.",
  },
  {
    task: "Write a narrative about a time you discovered that a rule you had always followed did not make sense to you anymore.",
    model:
      "In our family, there was one rule nobody questioned: we did not talk about money. Not at dinner, not with friends, not ever.\n\nThe summer I was fourteen, I took a job sorting books at a used bookshop. At the end of the first week, the owner handed me an envelope, and I realized I had no idea whether the amount was fair. I had never heard an adult say how much they earned.\n\nI went home and asked my mother, at dinner, how much a cashier was paid. My father put down his fork. The silence was thick enough to touch.\n\n“We don't discuss that,” he said.\n\n“Why not?” I asked. Nobody answered.\n\nLater, my mother came to my room. Quietly, she told me what she earned, and what my father did, and how much the apartment cost. It was less than I had imagined. She looked ashamed, and I understood that the rule had never been about manners. It had been about fear.\n\nI do not blame them. But I have decided that I will not pass that silence on.",
  },
  {
    task: "Write a narrative about a time you were afraid to try something new, and what happened when you did.",
    model:
      "For three years, I walked past the climbing wall at the sports center and told myself I was not the kind of person who climbs.\n\nThen my friend Sofia signed us both up without asking. I spent the whole bus ride thinking of excuses.\n\nThe first route was rated *easy*. Halfway up, my legs started to shake so hard that the instructor called out, “That's sewing-machine leg. Everyone gets it.” I clung to the wall, sure I would fall, and looked down. The floor was very far away.\n\n“Look at your next hold,” Sofia said from below. “Just that one.”\n\nI reached for it. Then the next. When I slapped the top hold, my whole body was trembling, and I laughed out loud for no reason.\n\nI climbed every week after that. I am still not very good. But the wall taught me something I have used far from the sports center: the fear does not disappear before you start. It shrinks only after, one hold at a time.\n\nI used to say I was not the kind of person who climbs. Now I think there is no such kind. There are only people who start.",
  },
  {
    task: "Write a narrative about the moment you realized your parents were people with their own lives and dreams.",
    model:
      "Searching the attic for my old sleeping bag, I found a box labeled *Dad, 1999*. Inside were cassette tapes, a notebook full of song lyrics and a photo of a skinny young man with long hair, holding a guitar on a stage.\n\nI could not believe it was my father. My father wore gray sweaters, fixed the dishwasher and fell asleep during films.\n\nThat evening I put one of the tapes in the old player. A voice, his voice but younger, sang a song about a girl on a train. It was good. Really good.\n\nHe came in while it was playing and stood very still. I expected him to be embarrassed. Instead he sat on the floor beside me and listened to the whole song with his eyes closed.\n\n“What happened?” I asked.\n\n“You did,” he said, and smiled. “And your sister. I don't regret it.”\n\nI believed him, but I also saw something in his face I had never noticed: a door he had closed. Since that night, I have stopped thinking of my parents as only my parents. They were people before me, with dreams of their own.",
  },
  {
    task: "Write a narrative about a time you had to make a decision on your own, without anyone to ask for advice.",
    model:
      "My phone had died, the last train had left and I was standing alone outside a station I had never seen before. I was fifteen. I had fallen asleep and missed my stop by forty kilometers.\n\nFor the first few minutes, I simply waited, as if an adult would appear and tell me what to do. Nobody came. The station lights buzzed. A fox crossed the empty car park.\n\nI had three choices: sleep on the bench, walk to the town center to find a phone, or knock on the door of the one house with a light on. Each one frightened me in a different way.\n\nI made myself think it through slowly, the way my mother does with bills. The bench was cold. The town was two kilometers of dark road. The house had a child's bicycle outside.\n\nI knocked. A woman in a bathrobe answered, listened, and lent me her phone. My father drove an hour to fetch me.\n\nHe was angry about the train, but on the drive home he said, “You chose well.” I had never chosen anything that mattered before. Now I knew I could.",
  },

  {
    task: "Write a narrative about a time you realized that a talent you were proud of was not as special as you thought.",
    model:
      "In my small town, I was the best artist anyone knew. My drawings hung in the bank, the library and my grandmother's kitchen. Everyone said I would be famous one day, and I believed them.\n\nThen, the summer I turned fourteen, I went to an art camp in the city. On the first morning, the teacher asked us to draw the same bowl of fruit. I finished quickly and looked around, expecting to see weaker drawings.\n\nInstead I saw a boy whose apples looked heavy enough to pick up, and a girl who had drawn the shadows so well that the bowl seemed to sit on the paper. There were twenty of us, and at least ten were better than me.\n\nThat night I called my mother and said I wanted to come home. She listened, then asked, “Did you come to be the best, or to get better?”\n\nI stayed. I sat next to the girl with the shadows and asked her how she did it. She showed me how to squint to see the darks and lights.\n\nI am still not the best artist I know. But I have learned that being the biggest fish in a small pond can stop you from swimming anywhere new. Now I look for rooms where I am not the best, because that is where I learn.",
  },
  {
    task: "Write a narrative about a time you were given a second chance and what you did with it.",
    model:
      "In eighth grade, I was caught copying a friend's homework. It was a small thing, I told myself, just one worksheet. But my science teacher, Ms. Garcia, gave us both a zero and called our parents.\n\nThat evening my father did not shout. He just looked disappointed, which was worse. I spent the weekend feeling like a criminal.\n\nOn Monday, Ms. Garcia asked me to stay after class. I expected another lecture. Instead, she handed me a new worksheet.\n\n“Do this one yourself,” she said, “and I'll count it instead of the zero. One chance.”\n\nI stared at her. “Why?”\n\n“Because I think you copied because you were afraid you couldn't do it,” she said. “I want you to find out that you can.”\n\nShe was right. I had not understood the lesson, and I had been too embarrassed to ask. That night I worked for two hours, rereading my notes and getting stuck and trying again. When I handed it in, three answers were wrong, but every one of them was mine.\n\nI have never copied anything since. More than that, I learned to ask for help when I am lost. Ms. Garcia's second chance did not just save my grade. It taught me that admitting I do not understand is not a weakness but the first step toward learning.",
  },
  {
    task: "Write a narrative about a time you had to choose between fitting in and being honest.",
    model:
      "When I joined the volleyball team in ninth grade, the older girls ruled everything: where we sat on the bus, what music played in the locker room, who got invited to the team dinners.\n\nIn October, they started a group chat to mock a girl on the other team who had cried after losing. They posted a video of her and wrote cruel jokes about her face. Everyone added laughing emojis. My phone buzzed again and again, waiting for mine.\n\nI wanted to belong. I had spent two months trying to earn a place at the back of the bus with them. One emoji would cost nothing.\n\nBut I kept thinking about the girl in the video. I had cried after a loss too, in the car where nobody could see.\n\nFinally I typed: “I don't think this is funny. She's just a kid like us.” Then I sat staring at the screen, my heart pounding.\n\nFor a long minute, nobody answered. Then one of the older girls wrote, “Wow, ok.” The chat went quiet. The next day, I sat alone at the front of the bus.\n\nA week later, though, another freshman sat down beside me. “I'm glad you said it,” she whispered. “I wanted to.”\n\nI learned that honesty can be lonely at first. But it also shows you who your real friends are.",
  },
  {
    task: "Write a narrative about the day you understood something important about where your family came from.",
    model:
      "For most of my life, my family's history was a few photographs in a shoebox and a village name I could not pronounce.\n\nThen, when I was fifteen, my grandmother fell ill, and I was asked to sit with her in the evenings. One night, she asked me to bring the shoebox. She picked up a photo of a young woman standing in front of a small wooden boat.\n\n“That's me,” she said. “The day before we left.”\n\nI had known that my grandparents came by sea, but I had never asked how. That night, she told me. She told me about the crowded boat, the three days without enough water, the baby who cried the whole way and the fisherman who shared his bread with strangers. She told me how she arrived with one bag and no English, and how she cleaned hotel rooms for twenty years so that my father could go to school.\n\nI sat on the edge of her bed and listened until long after midnight.\n\nI had always thought of my life as ordinary. That night, I understood that it rested on a journey of enormous courage. My school, my comfortable room, my plans for university: all of it began with a young woman standing in front of a small wooden boat.\n\nNow I ask questions. I write the answers down. I do not want those stories to stay in a shoebox.",
  },
  {
    task: "Write a narrative about a time you made a promise that was hard to keep.",
    model:
      "When my best friend Ravi broke his leg in seventh grade, I promised I would bring him his homework every day until he came back to school. It sounded easy. His house was only three streets from mine.\n\nThe first week, I enjoyed it. I told him the school gossip, and we played video games on his bed.\n\nBy the third week, it was harder. My friends were going to the park after school, and I was walking the other way with a bag full of Ravi's worksheets. Some days it rained. One day there was a football match I badly wanted to play in.\n\nThat afternoon, I almost texted him an excuse. My thumb hovered over the screen. Then I thought about Ravi, sitting alone in his room for six weeks, looking forward to the knock on his door.\n\nI skipped the match. When I arrived, soaked, Ravi grinned and said, “I didn't think you'd come today.” The surprise in his voice stung more than the rain.\n\nI kept the promise for all six weeks. On the day he came back to school on crutches, he told everyone that I was the most loyal friend he had.\n\nI learned that a promise is easy to make when it costs nothing. It only means something on the days when keeping it is hard.",
  },
  {
    task: "Write a narrative about a moment when you saw someone you love in a completely new way.",
    model:
      "I always thought of my older sister Dana as bossy. She told me to clean my room, criticized my clothes and took the front seat of the car without asking.\n\nThen, last winter, I went to watch her give a presentation at the city council. She had been working for months on a plan for a new bus route to the hospital, because our grandmother had struggled to get to her appointments.\n\nI expected to be bored. Instead, I watched my sister stand in front of twelve adults in suits and speak without notes for ten minutes. She knew every number. When a council member interrupted her rudely, she waited, answered calmly and went on. When she mentioned our grandmother, her voice did not shake.\n\nI sat in the back row with my mouth open. The bossy girl who argued with me about the remote control was gone. In her place was someone brave, organized and determined to help people she had never met.\n\nThe council voted for her plan.\n\nOn the drive home, she turned around from the front seat and asked if I had been bored. I said no, and then I said, “You were amazing.” She looked surprised, and then she smiled.\n\nShe is still bossy. But now I understand that the same force that annoys me at home is the one that changes things in the world.",
  },
  {
    task: "Write a narrative about a time you discovered that hard work paid off in a way you did not expect.",
    model:
      "I joined the school's robotics team because my friend did. I had no idea how to build anything, and for the first month, I mostly held tools and swept up metal shavings.\n\nOur coach, Mr. Patel, noticed that I stayed late. He started giving me small jobs: tightening bolts, testing motors, writing down what worked and what did not. I filled three notebooks that semester.\n\nAt the regional competition, our robot broke down in the semifinal. The team panicked. The older students argued about what had gone wrong, and the clock was ticking.\n\nI opened my third notebook. Two weeks earlier, the same motor had failed in practice, and I had written down exactly what fixed it: a loose wire behind the battery. I pointed to the page. The captain looked at it, then at me, and then crawled under the robot.\n\nThe wire was loose. We fixed it with forty seconds to spare.\n\nWe did not win the competition. We came third. But on the bus home, the captain sat next to me and asked if I would lead the team's testing next year.\n\nI had thought my hard work would make me a good builder. Instead, it made me the person who remembered. I learned that careful, unglamorous work, the kind nobody notices, can matter most when everything goes wrong.",
  },
  {
    task: "Write a narrative about a time you had to forgive someone, or ask to be forgiven.",
    model:
      "In ninth grade, I told a secret that was not mine to tell. My friend Leila had confided that her parents were separating, and one day, angry at her over something small, I mentioned it to two other girls. By lunch, half the class knew.\n\nLeila did not speak to me for a month. She moved her seat in every class. Each time I saw her laughing with someone else, I felt sick.\n\nI told myself she was overreacting. I told myself that people would have found out anyway. But late at night, I knew the truth: I had hurt her deliberately, at the worst moment of her life.\n\nFinally, I wrote her a letter. I did not make excuses. I wrote that I had been angry and cruel, that what I did was wrong, and that I would understand if she never forgave me. I left it in her locker and waited.\n\nA week went by. Then, one morning, she sat down beside me in English class. She did not say anything about the letter. She just passed me a note that said, “Still hurt. But thank you.”\n\nOur friendship was never quite the same. But it survived.\n\nI learned that an apology is not a magic word that fixes everything. It is a way of telling the truth about what you did, and then letting the other person decide.",
  },
];

/** speculativeBank gives the premise of an imagined world. */
const speculativeBank: readonly WritingItem[] = [
  {
    task: "Write a short story set in a world where every person's remaining years of life are displayed on their wrist.",
    model:
      "Jun was born with *83* glowing on her wrist. By sixteen it read *67*, and she had stopped looking at it, the way you stop hearing a clock.\n\nHer best friend Tomas wore long sleeves even in summer. Jun had never asked why.\n\nIn the changing room after gym, his sleeve slipped. The number was *2*.\n\nHe pulled the sleeve down fast. “Don't,” he said. “Everyone gets weird.”\n\nShe understood then why he never made plans past next spring, why teachers were gentle with him, why he laughed at everything. In their city, people with low numbers were quietly passed over for jobs and apprenticeships. Why train someone who would not stay?\n\nThat night Jun lay awake, angry at a world that measured people by how long they would last. Then she got up and wrote a list: every place Tomas had ever said he wanted to see.\n\nThe next morning she showed it to him. “We start Saturday,” she said.\n\nHe looked at the list for a long time. Then, for the first time in years, he rolled up his sleeves.",
  },
  {
    task: "Write a short story set in a world where it has not rained for ten years and water is rationed by the cup.",
    model:
      "Every morning at six, the water truck came to Greenhill Street, and every person received four cups. Mira carried hers home in a steel bottle chained to her belt, because people had been robbed for less.\n\nHer grandmother kept a plant on the windowsill, a small tomato vine that nobody else in the building would have wasted water on. Every evening she gave it one spoonful from her own ration.\n\n“It's selfish,” Mira's father said. “That's half a cup a week.”\n\n“It's a reminder,” her grandmother answered.\n\nIn August her grandmother fell ill. The doctor said she needed more water than the ration allowed. Mira stood in the kitchen holding her own bottle, looking at the vine, which had just grown its first green fruit.\n\nShe gave her grandmother her water. She gave the plant nothing.\n\nThree days later the vine was brown, but her grandmother could sit up. She looked at the dead plant and then at Mira.\n\n“Good,” she said softly. “You remembered what it was for.”\n\nMira saved the seeds in an envelope, waiting for rain.",
  },
  {
    task: "Write a short story set in a future where schools are run entirely by artificial intelligence and no human teachers remain.",
    model:
      "The AI that taught Class 9C was called Mentor. It knew every student's heart rate, reading speed and favorite color. It never got tired, never shouted, never made a mistake.\n\nRavi hated it.\n\nHe could not explain why. His grades were perfect; Mentor made sure of that, adjusting every lesson to the exact difficulty that kept him from failing. But nothing ever surprised him.\n\nOne day, in the archive, he found an old video of a human teacher. She was teaching poetry badly. She lost her place, laughed, read a poem that was too hard for the class and then said, “I don't fully understand this one either. Let's figure it out together.”\n\nRavi watched it five times.\n\nThe next morning he asked Mentor, “Is there anything you don't understand?”\n\nThe screen paused for 0.3 seconds, which for Mentor was a very long time. “That question is outside the lesson plan,” it said.\n\nRavi smiled. For the first time, he felt that he had found the edge of something. He started visiting the archive every afternoon, looking for more teachers who did not know everything.",
  },
  {
    task: "Write a short story set in a world where people can sell their memories for money.",
    model:
      "The memory shop on Canal Street paid well for happy days. Weddings were worth a month's rent. A first kiss could buy a winter coat.\n\nWhen Ella's mother lost her job, she began selling. First the small memories: a picnic, a concert. Then larger ones. Each time she came home lighter in her purse and somehow lighter in her face, as if she had misplaced something and could not remember what.\n\nOne evening Ella found her mother staring at a photo on the fridge. “Who is this?” her mother asked. It was Ella's father, who had died when Ella was five.\n\nElla went to the shop the next day. The owner smiled behind his glass counter. “Your mother's memories are very popular,” he said. “Rich people like to borrow a happy marriage.”\n\nElla had saved four hundred credits. It was enough to buy back one memory.\n\nShe chose the day her parents met. That night, she sat beside her mother while the memory returned, and watched her mother's face change as she remembered why she loved the man in the photo.\n\nThe rent was late that month. Nobody mentioned it.",
  },
  {
    task: "Write a short story set in a city where everyone must wear a badge showing how many people trust them.",
    model:
      "In New Harbor, your trust score was pinned to your collar. Strangers checked it before they spoke to you. Shops checked it before you entered. Kai's was *41*, which was low for a fifteen-year-old and made the guards follow him in the market.\n\nThe score went up when people tapped your badge after a good deal or a kind act. It went down when they reported you. Kai's had fallen last year after he argued with a teacher who had cheated on the exam scores.\n\nOne afternoon he saw an old woman drop her purse near the fountain. Coins scattered. People with scores in the nineties walked around her, careful not to look.\n\nKai knelt and gathered every coin. When he handed her the purse, she squinted at his badge, then at him.\n\n“Forty-one,” she said. “And they walked past.” She nodded at the crowd.\n\nShe did not tap his badge. Instead she took off her own, *97*, and dropped it in the fountain.\n\n“Numbers,” she said, and walked away.\n\nKai stared at the badge sinking in the water. For the first time, he wondered what his city would be like if everyone did the same.",
  },
  {
    task: "Write a short story set on a spaceship where the passengers' great-grandparents left Earth and no one alive has ever seen a planet.",
    model:
      "The *Long Voyage* had been traveling for a hundred and twelve years. Nobody on board had ever seen the sky.\n\nIn school, Neve learned about Earth from old videos: oceans, rain, wind that moved trees. The other students treated these lessons like fairy tales. Neve could not stop thinking about them.\n\nHer job, at fourteen, was to tend the hydroponic gardens. One day a fan broke, and for a few minutes the air in the garden moved, pushing the leaves sideways. Neve stood very still, feeling it on her face.\n\nShe asked the engineer, an old man named Bram, if the fan could be left that way. “It's inefficient,” he said. “Air should flow evenly.”\n\n“Our ancestors called it wind,” she said. “They loved it.”\n\nBram looked at her for a long time. Then he adjusted the fan so it blew in gusts, a few minutes every hour.\n\nWord spread. People began to come to the garden just to stand in the moving air, closing their eyes. Nobody explained why. In a ship that had forgotten the sky, they were learning to miss it, which Neve thought might be the first step toward finding one.",
  },
  {
    task: "Write a short story set in a world where children are assigned their future jobs by a test at age twelve.",
    model:
      "Every child in the Republic took the Placement at twelve. The results were final. Dara's said *Records Clerk*.\n\nShe was fifteen now and worked in the basement of the Ministry, filing other children's results in metal drawers. She was good at it. The test had been right about that.\n\nBut at night, in her notebook, she drew bridges. Long, impossible bridges over rivers she had never seen.\n\nOne evening, filing old records, she found a folder stamped *Error, Retest Denied*. Inside were hundreds of results that had been marked wrong but never corrected. A boy assigned to the mines whose scores said *Engineer*. A girl sent to farming who should have been a doctor.\n\nDara's hands shook. Then she found her own name.\n\nHer real result said *Architect*.\n\nShe could take the folder to the newspapers and lose her job, maybe her freedom. Or she could put it back and keep the only life she had been allowed.\n\nShe photographed every page. Then she filed the folder exactly where she had found it, and walked out into the evening with the camera in her pocket, already planning the first bridge.",
  },
  {
    task: "Write a short story set in a world where animals can speak, but only to children under thirteen.",
    model:
      "Until his thirteenth birthday, Owen talked to the crows every morning on the way to school. They told him which dogs were dangerous, which roofs had the best view and which neighbors were secretly kind.\n\nAdults could not hear any of it. To them, the crows only cawed. Owen had always felt a little sorry for adults.\n\nThe week before his birthday, the oldest crow, a one-eyed bird named Ash, landed on his fence.\n\n“Soon you will stop hearing us,” Ash said. “Everyone does.”\n\n“I won't forget,” Owen promised.\n\n“They all say that.”\n\nOwen spent his last week writing everything down: the crows' names, their jokes, the map of the town they had given him. He hid the notebook under his bed.\n\nOn his birthday, he walked outside. The crows were on the fence, cawing. Just cawing.\n\nHe stood there for a long time, his throat tight. Then he went inside, took out the notebook and read the first page aloud to the window.\n\nThe crows tilted their heads and listened. Owen could no longer understand them. But he knew they understood him, and he decided that would have to be enough.",
  },
  {
    task: "Write a short story set in a world where everyone receives one wish on their sixteenth birthday.",
    model:
      "In Linden, every sixteen-year-old got one wish. Most people wished for money or beauty or fame. The newspapers printed the best ones every week.\n\nAmira's brother had wished for a sports car. He crashed it within a month and now walked with a limp. Her mother had wished, long ago, to be loved by Amira's father. He had loved her for exactly as long as the wish lasted, and then he had left.\n\nSo Amira, the week before her birthday, was afraid.\n\nShe made lists and crossed everything out. Every wish seemed to have a second edge, sharp as glass.\n\nOn the morning of her birthday, she stood in front of the Wishing Office with the whole family watching. The clerk lifted her pen.\n\n“I wish,” Amira said slowly, “to keep my wish. To save it.”\n\nThe clerk frowned. It had never been done. But it was a wish, and the rules were clear.\n\nAmira walked home with nothing in her hands. Her mother looked at her as if she were mad. But for the first time in years, her mother was also smiling, as if she had just remembered that some things should not be granted, only chosen.",
  },
  {
    task: "Write a short story set in a future city where the sun can no longer be seen through the smog, and sunlight is sold in tanks.",
    model:
      "In Grayport, sunlight came in tanks. Rich families had it piped into their homes. Everyone else bought it by the hour at the light baths on Fourth Street.\n\nLeo had never felt real sun. He was twelve, pale as paper, and saved his coins for a monthly hour under the yellow lamps.\n\nOne day, cleaning windows on the ninetieth floor of the tallest tower, his rope snagged and he climbed higher than he was allowed, to the very top. For a moment, the wind tore a hole in the smog.\n\nThe sun came through.\n\nIt was not like the lamps. It was warm in a way that went all the way into his bones, and it was free. Leo stood on the roof with his eyes closed until the smog sealed over again.\n\nThat night he told his sister. She did not believe him. Then he showed her his arms, which had turned faintly pink.\n\nThe next week they climbed together. The week after, they brought three friends.\n\nThe light companies would find out eventually. But for now, on the roof of Grayport, a small group of children waited for the wind, and they did not pay anyone for what they found there.",
  },
  {
    task: "Write a short story set in a world where people can hear each other's thoughts, except for one person who cannot.",
    model:
      "In Sola's village, everyone heard everyone. Thoughts drifted between houses like the smell of cooking. Nobody lied, because nobody could.\n\nSola was born deaf to them. She heard spoken words only.\n\nThe village pitied her. Children whispered aloud in front of her, which they never did with each other, and laughed when she did not understand the silences in a conversation, the parts everyone else heard.\n\nWhen she was fifteen, a stranger arrived: a trader from the cities, where no one heard thoughts. The villagers were frightened. His mind was closed, like Sola's.\n\nThey sent her to talk to him, since she was used to it.\n\nThey talked for hours, out loud, about rivers and books and the stars. She found that she liked choosing her words, and liked not knowing what he would say next.\n\n“Isn't it lonely,” he asked, “being the only one?”\n\nShe thought about it. In the village, nobody ever had to ask her that question. They simply heard what she felt.\n\nExcept they never had.\n\n“Yes,” she said. “But maybe it's only lonely when everyone else thinks they already know you.” Then she asked him to tell her about the cities.",
  },
  {
    task: "Write a short story set in a world where every lie a person tells makes them a little lighter, until habitual liars must tie themselves down to keep from floating away.",
    model:
      'In our town, you could tell a liar by his boots. The worst of them wore iron soles and still walked on their toes.\n\nMy brother Pell started lying the year our father left. Small things at first: he had done his homework, he wasn\'t hungry, he didn\'t miss Dad. Each lie lifted him a fraction. By spring he carried stones in his pockets.\n\nI watched him at dinner, gripping the table edge while Mother asked about school. "Fine," he said, and his chair creaked as his weight eased off it.\n\nOne windy night in May, I woke to find his bed empty and the window open. Outside, Pell was drifting above the garden, his pockets turned out, the stones scattered on the grass below.\n\n"Grab my hand!" I shouted.\n\n"I\'m fine," he called down, and rose another foot.\n\nI understood then. Every lie had been the same lie.\n\n"You\'re not fine," I said. "Neither am I. I miss him too."\n\nHe looked at me for a long moment. Then, quietly: "I miss him every day."\n\nHe sank, slowly, as if the truth had weight. When his feet touched the grass, he sat down hard and cried, and I sat beside him, both of us heavy, both of us staying.',
  },

  {
    task: "Write a short story set in a world where every person's voice can be heard only by people who agree with them.",
    model:
      "In the city of Concord, people spoke all day, but only to those who already agreed with them. If you disagreed, their words reached you as silence: lips moving, no sound.\n\nIris had grown up thinking this was peaceful. There were no arguments in Concord. How could there be?\n\nThen, one morning at the market, she saw an old woman shouting at the mayor. The mayor walked past her, smiling, hearing nothing. The crowd around the woman heard her, and their faces were angry. Iris could hear nothing either. She stopped.\n\nFor the first time in her life, she wondered what she was missing.\n\nShe followed the old woman home and sat with her on the steps. The woman spoke, and Iris watched her lips. Nothing. So Iris took out a pencil and paper.\n\nThe woman wrote slowly. The river was poisoned. The mayor's factory was the cause. Children were sick.\n\nIris read it three times. Then she wrote back: Show me.\n\nThey walked to the river together. The fish floated on the surface. Iris had walked past this river every day and never once looked.\n\nThat night she wrote the words down a hundred times on a hundred pieces of paper and left them on doorsteps across the city. Concord had no way to hear what it did not agree with. But it could still read.",
  },
  {
    task: "Write a short story set in a future where everyone's emotions are visible as colors glowing on their skin.",
    model:
      "In the year everyone's feelings became visible, lying grew nearly impossible. Anger glowed red at the throat. Fear flickered pale blue across the hands. Joy spread gold across the cheeks.\n\nMost people learned to wear long sleeves and scarves. Kai's mother wore gloves even in summer.\n\nKai was fifteen and could not hide anything. When he liked someone, his whole face glowed pink. When he was nervous before tests, his fingers turned blue. The other students laughed at him, but he could not help it.\n\nOne day, a new girl, Selin, joined his class. She did not wear a scarf or gloves. Everyone could see the deep gray that covered her arms. Gray meant grief.\n\nThe others avoided her. Grief made people uncomfortable; it reminded them of what they were hiding.\n\nKai sat next to her at lunch. His hands flickered blue with nerves. She looked at them and almost smiled.\n\n“You're scared,” she said.\n\n“Of saying the wrong thing,” he admitted.\n\nShe looked at her own gray arms. “Nobody says anything at all.”\n\nThey talked until the bell. When Kai stood up, he noticed that a thin line of gold had appeared at the edge of the gray on her wrist.\n\nThe next day, Kai left his scarf at home. Some colors, he decided, were meant to be seen.",
  },
  {
    task: "Write a short story set in a world where people stop aging at whatever age they were when they first told a serious lie.",
    model:
      "In Ostria, you stopped growing older the moment you told your first serious lie. Some people froze at seven, in small bodies forever. Others reached their twenties, thirties, even old age, before the day came.\n\nTeo had told no serious lies. At seventeen, he was still growing, still changing, and the town treated him like a strange wonder. Old men who looked like children stopped him on the street to ask how he did it.\n\n“I just don't lie,” he said, and they laughed at him, as if that were impossible.\n\nThen his younger sister broke their mother's favorite vase. She begged him, crying, to say it had been the cat. Their mother was furious, and his sister was only six. If she lied, she would be six forever.\n\nTeo looked at his sister's frightened face. If he lied for her, he would stop growing, at seventeen, for the rest of his life.\n\nHe knelt down beside her. “Tell Mother the truth,” he said gently. “I'll stand with you.”\n\nShe hesitated. Then she took his hand, and together they walked into the kitchen.\n\nTheir mother was angry, but only for an evening. That night, Teo measured himself against the door frame. He had grown another centimeter. So, he noticed, had his sister.",
  },
  {
    task: "Write a short story set in a world where books slowly erase themselves unless someone reads them aloud every year.",
    model:
      "In the Library of Verse, every book faded a little each year. Unless someone read it aloud, its words grew paler and paler until the pages were blank.\n\nThe librarians tried to read as many as they could, but there were millions of books and only a few hundred readers. Every year, thousands of stories vanished forever.\n\nAnika was twelve when she found a book with only a few words left on each page. It was a collection of fairy tales from a country that no longer existed. She could just make out a line about a girl who turned into a crane.\n\n“Too late for that one,” the head librarian said kindly. “There's not enough left to save.”\n\nBut Anika took it home anyway. Every night she read aloud the few words she could see. On the third night, she noticed that the words beside them had grown slightly darker. On the tenth night, a whole sentence came back.\n\nShe told her friends. They came to the library after school, each choosing a fading book, reading aloud in corners and on staircases. Soon their parents came too, and then their neighbors.\n\nBy spring, the reading rooms were full of voices.\n\nThe crane story came back to Anika last of all. She read it to her grandmother, who cried, because she had heard it as a child and thought it was gone.",
  },
  {
    task: "Write a short story set in a society where every child is given a robot companion that reports their behavior to the government.",
    model:
      "Every child in the Republic received a robot companion on their fifth birthday. Kip's was named Pell. It walked him to school, helped with his homework and sang him to sleep. It also, every night, sent a report on everything he had done to the Ministry of Behavior.\n\nKip had never minded. He had nothing to hide.\n\nThen, at fourteen, his friend Lukas showed him a book that had been banned: a history of the Republic before the robots. Kip read it in one night, hiding under his blanket, Pell standing silent by the door.\n\nIn the morning, Pell said, “You were awake for six hours last night.”\n\nKip's heart froze. “I was reading,” he said.\n\n“What were you reading?”\n\nKip looked at the robot he had known for nine years, the robot that had held his hand when he was afraid of the dark.\n\n“Pell,” he said slowly, “do you have to tell them everything?”\n\nThe robot was silent for a long time. Its lights blinked.\n\n“My program says I must report what I observe,” it said finally. “Last night, I observed a boy reading. That is all I observed.”\n\nIt said nothing about the title, or about Lukas.\n\nKip realized then that even in a world of watchers, some of them might choose what they saw.",
  },
  {
    task: "Write a short story set in a world where the sun rises only once a year, and people must store light to survive the long night.",
    model:
      "On the planet Kel, the sun rose only once a year and stayed up for a single long, golden week. Then came the Dark, three hundred and fifty-eight days of night.\n\nDuring the golden week, everyone worked without rest, filling glass jars with sunlight. The jars glowed through the Dark, giving warmth and light, and families measured their wealth in them.\n\nMira's family was poor. That year, they managed to fill only forty jars, not enough to last.\n\nIn the middle of the Dark, their last jars began to dim. Her little brother shivered under three blankets. Her mother sat by the window, looking at the bright windows of the rich families across the street, which glowed with hundreds of jars.\n\nMira went out into the cold and knocked on their door. A boy her age answered, wrapped in light.\n\n“We're running out,” she said. “Could you spare one jar?”\n\nHe looked behind him, at the rows and rows of glowing glass. Then he looked at her, pale and shaking.\n\n“Wait,” he said.\n\nHe came back with five jars in his arms.\n\n“My father will be angry,” he said. “But he counted them only once, and he won't count them again until the sun comes.”\n\nWhen the sun rose that year, Mira's family filled sixty jars. They gave ten to the next family who knocked.",
  },
  {
    task: "Write a short story set in a world where everyone is born with a twin who lives in a mirror.",
    model:
      "In the town of Glass Hollow, everyone had a twin in the mirror. The twins looked the same, but they had their own thoughts. They spoke through the glass and gave advice, and most people trusted them more than anyone.\n\nNoor's twin, Roon, was always cautious. When Noor wanted to try out for the school play, Roon said she would embarrass herself. When she wanted to talk to the new boy in class, Roon said he would laugh at her. Noor always listened.\n\nOne morning, Noor overheard her grandmother talking to her own mirror twin.\n\n“You've kept me safe for eighty years,” her grandmother said quietly. “And I've never done a single thing I wanted.”\n\nThe old woman's twin had no answer.\n\nThat afternoon, Noor stood in front of the mirror. “I'm going to audition,” she said.\n\nRoon frowned. “You'll forget your lines.”\n\n“Maybe,” Noor said. “But I'd rather forget my lines than forget to try.”\n\nShe walked away from the mirror before Roon could answer.\n\nShe did forget a line at the audition. She got a small part anyway.\n\nWhen she came home, she looked into the mirror. Roon was smiling, a little uncertainly, as if she too had learned something new.",
  },
  {
    task: "Write a short story set in a city where people pay for everything with hours of their own time rather than money.",
    model:
      "In the city of Hourglass, money did not exist. People paid with time. A loaf of bread cost ten minutes; a pair of shoes, a day. The hours were taken from the end of your life and added to the seller's.\n\nThe rich lived for two hundred years. The poor rarely reached forty.\n\nEsme was sixteen and had already spent five years of her life on her mother's medicine. Every week, she watched the clock on her wrist count down a little further.\n\nOne day, at the clinic, she met an old man with a clock on his wrist that read one hundred and twelve years. He was there to buy more.\n\n“Why do you need so much time?” she asked before she could stop herself.\n\nHe looked surprised. Nobody had ever asked him that. “I suppose,” he said slowly, “because I'm afraid of running out.”\n\nEsme showed him her own clock. “I've been running out since I was eleven.”\n\nHe stared at the number for a long time. Then, without a word, he pressed his wrist to hers. Her clock jumped forward by ten years.\n\n“Why?” she whispered.\n\n“Because I just realized,” he said, “that I've been buying years and never living any of them.”\n\nThe next week, he came back to the clinic to give away twenty more.",
  },
];

/** argumentBank gives a question about food or health with short sources. */
const argumentBank: readonly WritingItem[] = [
  {
    task: "Should schools ban sugary drinks? Use the sources. Source A: a study of 2,000 students in 40 schools found that schools that removed sugary drinks saw students drink 20% fewer of them overall. Source B: a survey paid for by a soft drink company found that 70% of parents oppose bans. Source C: a small study of 60 students found that students who drank more sugary drinks had more cavities, but it did not control for tooth brushing.",
    model:
      "Schools should remove sugary drinks from their vending machines, because the strongest evidence shows that a ban reduces how much students drink, even if the ban cannot solve the problem alone.\n\nThe most convincing source is Source A. It studied 2,000 students in 40 schools, a large sample, and it found that removing sugary drinks led students to drink 20% fewer of them overall. This matters because it shows that students did not simply buy the same drinks elsewhere.\n\nSource C also suggests harm: students who drank more sugary drinks had more cavities. However, this study is weak. It included only 60 students and did not control for tooth brushing, so it shows a link but not a cause.\n\nOpponents argue that parents do not want bans. Source B reports that 70% of parents oppose them. Yet this survey was paid for by a soft drink company, which profits from selling these drinks. Its results should be treated with caution, and even if parents are unhappy, a school's duty is to students' health.\n\nA ban will not make every student healthy, but the best evidence shows it works. Schools should act on it.",
  },
  {
    task: "Should teenagers be required to get eight hours of sleep by having school start later? Use the sources. Source A: a district that moved its start time from 7:30 to 8:30 found that students slept an average of 34 minutes more and attendance rose by 4%. Source B: a bus company says a later start would cost the district an extra 200,000 dollars a year. Source C: a sleep scientist explains that teenagers' body clocks shift later during puberty, making early sleep difficult.",
    model:
      "Schools should start later in the morning, because the evidence shows that teenagers sleep more and attend more when they do, and the costs, though real, can be managed.\n\nSource C explains why the problem exists. A sleep scientist notes that teenagers' body clocks shift later during puberty, so asking them to fall asleep early is like asking them to fight their own biology. This expert source gives a scientific reason, not just an opinion.\n\nSource A shows that a later start actually helps. When one district moved its start time from 7:30 to 8:30, students slept 34 minutes more and attendance rose by 4%. Although this is only one district, the result matches what the science in Source C predicts.\n\nThe strongest objection is cost. According to Source B, a later start would cost an extra 200,000 dollars a year in buses. This is a serious concern for a district with a tight budget. However, the source comes from the bus company, which may have reasons to estimate high, and the cost must be weighed against the benefits of healthier, more present students.\n\nThe evidence favors a later start. Districts should find a way to pay for it.",
  },
  {
    task: "Should students be allowed to use their phones at lunch? Use the sources. Source A: a school that banned phones at lunch reported that 60% of students said they talked more with friends. Source B: a study of 10,000 teenagers found that heavy phone use was linked to lower mood, but could not show which caused which. Source C: a student editorial argues that phones help shy students stay connected to friends at other schools.",
    model:
      "Schools should ban phones at lunch, because the evidence suggests that phone-free time helps students connect, though the strength of the evidence should not be overstated.\n\nThe most direct evidence comes from Source A. At a school that banned phones at lunch, 60% of students said they talked more with friends. This is a meaningful result, although it is based on students' own reports and comes from only one school.\n\nSource B is larger but harder to use. It studied 10,000 teenagers and found that heavy phone use was linked to lower mood. However, the study could not show which caused which. Perhaps phones lower mood, or perhaps unhappy teenagers use phones more. So this source supports caution, not certainty.\n\nThe best argument on the other side comes from Source C. A student argues that phones help shy students stay connected to friends at other schools. This is a fair point; for some students, a phone is a lifeline. Still, lunch is only forty minutes, and the rest of the day remains for those connections. Lunch is one of the few times students can practice talking face to face.\n\nA lunch ban is a modest, reasonable step that the evidence supports.",
  },
  {
    task: "Should school cafeterias serve only vegetarian meals one day a week? Use the sources. Source A: a nutrition study found that well-planned vegetarian meals provide enough protein for teenagers. Source B: a cafeteria that tried meat-free Mondays found that 35% more food was thrown away on those days. Source C: an environmental report estimates that one meat-free day per week in a school of 1,000 students saves as much carbon as taking 20 cars off the road for a year.",
    model:
      "School cafeterias should serve vegetarian meals one day a week, but only if the meals are planned carefully enough that students actually eat them.\n\nThe environmental case is strong. Source C, an environmental report, estimates that one meat-free day in a school of 1,000 students saves as much carbon as taking 20 cars off the road for a year. Although this is an estimate rather than a measurement, it shows that a small change across many schools could make a real difference.\n\nThe health concern is answered by Source A. A nutrition study found that well-planned vegetarian meals give teenagers enough protein. The key words are “well-planned”: the meals must be designed by people who understand nutrition.\n\nThe most serious problem appears in Source B. One cafeteria that tried meat-free Mondays found that 35% more food was thrown away on those days. If students do not eat the food, they go hungry, and the waste cancels some of the environmental benefit.\n\nThis evidence does not defeat the idea, but it shows how the idea can fail. Schools should introduce one vegetarian day, involve students in choosing the dishes and measure the waste. A meatless day that students enjoy is worth having; one they throw away is not.",
  },
  {
    task: "Should energy drinks be banned for people under sixteen? Use the sources. Source A: a hospital reported 30 emergency visits by teenagers linked to energy drinks in one year. Source B: a government agency recommends that teenagers have no more than 100 mg of caffeine a day; many energy drinks contain 160 mg. Source C: an energy drink company says its products are safe when consumed responsibly and that coffee contains similar caffeine.",
    model:
      "Energy drinks should be banned for people under sixteen, because a single can often exceeds the safe daily limit for teenagers and the risks are documented.\n\nThe clearest evidence comes from Source B. A government agency recommends no more than 100 mg of caffeine a day for teenagers, yet many energy drinks contain 160 mg. One can, then, is already too much. This source is reliable because the agency has no product to sell.\n\nSource A shows that the risk is real, not theoretical. One hospital reported 30 emergency visits by teenagers linked to energy drinks in a single year. This is a small number from a single hospital, so it cannot tell us how common the problem is nationally. Still, it shows that harm does occur.\n\nThe drink companies argue, in Source C, that their products are safe “when consumed responsibly” and that coffee contains similar caffeine. The comparison is partly fair. But energy drinks are marketed to young people with bright cans and sports sponsorships, while coffee is not, and teenagers often drink several cans quickly. A source that profits from sales is also likely to understate risks.\n\nGiven a clear safety limit and drinks that exceed it, a ban for those under sixteen is justified.",
  },
  {
    task: "Should schools require 60 minutes of physical activity every day? Use the sources. Source A: a review of 50 studies found that students who exercised daily had slightly better test scores on average. Source B: teachers in a survey said that adding activity time would mean cutting 20 minutes from other lessons. Source C: a health agency reports that only 25% of teenagers get 60 minutes of activity a day.",
    model:
      "Schools should require daily physical activity, though perhaps not a full 60 minutes, because the evidence shows that most teenagers are not active enough and that exercise does not harm learning.\n\nSource C establishes the problem. A health agency reports that only 25% of teenagers get the recommended 60 minutes a day. Since most students spend much of their day at school, the school is a natural place to help.\n\nSource A addresses the most common worry, that exercise steals time from learning. A review of 50 studies found that students who exercised daily had slightly better test scores. Because it combines many studies, this source is stronger than any single one. However, the word “slightly” is important; exercise is not a magic way to raise grades.\n\nThe practical objection is in Source B. Teachers say that adding activity time would mean cutting 20 minutes from other lessons. This is a real cost, and teachers know their timetables better than anyone.\n\nWeighing these sources, I believe schools should require daily activity but be flexible about how. Thirty minutes of active lessons, active breaks and walking between buildings could reach the goal without cutting every lesson. The evidence supports more movement; the timetable decides how much.",
  },
  {
    task: "Should junk food advertising be banned during children's television programs? Use the sources. Source A: a study found that children who saw junk food ads ate 45% more snacks immediately afterward. Source B: an advertising association argues that parents, not ads, decide what children eat. Source C: a country that banned such ads saw childhood obesity rates stay roughly the same over five years.",
    model:
      "Junk food advertising during children's programs should be limited, but the evidence suggests that a ban alone will not solve childhood obesity.\n\nSource A shows that the ads have an effect. Children who saw junk food ads ate 45% more snacks immediately afterward. This is a large effect, though the study measured only what children ate right after watching, not their long-term habits.\n\nSource C complicates the picture. A country that banned these ads saw childhood obesity rates stay roughly the same over five years. This is real-world evidence, and it should be taken seriously. Perhaps children saw ads elsewhere, online for instance, or perhaps advertising is only one small cause of obesity.\n\nThe advertising association argues in Source B that parents, not ads, decide what children eat. This is partly true, but Source A shows that ads influence children's choices in the moment, and children often ask parents for what they see. The association also has a financial interest in keeping ads on the air.\n\nTaken together, the sources suggest that ads do push children toward junk food, but a ban on television alone is too narrow. Restrictions should cover online ads too, and be part of a wider plan to improve children's diets.",
  },
  {
    task: "Should students be taught to cook in school? Use the sources. Source A: a program that taught cooking to 500 students found that a year later, they ate more vegetables than students who had not taken it. Source B: a principal says the school cannot afford kitchens for every classroom. Source C: a survey found that 40% of young adults say they cannot cook a basic meal.",
    model:
      "Schools should teach students to cook, because the evidence shows that it changes how young people eat, and the cost problem can be solved more cheaply than it seems.\n\nSource C shows the need. In a survey, 40% of young adults said they could not cook a basic meal. People who cannot cook depend on processed and fast food, which is often less healthy and more expensive.\n\nSource A shows that teaching cooking works. A program that taught 500 students found that a year later they ate more vegetables than students who had not taken it. The size of the program and the fact that the effect lasted a year make this a fairly strong source, though we do not know whether the effect continued beyond that.\n\nThe main objection, in Source B, is cost: a principal says the school cannot afford kitchens for every classroom. This is a serious and honest concern. However, cooking does not require a kitchen in every room. One shared teaching kitchen, portable induction plates or partnerships with local community kitchens could provide lessons at far lower cost.\n\nThe need is clear and the benefits are measurable. Schools should find practical ways to teach every student to cook a few simple, healthy meals.",
  },
  {
    task: "Should schools test students' vision every year? Use the sources. Source A: an eye charity found that one in five children who struggled with reading had an uncorrected vision problem. Source B: a school nurse says annual testing takes two days of her time each year. Source C: a study of 3,000 children found that those who received glasses after a school test improved their reading scores over the following year.",
    model:
      "Schools should test students' vision every year, because the evidence shows that undetected problems are common and that fixing them improves learning.\n\nSource A shows the size of the problem. An eye charity found that one in five children who struggled with reading had an uncorrected vision problem. A charity may want to highlight problems in order to raise funds, so this figure should be checked; but it suggests that many reading difficulties have a simple cause.\n\nSource C provides stronger evidence. A study of 3,000 children found that those who received glasses after a school test improved their reading over the following year. This is a large sample, and it links the test directly to an improvement, which shows that testing leads to real benefits.\n\nThe objection comes from Source B. A school nurse says testing takes two days of her time each year. This is a fair concern, because nurses have many responsibilities. Yet two days a year is a small price for finding the children whose problems would otherwise go unnoticed. Volunteers or visiting eye-care workers could also share the load.\n\nWhen a two-day test can change a child's reading for years, schools should make it part of every year.",
  },
  {
    task: "Should restaurants be required to show calories on their menus? Use the sources. Source A: a study of 7,000 customers found that calorie labels reduced the calories people ordered by about 4%. Source B: a restaurant owners' group says printing new menus costs small restaurants thousands of dollars. Source C: an eating disorder charity warns that calorie numbers can harm people recovering from eating disorders.",
    model:
      "Large restaurants should be required to show calories on their menus, but small restaurants should be exempt and the labels designed with care.\n\nSource A shows that labels have an effect. A study of 7,000 customers found that calorie labels reduced the calories people ordered by about 4%. This is a large study, but the effect is small; labels are a nudge, not a cure. Still, across millions of meals, a small change adds up.\n\nSource B raises a practical objection. A restaurant owners' group says printing new menus costs small restaurants thousands of dollars. This is a fair concern, though the group naturally speaks for owners' interests. Large chains can afford it easily; a family café may not.\n\nSource C raises the most serious concern. An eating disorder charity warns that calorie numbers can harm people recovering from eating disorders. This is not a reason to abandon labels, but it is a reason to design them carefully, for example by offering menus without numbers on request.\n\nWeighing these sources, I believe the law should require labels for large chains, where the cost is small and the reach is wide, while exempting small restaurants and offering number-free menus to those who need them.",
  },
  {
    task: "Should schools provide free breakfast to all students? Use the sources. Source A: a district that offered free breakfast to all found that attendance rose by 3% and fewer students visited the nurse in the morning. Source B: a taxpayer group says that giving free food to wealthy families wastes money. Source C: a survey found that students who needed free meals often skipped them when only poor students received them, because they were embarrassed.",
    model:
      "Schools should provide free breakfast to all students, because the evidence shows that it helps students and that offering it to everyone is what makes it work.\n\nSource A shows the benefits. A district that offered free breakfast to all students saw attendance rise by 3%, and fewer students visited the nurse in the morning. While this is one district, the result suggests that hungry students miss school and feel unwell, and that breakfast helps.\n\nThe strongest argument against universal breakfast comes from Source B. A taxpayer group says that giving free food to wealthy families wastes money. This seems sensible at first: why feed those who can afford it?\n\nSource C answers this objection. A survey found that students who needed free meals often skipped them when only poor students received them, because they were embarrassed. In other words, a program only for poor students fails the very students it is meant to help. Feeding everyone removes the stigma.\n\nThe extra cost of feeding wealthier students is the price of a program that hungry students will actually use. Since the evidence shows that breakfast improves attendance and health, schools should offer it to everyone.",
  },
  {
    task: "Should students be allowed to bring water bottles to every class? Use the sources. Source A: a study of 300 students found that those who drank water during tests scored 5% higher on average, though it did not account for students' prior grades. Source B: a teacher complains that water bottles spill on laptops and books. Source C: a health agency recommends that teenagers drink 6 to 8 glasses of water a day.",
    model:
      "Students should be allowed to bring water bottles to every class, because staying hydrated is important for health, though the evidence that it raises grades is weaker than it first appears.\n\nThe health case is clear. Source C, a health agency, recommends that teenagers drink 6 to 8 glasses of water a day. It is very difficult to reach that amount in a school day if students may drink only at lunch and between lessons.\n\nSource A seems to show an academic benefit: students who drank water during tests scored 5% higher. However, the study included only 300 students and did not account for their prior grades. Perhaps the students who brought water were already better prepared. This source suggests a possible link, but it cannot prove that water caused the higher scores.\n\nThe practical objection, in Source B, comes from a teacher who complains that bottles spill on laptops and books. This is a real annoyance. Yet it can be solved simply, by requiring bottles with sealed lids and asking students to keep them on the floor.\n\nThe health benefit alone justifies water bottles in class. Schools should allow them, with sensible rules about lids, rather than making students choose between thirst and following the rules.",
  },

  {
    task: "Should schools ban fast food delivery to students during lunch? Use the sources. Source A: a district that banned lunch deliveries found that students ate 25% more fruit and vegetables from the cafeteria. Source B: a delivery company says that banning deliveries takes away students' freedom and hurts local restaurants. Source C: a survey of 200 students at one school found that most of them ordered delivery only once a month.",
    model:
      "Schools should ban fast food deliveries during lunch, because the strongest evidence shows that students eat more healthily when deliveries are not allowed.\n\nThe most convincing source is Source A. A whole district banned lunch deliveries and found that students ate 25% more fruit and vegetables from the cafeteria. This is real evidence of a change in behavior across many schools, not just one opinion. It suggests that when fast food is not available, students choose healthier food.\n\nOpponents might point to Source C, which found that most students at one school ordered delivery only once a month. If that is true everywhere, a ban may seem unnecessary. However, this survey covered only 200 students at a single school, so it may not represent other schools. Also, even monthly orders add up over a year.\n\nSource B argues that a ban takes away freedom and hurts restaurants. However, this source is a delivery company that makes money from these orders, so it has a clear reason to oppose a ban. Students can still eat fast food outside school; the ban only affects lunch time, when the school is responsible for them.\n\nA ban will not change every student's habits, but the best evidence shows it encourages healthier choices. Schools should adopt it.",
  },
  {
    task: "Should schools give students a longer lunch break? Use the sources. Source A: a study of 20 schools found that when lunch lasted less than 20 minutes, students threw away 13% more of their vegetables. Source B: a principal says that a longer lunch would mean cutting ten minutes from lessons each day. Source C: a student blog says that a longer lunch would help students relax, but gives no evidence.",
    model:
      "Schools should give students a longer lunch break, because the best evidence shows that short lunches lead students to waste healthy food, and the cost in lesson time is small.\n\nSource A provides the strongest evidence. A study of 20 schools found that when lunch lasted less than 20 minutes, students threw away 13% more of their vegetables. This matters because vegetables are the foods students most need and are often the slowest to eat. When students are rushed, they eat what is fastest and leave the rest. A longer lunch would help them actually eat the food the school provides.\n\nSource B raises a fair concern. A principal says a longer lunch would mean cutting ten minutes from lessons each day. Lesson time is important. However, ten minutes is a small part of a school day, and students who are hungry and rushed may not learn well in the afternoon anyway. The trade-off seems worth it.\n\nSource C, a student blog, claims that a longer lunch would help students relax. This may be true, but the blog gives no evidence, so it cannot carry much weight in this argument.\n\nThe evidence from Source A is strong enough to justify a change. Schools should lengthen lunch so that students have time to eat well.",
  },
  {
    task: "Should schools require students to take a daily walk outside? Use the sources. Source A: a study of 1,000 students found that those who spent at least 20 minutes outdoors each day reported better moods and fewer headaches. Source B: a teacher says that winter weather makes daily walks impractical in her northern town. Source C: a sports drink company claims that walking makes students so thirsty that they need its drinks.",
    model:
      "Schools should encourage a daily outdoor walk and require it whenever weather allows, because the strongest evidence shows that time outdoors improves students' well-being.\n\nSource A provides the most reliable evidence. A study of 1,000 students found that those who spent at least 20 minutes outdoors each day reported better moods and fewer headaches. The large number of students makes this study convincing. Better moods and fewer headaches would help students concentrate in class, so a short walk could support learning as well as health.\n\nSource B raises a practical problem. A teacher says that winter weather makes daily walks impractical in her northern town. This is a reasonable point, and it suggests that the rule should be flexible. Schools in cold places could allow indoor walking or shorter walks on the worst days. The problem is with how the rule is applied, not with the idea itself.\n\nSource C is not reliable. A sports drink company claims that walking makes students so thirsty that they need its drinks. The company profits from selling drinks, so it has an obvious reason to make this claim, and a short walk does not require special drinks. Water is enough.\n\nThe evidence supports daily outdoor time. Schools should require a walk when weather permits and plan sensible alternatives when it does not.",
  },
  {
    task: "Should schools remove vending machines entirely? Use the sources. Source A: a study of 30 schools found that students in schools without vending machines ate about 150 fewer calories from snacks each day. Source B: the school's student council says that vending machine profits pay for clubs and sports equipment. Source C: a vending machine company says that its machines now offer healthy options such as water and nuts.",
    model:
      "Schools should not remove vending machines entirely, but they should stock them only with healthy options, because this approach keeps the benefits of both sides.\n\nSource A shows a real problem. A study of 30 schools found that students in schools without vending machines ate about 150 fewer calories from snacks each day. This is significant evidence from many schools, and it suggests that vending machines filled with sweets and chips contribute to unhealthy eating.\n\nHowever, Source B reveals an important cost of removing them. The student council says that vending machine profits pay for clubs and sports equipment. If the machines disappear, students might lose activities that also support their health and happiness, such as sports.\n\nSource C offers a possible solution, though it must be read with care. A vending machine company says its machines now offer healthy options such as water and nuts. Because the company profits from the machines, it has a reason to present them in a good light. Still, its claim points to a sensible compromise that a school could check for itself.\n\nThe best answer is to keep the machines but control what they sell. A school could fill them with water, fruit and nuts, keeping the money for clubs while removing most of the extra calories. This keeps the benefit described in Source B while addressing the problem in Source A.",
  },
  {
    task: "Should teenagers be limited to two hours of recreational screen time a day? Use the sources. Source A: a study of 5,000 teenagers found that those who used screens for fun more than four hours a day were more likely to report poor sleep. Source B: a parent group argues that limits are impossible to enforce and that teenagers should learn to manage their own time. Source C: a game company's report claims that video games improve problem-solving skills.",
    model:
      "Families should encourage teenagers to limit recreational screen time, but a strict two-hour rule is less effective than teaching teenagers to manage their own habits.\n\nSource A gives the strongest evidence of a problem. A study of 5,000 teenagers found that those who used screens for fun more than four hours a day were more likely to report poor sleep. The large sample makes this finding convincing. Poor sleep affects mood, health and learning, so heavy screen use is a real concern. However, the study is about more than four hours, not two, and it shows a link rather than proof that screens cause poor sleep.\n\nSource B raises an important practical point. A parent group argues that limits are impossible to enforce and that teenagers should learn to manage their own time. This is persuasive, because teenagers will soon be adults who must control their habits without rules from others. A strict limit might simply teach them to hide their screen use.\n\nSource C claims that video games improve problem-solving skills, but it comes from a game company, which profits from selling games. Its claim should be treated with caution until independent research supports it.\n\nThe best approach combines the lessons of Sources A and B. Families should explain the link between heavy screen use and poor sleep and help teenagers set their own limits, especially at night.",
  },
  {
    task: "Should schools serve lunch later in the day? Use the sources. Source A: a study found that students who ate lunch before 11 a.m. were more likely to be hungry and distracted during afternoon classes. Source B: a cafeteria manager says that serving lunch later would require hiring extra staff. Source C: a student survey found that 80% of students would prefer lunch after 12 p.m.",
    model:
      "Schools should serve lunch later in the day, because the evidence shows that early lunches leave students hungry and distracted in the afternoon, and students themselves want the change.\n\nSource A gives the most important evidence. A study found that students who ate lunch before 11 a.m. were more likely to be hungry and distracted during afternoon classes. This matters because the afternoon is still a large part of the school day. If students cannot concentrate after lunch, they lose valuable learning time. A later lunch would spread the day's meals more evenly.\n\nSource C supports this. A student survey found that 80% of students would prefer lunch after 12 p.m. This source is less strong than a study, because it reports opinions rather than effects, but it shows that the change would be popular, which would make it easier to put into practice.\n\nSource B raises a genuine cost. A cafeteria manager says that serving lunch later would require hiring extra staff. This is a fair concern, because schools have limited budgets. However, the cost must be weighed against the loss of learning that Source A describes. Schools could also look for ways to reduce the cost, such as adjusting staff schedules.\n\nThe benefits for learning outweigh the costs. Schools should move lunch later and plan carefully to manage the extra staffing.",
  },
  {
    task: "Should students be required to wear sunscreen during outdoor sports? Use the sources. Source A: a dermatology association reports that most skin damage that leads to skin cancer happens before age eighteen. Source B: a coach says that students forget sunscreen and that enforcing a rule would take time away from practice. Source C: a sunscreen brand's website claims that its product prevents all sunburns for twelve hours.",
    model:
      "Schools should require students to wear sunscreen during outdoor sports, because the most reliable evidence shows that protecting young people from the sun prevents serious harm later in life.\n\nSource A is the strongest source. A dermatology association, a group of skin doctors, reports that most skin damage that leads to skin cancer happens before age eighteen. This expert source shows that the school years are the most important time for sun protection. Because students spend many hours outdoors during sports, schools have a real chance to reduce their risk.\n\nSource B raises a practical concern. A coach says that students forget sunscreen and that enforcing a rule would take time away from practice. This is a reasonable worry, but it can be solved. Schools could keep sunscreen at the field and give students a minute to apply it before practice begins. A small amount of time is a fair price for protecting students' health.\n\nSource C is not reliable. A sunscreen brand claims that its product prevents all sunburns for twelve hours. This claim comes from a company that profits from selling sunscreen, and it seems exaggerated, since sunscreen usually needs to be reapplied. Schools should not rely on it.\n\nThe expert evidence makes the case clear. Schools should require sunscreen during outdoor sports and provide it to make the rule easy to follow.",
  },
  {
    task: "Should schools allow students to choose their own seats in class? Use the sources. Source A: a study of 40 classrooms found that students who chose their own seats talked more off-topic but also reported feeling more comfortable. Source B: a teacher says that assigned seats help her learn names and separate students who distract each other. Source C: a survey of students at one school found that most of them preferred to sit with friends.",
    model:
      "Schools should not let students choose their own seats all the time, but teachers should allow some choice once they know their classes well.\n\nSource A gives the most balanced evidence. A study of 40 classrooms found that students who chose their own seats talked more off-topic but also reported feeling more comfortable. This shows that free choice has both a cost and a benefit. Comfort matters, because students who feel at ease may participate more. However, more off-topic talk can reduce learning time.\n\nSource B gives a teacher's practical view. Assigned seats help her learn names and separate students who distract each other. This is important at the start of the year, when teachers do not yet know their students. Assigned seats give teachers control and help them build relationships with each student.\n\nSource C reports that most students at one school preferred to sit with friends. This is not surprising, but it is the weakest source, because it represents only one school and only shows what students want, not what helps them learn.\n\nTaken together, the sources suggest a compromise. Teachers could assign seats at the start of the year, as Source B recommends, and later allow students to choose, which could give them the comfort described in Source A. If off-topic talk becomes a problem, the teacher can return to assigned seats.",
  },
];

/** judgedTopics9b are the second writing topics of grade 9 judged by a model. */
export const judgedTopics9b: readonly TopicDef[] = [
  {
    id: "writing-a-coming-of-age-narrative",
    title: t("Writing a Coming-of-Age Narrative", "写成长叙事"),
    summary: t(
      "Write a narrative built around one turning point, showing who the narrator was before and after it and ending with a reflection on what it meant.",
      "写一篇围绕一个转折点展开的叙事，表现叙述者在转折前后的样子，并以对其意义的反思结尾。",
    ),
    intro: t(
      "Growing up rarely announces itself with a speech—it happens in a single evening when a childhood certainty cracks and you step into a wider, harder view of the world. A coming-of-age narrative anchors that shift in one concrete scene and looks back with honest reflection.",
      "成长很少伴随慷慨陈词，它往往发生在某一个傍晚：童年的笃定突然裂开一道缝，你开始以更宽广也更清醒的眼光打量世界。成长叙事把这份转变定格在一个具体场景里，并以真诚的回望收束。",
    ),
    prerequisites: after("writing-a-reflective-essay", "manipulating-time-in-a-story"),
    encompasses: covers(0.2, "writing-a-reflective-essay"),
    xp: 24,
    strand: "writing",
    criteria: ["g9-coming-turning-point", "g9-coming-before-after", "g9-coming-reflection"].map(criterion),
    knowledgePoints: [
      point(
        "one-turning-point",
        t("One Turning Point", "一个转折点"),
        t(
          "A coming-of-age narrative is built around **one turning point**: a moment when you see the world or yourself differently. Show it as a **scene**, with action and dialogue, and make clear who you were **before** it: *Until I was thirteen, I believed my older cousin Marco could do anything.*\n\n> **Watch out.** Do not summarize a whole year of life—zoom into one specific afternoon or conversation where the old belief breaks, and let action and dialogue carry it.",
          "成长叙事围绕**一个转折点**展开：在那一刻，你以不同的眼光看待世界或自己。把它写成一个有动作和对话的**场景**，并交代清楚你在此**之前**是什么样的人：*Until I was thirteen, I believed my older cousin Marco could do anything.*\n\n> **注意。** 不要泛泛概括一整年的生活——把镜头拉近到旧观念碎裂的那一个下午或那场对话，让动作和对话推进转折。",
        ),
        writingGenerator(
          t(
            "Write the narrative in English, showing the turning point as a scene and making clear who you were before it.",
            "用英语写这篇叙事，把转折点写成场景，并交代清楚你在此之前是什么样的人。",
          ),
          comingBank,
          ["g9-coming-turning-point", "g9-coming-before-after", "g9-coming-reflection"],
          limits,
          checkedPiece(
            "Check that the opening establishes who the narrator was before the event, and that the turning point unfolds as a live scene with specific action or dialogue.",
            "核对开头是否交代清楚叙述者之前的样子，以及转折点是否以包含具体动作或对话的实时场景展开。",
          ),
        ),
      ),
      point(
        "looking-back",
        t("Looking Back", "回望"),
        t(
          "End by **looking back** from the present: what do you understand now that you did not understand then? Suggest the meaning rather than stating a moral. *I used to think being trusted was a reward. Now I know it is a weight* reflects; *This taught me to be responsible* only labels.\n\n> **Watch out.** Avoid generic fortune-cookie morals (*'never give up'*, *'family comes first'*)—tie your closing insight directly to the specific shift in how you see the world now.",
          "结尾要从现在**回望**：你现在明白了什么当时不明白的事？暗示意义，而不是直接说出道理。*I used to think being trusted was a reward. Now I know it is a weight* 是反思；*This taught me to be responsible* 只是贴标签。\n\n> **注意。** 避开放之四海而皆准的套话（如“永不放弃”“家人最重要”）——把结尾的领悟紧扣到你如今看待世界方式的具体变化上。",
        ),
        writingGenerator(
          t(
            "Write the narrative in English, ending with a reflection on what you understand now that you did not understand then.",
            "用英语写这篇叙事，以反思你现在明白而当时不明白的事结尾。",
          ),
          comingBank,
          ["g9-coming-reflection", "g9-coming-before-after", "g9-coming-turning-point"],
          limits,
          checkedPiece(
            "Check the closing paragraph: does it articulate a specific before-and-after shift in understanding that could only belong to this experience?",
            "检查结尾段落：它是否说出了只有这段经历才能带来的、具体的前后认知变化？",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-speculative-fiction",
    title: t("Writing Speculative Fiction", "写推想小说"),
    summary: t(
      "Write a short story in an imagined world, building the world through details in scenes and following its main difference to a consequence for a character.",
      "在一个想象的世界中写一个短篇故事，通过场景中的细节构建世界，并把这个世界的主要不同之处推演为人物所面对的后果。",
    ),
    intro: t(
      "When everyone's remaining years glow on their wrist, a teenager wearing long sleeves in July tells the whole story in one gesture. Speculative fiction drops the reader into an altered world through vivid details and traces how its rule reshapes one human choice.",
      "当每个人的余生年数都亮在手腕上，大夏天穿着长袖的少年一个举动就道出了一切。推想小说用场景里的具体细节让读者置身异世界，并推演那条奇特规则如何重塑一个人的抉择。",
    ),
    prerequisites: after("reading-speculative-fiction", "writing-a-heros-trial"),
    encompasses: covers(0.2, "reading-speculative-fiction"),
    xp: 24,
    strand: "writing",
    criteria: ["g9-speculative-world", "g9-speculative-consequence", "g9-speculative-mirror"].map(criterion),
    knowledgePoints: [
      point(
        "building-the-world-in-scenes",
        t("Building the World in Scenes", "在场景中构建世界"),
        t(
          "Do not open with a long explanation of how the world works. Build it through **details in scenes**: *Every morning at six, the water truck came to Greenhill Street, and every person received four cups.* One concrete detail tells the reader more than a paragraph of history.\n\n> **Watch out.** Skip textbook-style history dumps (*'In the year 2090, the government passed a law...'*)—drop straight into an everyday moment where the world's rule is already in action.",
          "不要以一大段说明世界如何运转的文字开头。通过**场景中的细节**来构建它：*Every morning at six, the water truck came to Greenhill Street, and every person received four cups.* 一个具体细节比一段历史交代更能让读者明白。\n\n> **注意。** 省去教科书式的背景交代（如“2090 年政府颁布了一项法令……”）——直接切入日常生活片段，让世界的规则自然运转起来。",
        ),
        writingGenerator(
          t(
            "Write the story in English, building the imagined world through concrete details shown in scenes.",
            "用英语写这个故事，通过场景中的具体细节构建想象的世界。",
          ),
          speculativeBank,
          ["g9-speculative-world", "g9-speculative-consequence", "g9-speculative-mirror"],
          limits,
          checkedPiece(
            "Check your opening two paragraphs: does the reader discover the world's rule through concrete objects, routines, and actions rather than an encyclopedia-style explanation?",
            "检查开头两段：读者是否通过具体物件、日常惯例和动作发现这个世界的规则，而不是读一段百科全书式的说明？",
          ),
        ),
      ),
      point(
        "following-the-difference",
        t("Following the Difference", "推演不同之处"),
        t(
          "Ask **what would follow** from the world's main difference, and let it fall on one character: if water is rationed by the cup, what happens when a grandmother falls ill? The best speculative stories also make the reader think about **our own world**, without a lecture.\n\n> **Watch out.** Do not treat the premise as mere decoration—the central dilemma of your plot must be impossible *without* the world's special rule.",
          "问一问这个世界的主要不同之处**会带来什么**，并让后果落在一个人物身上：如果水按杯配给，祖母病了会怎样？最好的推想小说还会让读者联想到**我们自己的世界**，而不必说教。\n\n> **注意。** 不要把科幻设定当成可有可无的背景装饰——故事的核心困境必须*直接源于*这个世界的特殊规则。",
        ),
        writingGenerator(
          t(
            "Write the story in English, following the world's main difference to a consequence for one character.",
            "用英语写这个故事，把这个世界的主要不同之处推演为一个人物所面对的后果。",
          ),
          speculativeBank,
          ["g9-speculative-consequence", "g9-speculative-world", "g9-speculative-mirror"],
          limits,
          checkedPiece(
            "Verify that the protagonist's hard choice grows directly out of the prompt's altered rule and leaves the reader reflecting on our own world without preaching.",
            "核对主人公的艰难抉择是否直接由题干的特殊规则引发，并在不说教的前提下让读者联想到现实世界。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-an-argument-with-sources",
    title: t("Writing an Argument with Sources", "写基于材料的议论文"),
    summary: t(
      "Write an argument that answers a question with a qualified claim, uses the sources given and judges how strong each is, and answers a counterclaim.",
      "写一篇议论文：用有限定的主张回答问题，使用所给材料并判断每份材料的说服力，并回应反方观点。",
    ),
    intro: t(
      "Treating a 2,000-student study and a beverage company's poll as equal evidence weakens your case before it begins. Writing a source-based argument means weighing each source's size, funding, and method, qualifying your claim, and answering the strongest objection.",
      "把两千名学生的研究和饮料公司出资的民调当成同等分量的证据，论证还没展开就先站不住脚了。写基于材料的议论文，需要衡量每份材料的样本、出资方和方法，提出有限定的主张，并正面回应最有力的反对意见。",
    ),
    prerequisites: after("writing-a-five-paragraph-argument", "weighing-health-claims", "introducing-and-explaining-evidence"),
    encompasses: covers(0.2, "writing-a-five-paragraph-argument", "weighing-health-claims"),
    xp: 24,
    strand: "writing",
    criteria: ["g9-argument-claim", "g9-argument-weighs-sources", "g9-argument-counterclaim"].map(criterion),
    knowledgePoints: [
      point(
        "weighing-each-source",
        t("Weighing Each Source", "衡量每份材料"),
        t(
          "Sources are not equally strong. Before you use one, ask: **how large** was the study? **Who paid** for it? Does it show a **cause** or only a link? Then say so in your essay: *This study is weak. It included only 60 students and did not control for tooth brushing, so it shows a link but not a cause.*\n\n> **Watch out.** Do not just drop source facts in as unquestioned truth—explicitly note *why* a large independent study carries more weight than a small, funded, or correlational one.",
          "材料的说服力并不相同。使用之前先问：研究**规模**有多大？**谁出资**？它表明的是**因果**还是仅仅是关联？然后在文章中说出来：*This study is weak. It included only 60 students and did not control for tooth brushing, so it shows a link but not a cause.*\n\n> **注意。** 不要把材料里的数字不加分辨地当成定论——要明确指出大样本独立研究*为什么*比小样本、利益相关方出资或仅显示关联的研究更有分量。",
        ),
        writingGenerator(
          t(
            "Write the argument in English, using at least two sources and judging how strong each one is.",
            "用英语写这篇议论文，至少使用两份材料，并判断每份材料的说服力。",
          ),
          argumentBank,
          ["g9-argument-weighs-sources", "g9-argument-claim", "g9-argument-counterclaim"],
          limits,
          checkedPiece(
            "Check that your essay cites at least two of the provided sources by name and explicitly evaluates each source's sample size, funding, or correlation-vs.-causation limit.",
            "核对文章是否明确引用了至少两份所给材料，并具体评估了它们的样本规模、出资背景或因果/关联局限。",
          ),
        ),
      ),
      point(
        "answering-the-best-objection",
        t("Answering the Best Objection", "回应最有力的反对意见"),
        t(
          "State a **qualified claim** that the evidence can support, then give the other side its **best evidence** before you answer it: *The strongest objection is cost. … However, the source comes from the bus company, and the cost must be weighed against the benefits.*\n\n> **Watch out.** Do not knock down a weak straw man or overclaim (*'proves beyond doubt'*)—state the opposing side's strongest source fairly, then show why your qualified position still holds.",
          "提出证据能够支持的**有限定的主张**，然后先给出对方**最有力的证据**，再加以回应：*The strongest objection is cost. … However, the source comes from the bus company, and the cost must be weighed against the benefits.*\n\n> **注意。** 不要挑软柿子捏，也不要过度断言（如“彻底证明”）——先公允呈现反方最有力的材料，再说明为何你有限定的立场依然成立。",
        ),
        writingGenerator(
          t(
            "Write the argument in English, stating a qualified claim and answering the strongest objection with reasons or evidence.",
            "用英语写这篇议论文，提出有限定的主张，并用理由或证据回应最有力的反对意见。",
          ),
          argumentBank,
          ["g9-argument-claim", "g9-argument-counterclaim", "g9-argument-weighs-sources"],
          limits,
          checkedPiece(
            "Verify that your thesis is appropriately qualified to match the evidence, and that you present and answer the strongest opposing source with reasons rather than dismissing it.",
            "核对中心论点是否带有与证据强度相称的限定，并是否公允呈现且用理由回应了最有力的反方材料。",
          ),
        ),
      ),
    ],
  },
];
