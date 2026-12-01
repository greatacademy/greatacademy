// Grade 4: writing judged by a model, a short script of one scene and a paragraph of biography from notes.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { checkedPiece, criterion } from "./judged-kit.ts";

/** scriptBank asks for a script of one scene with a problem between two or three characters. */
const scriptBank: readonly WritingItem[] = [
  {
    task: "Write a short script of one scene in which two friends both want the last seat on the school bus.",
    model:
      "MAYA: (running up the steps) Wait! That seat is mine. I sat there yesterday.\nLEO: (crossing his arms) Yesterday doesn't count. I got here first today.\nMAYA: (looking at the full bus) But I get carsick if I sit at the back.\nLEO: (pausing, then sighing) Fine. You take it. I'll sit at the back.\nMAYA: (smiling) Thanks, Leo. I'll save you a seat tomorrow, I promise.\nLEO: (grinning) Deal. And you owe me a cookie.",
  },
  {
    task: "Write a short script of one scene in which a brother and sister argue about who broke a lamp.",
    model:
      "(A living room. A broken lamp lies on the floor.)\nSAM: (pointing) You broke it! You were throwing your ball.\nNINA: (shaking her head) I was not! You were jumping on the sofa.\nMOM: (entering, hands on hips) What happened here?\nSAM: (looking at the floor) Well... maybe I bumped it when I jumped.\nNINA: (quietly) And maybe my ball rolled into it after.\nMOM: (sighing, then smiling) Then you can both help me clean it up.",
  },
  {
    task: "Write a short script of one scene in which a knight is afraid of a very small dragon.",
    model:
      "(A dark cave. A tiny dragon sits on a rock.)\nSIR ROLAND: (shaking, holding up his shield) Stand back, terrible beast!\nDRAGON: (in a squeaky voice) Terrible? I'm the size of a teapot.\nSIR ROLAND: (peeking over his shield) The king said you burned down a barn.\nDRAGON: (looking down sadly) I only sneezed. It was an accident.\nSIR ROLAND: (lowering his shield) An accident? Then perhaps we can fix the barn together.\nDRAGON: (flapping happily) I'd like that very much.",
  },
  {
    task: "Write a short script of one scene in which two students must share one paintbrush for an art project.",
    model:
      "ANA: (holding the brush) I need it for the sky. It's the biggest part.\nOMAR: (reaching for it) But I need it for the trees, and they go first.\nANA: (frowning) Why do they go first?\nOMAR: (pointing at the paper) Because the sky goes around them. If you paint it first, it will cover my lines.\nANA: (thinking, then handing him the brush) Okay. You paint the trees, and I'll mix the blue.\nOMAR: (smiling) Teamwork!",
  },
  {
    task: "Write a short script of one scene in which a shopkeeper and a customer disagree about the price of a melon.",
    model:
      "(A busy market stall.)\nCUSTOMER: (holding up a melon) Five coins? Yesterday it was three!\nSHOPKEEPER: (wiping his hands) Yesterday the melons were small. Look how big this one is.\nCUSTOMER: (tapping the melon) Big, yes. But is it ripe?\nSHOPKEEPER: (smelling it, then grinning) Sweet as honey. I'll give you four coins and a lemon for free.\nCUSTOMER: (laughing) Now that is a fair price.\n(The customer hands over the coins.)",
  },
  {
    task: "Write a short script of one scene in which a boy wants to keep a stray cat but his grandmother is not sure.",
    model:
      "(A kitchen. A thin gray cat sits by the door.)\nKAI: (kneeling beside the cat) Please, Grandma, can we keep her? She's so hungry.\nGRANDMA: (frowning) Cats need food every day, Kai. And someone must clean up after them.\nKAI: (standing up straight) I'll do it. I'll feed her before school and after.\nGRANDMA: (watching the cat rub against Kai's leg) She does seem to like you.\nKAI: (holding his breath) So is that a yes?\nGRANDMA: (smiling) It's a yes, for one week. Then we'll see.",
  },
  {
    task: "Write a short script of one scene in which two explorers disagree about which way to go in a jungle.",
    model:
      "(A thick jungle. Two explorers stand at a fork in the path.)\nROSA: (pointing left) The river is this way. I can hear it.\nEMIL: (studying a map) The map says the river is to the right.\nROSA: (cupping her ear) Listen! That's running water.\nEMIL: (turning the map around, embarrassed) Oh. I was holding it upside down.\nROSA: (laughing) Then left it is.\nEMIL: (folding the map) From now on, you can carry this.",
  },
  {
    task: "Write a short script of one scene in which a girl tries to convince her coach to let her play in the final game.",
    model:
      "(A school field after practice.)\nJADA: (running up, out of breath) Coach, please put me in the final game.\nCOACH: (checking his clipboard) You missed two practices last week, Jada.\nJADA: (looking down) I know. I was helping my mom at the shop. But I practiced every night in the yard.\nCOACH: (raising his eyebrows) Every night?\nJADA: (nodding firmly) I can kick with my left foot now. Watch.\n(She kicks the ball straight into the net.)\nCOACH: (smiling) All right. You start on Saturday.",
  },
  {
    task: "Write a short script of one scene in which a robot and a child disagree about what makes a good breakfast.",
    model:
      "(A kitchen. A robot holds a plate of gray cubes.)\nROBOT: (in a flat voice) Breakfast is ready. Nutrition cubes. One hundred percent healthy.\nLILY: (wrinkling her nose) They look like rocks.\nROBOT: (tilting its head) Rocks are not healthy. These are.\nLILY: (opening the fridge) Healthy breakfast can taste good too. Like fruit and yogurt.\nROBOT: (beeping slowly) Processing... Fruit is acceptable.\nLILY: (handing it a banana) Try it. You're going to love it.",
  },
  {
    task: "Write a short script of one scene in which two actors argue over who gets to play the hero in the class play.",
    model:
      "BEN: (holding the script) I should be the hero. I'm the loudest in the class.\nZARA: (shaking her head) Being loud isn't acting. I know all the lines already.\nBEN: (surprised) All of them?\nZARA: (closing her eyes and reciting) \"I will cross the mountain and bring back the light!\"\nBEN: (slowly lowering the script) Wow. That was good.\nZARA: (smiling) You could play the dragon. It has the loudest roar.\nBEN: (roaring) I accept!",
  },
  {
    task: "Write a short script of one scene in which a traveler on the Silk Road loses a camel and a merchant helps find it.",
    model:
      "(A desert oasis at sunset.)\nTRAVELER: (looking around wildly) My camel is gone! All my silk is on its back.\nMERCHANT: (calmly sipping tea) Camels do not go far from water. Have you looked by the well?\nTRAVELER: (throwing up his hands) I have looked everywhere!\nMERCHANT: (pointing behind the traveler) Everywhere except behind you.\n(The camel is drinking from a trough.)\nTRAVELER: (laughing with relief) Thank you, friend. Please, take a scarf as thanks.",
  },
  {
    task: "Write a short script of one scene in which a girl and her father disagree about whether she can climb a tall tree.",
    model:
      "(A park. A tall oak tree.)\nHANA: (looking up) Dad, I want to climb to the top branch.\nDAD: (shaking his head) That's too high. What if you fall?\nHANA: (pointing) I'll use the thick branches only, and I'll go slowly.\nDAD: (rubbing his chin) Hmm. How about the middle branch first?\nHANA: (sighing, then nodding) Okay. The middle today, the top next summer.\nDAD: (smiling and holding out his hands) I'll be right here to catch you.",
  },

  {
    task: "Write a short script of one scene in which two friends disagree about which film to watch at a sleepover.",
    model:
      "ANA: (holding up a box) Let's watch the space movie. It has robots!\nJAY: (shaking his head) We watched robots last time. I want the funny one about the dog.\nANA: (frowning) Dog movies always make me cry at the end.\nJAY: (thinking) What if we watch the dog movie first and the robots after?\nANA: (sighing, then smiling) Only if you share the popcorn.\nJAY: (handing her the bowl) Deal. But I get the last handful.",
  },
  {
    task: "Write a short script of one scene in which a girl and her grandfather disagree about planting the garden.",
    model:
      "LILY: (holding a packet of seeds) Grandpa, let's plant sunflowers right here by the gate!\nGRANDPA: (leaning on his spade) Sunflowers grow too tall. They'll block the sun from my tomatoes.\nLILY: (pouting) But tomatoes are boring. Sunflowers are like giants.\nGRANDPA: (rubbing his chin) What if the giants stand at the back, by the fence?\nLILY: (jumping up) Then they can guard the tomatoes!\nGRANDPA: (laughing) A garden with guards. Now that I'd like to see.",
  },
  {
    task: "Write a short script of one scene in which two pirates argue about how to share a treasure chest.",
    model:
      "CAPTAIN RED: (opening the chest) Gold! It's all mine. I read the map.\nSALTY SAM: (crossing his arms) You read it upside down! I found the X.\nCAPTAIN RED: (stamping) Captains always get the most.\nSALTY SAM: (pointing at the ship) Then the captain can row home alone.\nCAPTAIN RED: (looking at the oars, then at Sam) Half and half?\nSALTY SAM: (grinning) Half and half. And you carry the chest.",
  },
  {
    task: "Write a short script of one scene in which a boy wants to keep playing football but his mother says it is time for homework.",
    model:
      "OMAR: (kicking the ball) Just ten more minutes, Mom. Please!\nMOM: (standing at the door) You said that ten minutes ago.\nOMAR: (stopping the ball) But I almost scored the perfect goal.\nMOM: (smiling a little) And you almost finished your math, too. Almost isn't finished.\nOMAR: (picking up the ball) If I finish my math, can I come back out?\nMOM: (nodding) If it's done before dinner, the goal is waiting.",
  },
  {
    task: "Write a short script of one scene in which two classmates both want to be team captain.",
    model:
      "ZOE: (raising her hand) I should be captain. I'm the fastest runner.\nMARCUS: (stepping forward) But I know all the rules. Captains need to know the rules.\nZOE: (frowning) Fast is more important.\nMARCUS: (thinking) What if you lead the warm-ups and I explain the plays?\nZOE: (slowly smiling) Two captains?\nMARCUS: (holding out his hand) Co-captains. Shake on it?",
  },
  {
    task: "Write a short script of one scene in which a cat and a dog argue about who gets the sunny spot on the rug.",
    model:
      "DOG: (lying down with a thump) Ah, the warm spot. Perfect.\nCAT: (flicking her tail) Excuse me. I had that spot first this morning.\nDOG: (opening one eye) You left it to eat breakfast.\nCAT: (sitting very straight) Cats never leave. We only pause.\nDOG: (sighing and shifting over) There's room for two if you don't scratch.\nCAT: (curling up beside him) Fine. But I'm not purring.",
  },
  {
    task: "Write a short script of one scene in which a child wants to bring a pet frog to school but the teacher says no.",
    model:
      "NOAH: (holding a jar) Ms. Bell, this is Hopper. He wants to learn too.\nMS. BELL: (stepping back) Noah, frogs belong in ponds, not classrooms.\nNOAH: (holding the jar higher) But he's very quiet. Mostly.\nMS. BELL: (looking closer, smiling) What if you tell the class about Hopper today, and then take him home?\nNOAH: (excited) Like a show-and-tell?\nMS. BELL: (nodding) A frog-and-tell. Then back to his pond.",
  },
  {
    task: "Write a short script of one scene in which two neighbors disagree about a tree that drops leaves into one yard.",
    model:
      "MR. HILL: (holding a rake) Your tree drops leaves all over my yard every autumn.\nMRS. PARK: (looking up at the tree) But it gives your porch shade all summer.\nMR. HILL: (leaning on the rake) Shade doesn't rake itself.\nMRS. PARK: (smiling) Then I'll help you rake. And my grandchildren love jumping in leaf piles.\nMR. HILL: (chuckling) Jumping? Then the piles will need raking twice.\nMRS. PARK: (picking up a second rake) Twice the fun.",
  },
];

/** sceneBank asks for a scene whose dialogue shows who its characters are, with stage directions for the actors. */
const sceneBank: readonly WritingItem[] = [
  {
    task: "Write a short script of one scene in which a nervous new student meets a friendly classmate. Use stage directions to help the actors.",
    model:
      "(A classroom before the bell. ELI stands by the door, holding his bag tightly.)\nPRIYA: (waving) Hi! Are you new? You can sit next to me.\nELI: (quietly, not moving) Um... I don't want to take someone's seat.\nPRIYA: (patting the chair) Nobody sits here. It's been waiting for you.\nELI: (walking over slowly) Thanks. I don't know anyone yet.\nPRIYA: (grinning) Now you know me. Do you like drawing? We have art first.\nELI: (smiling for the first time) I love drawing.",
  },
  {
    task: "Write a short script of one scene in which a proud king learns a lesson from a clever servant. Use stage directions to help the actors.",
    model:
      "(A throne room. The KING sits high on his throne.)\nKING: (loudly) I am the wisest king in the world. No one can trick me.\nSERVANT: (bowing low) Then, Your Majesty, can you tell me what is heavier: a pound of feathers or a pound of gold?\nKING: (laughing) Gold, of course!\nSERVANT: (smiling gently) They weigh the same, sire. A pound is a pound.\nKING: (pausing, then slowly standing) Perhaps... I still have things to learn.\nSERVANT: (bowing again) That, sire, is truly wise.",
  },
  {
    task: "Write a short script of one scene in which a grumpy neighbor and a cheerful child meet over a lost ball. Use stage directions to help the actors.",
    model:
      "(A garden fence. A ball lies in MR. GRAY's flower bed.)\nMR. GRAY: (scowling, holding the ball) Is this yours? It squashed my tulips.\nTOM: (bouncing on his toes) Sorry, Mr. Gray! I'll be more careful. Your tulips are the prettiest on the street.\nMR. GRAY: (surprised) You think so?\nTOM: (nodding eagerly) I always look at them on my way to school.\nMR. GRAY: (his face softening) Well... perhaps you'd like to help me plant some more.\nTOM: (cheering) Yes, please!",
  },
  {
    task: "Write a short script of one scene in which two castle guards hear a strange noise at night. Use stage directions to help the actors.",
    model:
      "(The top of a castle wall at night. Wind howls.)\nGUARD ONE: (gripping his spear, whispering) Did you hear that?\nGUARD TWO: (yawning) It's only the wind. Go back to sleep.\nGUARD ONE: (pointing into the dark) No, there! Something is climbing the wall!\nGUARD TWO: (jumping up and raising his lantern) Who goes there?\n(A small goat pokes its head over the wall.)\nGUARD TWO: (laughing) Your great enemy is a goat.\nGUARD ONE: (embarrassed) Well, it's a very brave goat.",
  },
  {
    task: "Write a short script of one scene in which a famous painter meets a young fan who wants to learn. Use stage directions to help the actors.",
    model:
      "(An art studio full of canvases.)\nMIA: (peeking around the door) Excuse me. Are you the painter of the sunflowers?\nPAINTER: (without looking up, gruffly) I am busy. What do you want?\nMIA: (stepping in, holding out a drawing) I wanted to show you this. I copied your painting.\nPAINTER: (taking it, then studying it closely) Hmm. Your yellow is too careful. Sunflowers are wild.\nMIA: (eagerly) Can you show me how?\nPAINTER: (handing her a brush, smiling at last) Come. Let us be wild together.",
  },
  {
    task: "Write a short script of one scene in which a shy boy has to give a speech and his friend helps him. Use stage directions to help the actors.",
    model:
      "(Backstage at the school hall. NOAH paces, holding a card.)\nNOAH: (in a shaky voice) I can't do it. Everyone will stare at me.\nAVA: (putting a hand on his shoulder) Then don't look at everyone. Look at me in the front row.\nNOAH: (taking a deep breath) What if I forget the words?\nAVA: (tapping his card) That's what this is for. And you practiced ten times.\nNOAH: (standing a little taller) Okay. Front row.\nAVA: (giving a thumbs-up) You've got this.\n(NOAH walks onto the stage.)",
  },
  {
    task: "Write a short script of one scene in which a fox tries to trick a crow out of her cheese. Use stage directions to help the actors.",
    model:
      "(A forest. CROW sits on a branch with a piece of cheese in her beak.)\nFOX: (sweetly, looking up) Good morning, lovely Crow. What shiny feathers you have!\nCROW: (nodding proudly, but keeping her beak shut)\nFOX: (sighing dramatically) If only I could hear your beautiful voice.\nCROW: (dropping the cheese into her claw before speaking) Nice try, Fox. I heard that story last year.\nFOX: (stamping his paw) Bah! Crows these days are too clever.\nCROW: (flying off, laughing) Read more stories, Fox!",
  },
  {
    task: "Write a short script of one scene in which a scientist and her assistant wait for an experiment to work. Use stage directions to help the actors.",
    model:
      "(A laboratory. Bottles bubble on the table.)\nDR. LIN: (staring at a test tube) Any moment now. It should turn blue.\nASSISTANT: (yawning) You said that an hour ago.\nDR. LIN: (not looking away) Science takes patience.\nASSISTANT: (leaning on the table, bored) Patience takes snacks.\n(The test tube suddenly turns bright blue.)\nDR. LIN: (jumping up and clapping) It worked! I told you!\nASSISTANT: (wide-eyed) Wow. Okay, that was worth the wait.",
  },
  {
    task: "Write a short script of one scene in which two sisters plan a surprise for their mother. Use stage directions to help the actors.",
    model:
      "(A bedroom. Two sisters whisper on the floor.)\nGRACE: (excitedly) Let's make her breakfast in bed! Pancakes!\nLUCY: (worried) Last time we made pancakes, the smoke alarm went off.\nGRACE: (waving her hand) That was one time.\nLUCY: (thinking, then brightening) What if we make a card and pick flowers instead?\nGRACE: (pausing) And toast. Toast is safe.\nLUCY: (giggling) Okay. Card, flowers and very careful toast.\n(They shake hands.)",
  },
  {
    task: "Write a short script of one scene in which an astronaut talks to mission control when something goes wrong. Use stage directions to help the actors.",
    model:
      "(Inside a small spaceship. A red light flashes.)\nASTRONAUT: (calmly, pressing a button) Mission control, this is Star One. We have a red light on panel three.\nCONTROL: (voice crackling) Star One, stay calm. What does the screen say?\nASTRONAUT: (leaning closer, reading) It says the door is open.\nCONTROL: (after a pause) Did you close the snack cupboard?\nASTRONAUT: (looking over her shoulder, then laughing) Ah. It's closed now. Light is green.\nCONTROL: (relieved) Good work, Star One.",
  },
  {
    task: "Write a short script of one scene in which a boy tries to return a library book that is very late. Use stage directions to help the actors.",
    model:
      "(A library desk. The LIBRARIAN stamps books.)\nJAMAL: (slowly sliding a book across the desk) I need to return this.\nLIBRARIAN: (checking the date, eyebrows rising) This was due three months ago.\nJAMAL: (looking at his shoes) I know. I read it four times. I couldn't stop.\nLIBRARIAN: (softening) Four times? Then you must have loved it.\nJAMAL: (nodding quickly) Is there a second book in the series?\nLIBRARIAN: (smiling, handing him another book) Yes. But this one comes back in two weeks.",
  },
  {
    task: "Write a short script of one scene in which a giant and a tiny mouse become unlikely friends. Use stage directions to help the actors.",
    model:
      "(A huge kitchen. The GIANT sits at the table, crying.)\nMOUSE: (climbing onto the table) Why are you crying, Giant?\nGIANT: (sniffing loudly) Everyone runs away from me. I have no friends.\nMOUSE: (crossing his tiny arms) I'm not running.\nGIANT: (leaning down, surprised) You're not afraid of me?\nMOUSE: (shrugging) Everyone is big to me. You're just a little bigger.\nGIANT: (laughing so hard the table shakes) Then will you be my friend?\nMOUSE: (holding on to a cup) Yes, if you stop shaking the table!",
  },

  {
    task: "Write a short script of one scene in which a girl finds a lost puppy and tries to find its owner. Use stage directions to help the actors.",
    model:
      "(A park bench. RUBY kneels beside a small puppy with a red collar.)\nRUBY: (gently) Hello, little one. Where's your family?\n(She reads the tag on the collar.)\nRUBY: \"Biscuit.\" That's a good name.\n(MR. GRAY runs in, out of breath, holding an empty leash.)\nMR. GRAY: (calling) Biscuit! Biscuit!\n(The puppy barks and runs to him.)\nMR. GRAY: (hugging the puppy) Thank you! I've been looking everywhere.\nRUBY: (smiling and standing up) He was waiting right here for you.",
  },
  {
    task: "Write a short script of one scene in which a brother and sister get lost in a museum. Use stage directions to help the actors.",
    model:
      "(A huge museum hall full of dinosaur bones. TOM and BELLA look around nervously.)\nBELLA: (whispering) Where did Mom go?\nTOM: (pointing) She was by the big T. rex a minute ago.\n(They walk slowly toward the skeleton and look behind it.)\nBELLA: (worried) She's not here.\nTOM: (taking her hand) Remember what she said? If we get lost, find a guard.\n(A GUARD in a blue uniform walks past.)\nTOM: (bravely) Excuse me, we lost our mom.\nGUARD: (kneeling down kindly) Don't worry. Let's find her together.",
  },
  {
    task: "Write a short script of one scene in which a baker's oven breaks on the morning of a big order. Use stage directions to help the actors.",
    model:
      "(A small bakery, early morning. MRS. ROSSI stares at a cold oven. Her helper, KAI, carries in a tray of dough.)\nMRS. ROSSI: (tapping the oven door) It won't heat up. Not today of all days!\nKAI: (setting down the tray) The wedding cake is due at noon.\n(MRS. ROSSI sits down heavily and puts her head in her hands.)\nKAI: (snapping his fingers) Mr. Chen's restaurant next door has two ovens!\nMRS. ROSSI: (looking up) Would he let us use one?\nKAI: (grabbing the tray) Only one way to find out.\n(They hurry out the door together.)",
  },
  {
    task: "Write a short script of one scene in which a young wizard's spell goes wrong in class. Use stage directions to help the actors.",
    model:
      '(A classroom of wizards. PIP waves a wand at a teacup. Suddenly the cup grows legs and runs across the desk.)\nPIP: (gasping) Oh no! It was supposed to turn into a flower!\n(The other students laugh as the cup jumps onto the floor.)\nPROFESSOR OWL: (calmly raising her wand) Pip, what did you say?\nPIP: (embarrassed) "Flutter, flower."\nPROFESSOR OWL: (smiling) You said "flutter, FOOTER." Try again, slowly.\n(PIP takes a deep breath and points the wand. The cup turns into a red rose.)\nPIP: (beaming) I did it!',
  },
  {
    task: "Write a short script of one scene in which two friends build a sandcastle before the tide comes in. Use stage directions to help the actors.",
    model:
      "(A sunny beach. LENA and RAJ dig quickly with plastic spades. Waves roll closer.)\nLENA: (piling sand) Faster! The water is coming!\nRAJ: (looking at the waves) We need a wall to protect it.\n(He digs a long ditch in front of the castle.)\nLENA: (patting a tower) Now the moat!\n(A wave splashes into the ditch and stops.)\nRAJ: (jumping up) It worked!\n(A bigger wave rushes in and knocks down one tower.)\nLENA: (laughing) Well, three towers are still a castle.",
  },
  {
    task: "Write a short script of one scene in which a girl practices her lines for the school play with her little brother. Use stage directions to help the actors.",
    model:
      '(A living room. MIA holds a script. Her little brother, SAM, sits on the sofa holding a cardboard crown.)\nMIA: (reading dramatically) "Who dares to enter the queen\'s garden?"\nSAM: (standing up and bowing) It is I, the brave frog prince!\nMIA: (laughing) Sam, the line is "It is I, the gardener."\nSAM: (putting on the crown) Frogs are better than gardeners.\nMIA: (shaking her head, smiling) Fine. Just this once. From the top.\n(She lifts the script again.)',
  },
  {
    task: "Write a short script of one scene in which a boy tries to fix his broken bicycle with help from a neighbor. Use stage directions to help the actors.",
    model:
      "(A driveway. ETHAN kneels beside a bike with a flat tire. MS. DIAZ walks over carrying a toolbox.)\nMS. DIAZ: (kindly) Looks like you've got a flat.\nETHAN: (sighing) I don't know how to fix it.\nMS. DIAZ: (opening the toolbox) I'll show you. First, we take the wheel off.\n(ETHAN loosens the bolts carefully while MS. DIAZ watches.)\nETHAN: (holding up the tube) There's a tiny hole!\nMS. DIAZ: (handing him a patch) Then you're the doctor. Put this on it.\n(ETHAN presses the patch down and grins.)",
  },
  {
    task: "Write a short script of one scene in which a polar bear cub sees snow for the first time. Use stage directions to help the actors.",
    model:
      "(A snowy den. A POLAR BEAR CUB peeks outside. MOTHER BEAR stands behind her.)\nCUB: (amazed) Mama, the whole world is white!\nMOTHER BEAR: (nudging her gently) That's snow, little one. Go on.\n(The CUB steps out, slips, and tumbles into a snowdrift.)\nCUB: (popping up, covered in snow) It's cold! And soft!\n(She rolls around and laughs.)\nMOTHER BEAR: (chuckling) Now you know why we have thick fur.\nCUB: (running back) Can we stay out all day?",
  },
];

/** bioBank asks for a paragraph of biography from notes about a person who made a difference. */
const bioBank: readonly WritingItem[] = [
  {
    task: "Use these notes to write a paragraph about Marie Curie.",
    source:
      "born 1867 in Warsaw, Poland; moved to Paris to study science; studied radioactivity with her husband, Pierre; discovered two new elements, polonium and radium; won Nobel Prizes in 1903 and 1911; first person to win two",
    model:
      "Marie Curie was a scientist known for her discoveries about radioactivity. She was born in Warsaw, Poland, in 1867, and later moved to Paris to study science. There she worked with her husband, Pierre, and together they discovered two new elements, polonium and radium. She won a Nobel Prize in 1903 and another in 1911, which made her the first person ever to win two. Her work still matters today, because her discoveries helped doctors use radiation to find and treat illness.",
  },
  {
    task: "Use these notes to write a paragraph about Louis Braille.",
    source:
      "born 1809 in France; blind after an accident at age three; went to a school for blind children in Paris at ten; invented an alphabet of raised dots at fifteen; became a teacher at the school; his system is used around the world",
    model:
      "Louis Braille was the inventor of the raised-dot alphabet that blind people use to read. He was born in France in 1809 and lost his sight after an accident when he was three. At ten, he went to a school for blind children in Paris. When he was only fifteen, he invented an alphabet of raised dots that could be read with the fingertips. Later he became a teacher at the same school. His invention still matters, because millions of blind people around the world read with Braille today.",
  },
  {
    task: "Use these notes to write a paragraph about Wangari Maathai.",
    source:
      "born 1940 in Kenya; studied biology in the United States; first woman in East Africa to earn a doctorate; founded the Green Belt Movement in 1977; helped women plant over thirty million trees; won the Nobel Peace Prize in 2004",
    model:
      "Wangari Maathai was a Kenyan who led a movement to plant trees. She was born in Kenya in 1940 and studied biology in the United States. She became the first woman in East Africa to earn a doctorate. In 1977, she founded the Green Belt Movement, which helped women plant more than thirty million trees. In 2004, she won the Nobel Peace Prize. Her work still matters, because the trees protect the land and show that ordinary people can heal the Earth.",
  },
  {
    task: "Use these notes to write a paragraph about Mary Anning.",
    source:
      "born 1799 in Lyme Regis, England; poor family; searched the seaside cliffs for fossils to sell; at about twelve, found the skull of an ichthyosaur with her brother; later found the first complete plesiosaur; scientists of her time often did not give her credit",
    model:
      "Mary Anning was one of the first great fossil hunters. She was born in 1799 in Lyme Regis, England, to a poor family, and she searched the seaside cliffs for fossils to sell. When she was about twelve, she and her brother found the skull of an ichthyosaur, an ancient sea reptile. Later she found the first complete plesiosaur. Scientists of her time often did not give her credit. Today, her finds still matter, because they helped people understand that animals lived and died out long ago.",
  },
  {
    task: "Use these notes to write a paragraph about Zhang Heng.",
    source:
      "born 78 CE in China during the Han dynasty; scientist, inventor and poet; studied the stars and mapped them; in 132 CE built the first machine to detect earthquakes; bronze jar with dragons and toads; a ball dropped to show the direction of a quake",
    model:
      "Zhang Heng was a Chinese scientist and inventor of the Han dynasty. He was born in 78 CE and was also a poet. He studied the stars and made maps of them. In 132 CE, he built the first machine that could detect earthquakes. It was a bronze jar with dragons around the top and toads below, and when the ground shook, a ball dropped from a dragon's mouth into a toad's to show the direction of the quake. His work still matters, because scientists today still study earthquakes to keep people safe.",
  },
  {
    task: "Use these notes to write a paragraph about Jane Goodall.",
    source:
      "born 1934 in London, England; loved animals as a child; went to Gombe in Tanzania in 1960 to study chimpanzees; discovered that chimpanzees make and use tools; studied them for over sixty years; started an institute to protect chimpanzees",
    model:
      "Jane Goodall is a scientist famous for her study of chimpanzees. She was born in London, England, in 1934 and loved animals from a young age. In 1960, she went to Gombe in Tanzania to watch wild chimpanzees. There she discovered that chimpanzees make and use tools, which no one had known before. She went on studying them for more than sixty years and started an institute to protect them. Her work still matters, because it taught the world how much animals think and feel.",
  },
  {
    task: "Use these notes to write a paragraph about Helen Keller.",
    source:
      "born 1880 in Alabama, USA; lost sight and hearing as a baby after an illness; teacher Anne Sullivan arrived in 1887; learned words by spelling into her hand; graduated from college in 1904; wrote books and worked for people with disabilities",
    model:
      "Helen Keller was an author who could neither see nor hear. She was born in Alabama in 1880 and lost her sight and hearing after an illness when she was a baby. In 1887, a teacher named Anne Sullivan arrived and began spelling words into her hand. Helen learned quickly, and in 1904 she graduated from college. She went on to write books and work for people with disabilities. Her life still matters, because it shows that people with disabilities can do great things.",
  },
  {
    task: "Use these notes to write a paragraph about Florence Nightingale.",
    source:
      "born 1820 in Italy to a British family; wanted to be a nurse; in 1854 led nurses to an army hospital in the Crimean War; cleaned the hospital and saved many lives; walked the wards at night with a lamp; opened a school for nurses in 1860",
    model:
      "Florence Nightingale was a nurse who changed how hospitals care for people. She was born in Italy in 1820 to a British family and wanted to be a nurse from a young age. In 1854, she led a group of nurses to an army hospital during the Crimean War. She cleaned the dirty hospital and saved many lives, and she walked the wards at night with a lamp to check on the soldiers. In 1860, she opened a school for nurses. Her work still matters, because clean hospitals save lives today.",
  },
  {
    task: "Use these notes to write a paragraph about Yuan Longping.",
    source:
      "born 1930 in Beijing, China; saw people go hungry when he was young; studied farming; in the 1970s developed the first hybrid rice that gave much more grain; his rice was grown in many countries; died in 2021",
    model:
      "Yuan Longping was a Chinese scientist known as the father of hybrid rice. He was born in Beijing in 1930, and as a young man he saw many people go hungry. He decided to study farming. In the 1970s, he developed the first hybrid rice, a kind of rice that gave much more grain than before. His rice was soon grown in many countries. He died in 2021. His work still matters, because it helps feed millions of people around the world every day.",
  },
  {
    task: "Use these notes to write a paragraph about Ruby Bridges.",
    source:
      "born 1954 in Mississippi, USA; in 1960, at age six, first Black child to attend an all-white school in New Orleans; walked past angry crowds with guards; spent the year in a class of one with her teacher; later worked to fight unfair treatment",
    model:
      "Ruby Bridges was a brave girl who helped end unfair separation in American schools. She was born in Mississippi in 1954. In 1960, when she was six, she became the first Black child to attend an all-white elementary school in New Orleans. Every day, she walked past angry crowds with guards beside her. For that whole year, she was the only student in her class, taught by one teacher. Later she worked to fight unfair treatment. Her courage still matters, because it helped make schools open to all children.",
  },
  {
    task: "Use these notes to write a paragraph about Galileo Galilei.",
    source:
      "born 1564 in Pisa, Italy; scientist and astronomer; in 1609 built a better telescope; saw the moons of Jupiter and mountains on the Moon; said the Earth moves around the Sun; was punished for this idea",
    model:
      "Galileo Galilei was an Italian scientist who studied the sky. He was born in Pisa in 1564. In 1609, he built a better telescope than any before it. With it, he saw moons circling Jupiter and mountains on the Moon. He said that the Earth moves around the Sun, not the other way around, and he was punished for this idea. His work still matters, because it showed that we should trust what we can observe, which is the heart of science.",
  },
  {
    task: "Use these notes to write a paragraph about Frida Kahlo.",
    source:
      "born 1907 in Mexico City; had polio as a child; badly hurt in a bus accident at eighteen; began painting while in bed; painted many portraits of herself with bright colors and Mexican clothes; her paintings are now in museums around the world",
    model:
      "Frida Kahlo was a Mexican painter known for her bold self-portraits. She was born in Mexico City in 1907 and had polio as a child. At eighteen, she was badly hurt in a bus accident, and while she was stuck in bed, she began to paint. She painted many portraits of herself in bright colors, often wearing traditional Mexican clothes. Today her paintings hang in museums around the world. Her art still matters, because it shows how pain and pride can become something beautiful.",
  },

  {
    task: "Use these notes to write a paragraph about George Washington Carver.",
    source:
      "born about 1864 in Missouri, USA, into slavery; loved plants as a boy; studied farming science at college; taught farmers to grow peanuts and sweet potatoes to make soil healthy; found hundreds of uses for peanuts",
    model:
      "George Washington Carver was a scientist who helped farmers grow better crops. He was born into slavery in Missouri around 1864. As a boy, he loved plants so much that people called him the plant doctor. He studied farming science at college and became a teacher. He showed farmers that planting peanuts and sweet potatoes could make tired soil healthy again. He also found hundreds of uses for peanuts. His work still matters today, because farmers around the world still use his ideas to protect their soil.",
  },
  {
    task: "Use these notes to write a paragraph about Sacagawea.",
    source:
      "born about 1788, a Shoshone woman; joined the Lewis and Clark journey across North America in 1805; spoke several languages and helped the explorers talk with Native peoples; carried her baby son on the trip; helped find food and horses",
    model:
      "Sacagawea was a Shoshone woman who helped explorers cross North America. She was born around 1788. In 1805, she joined the journey of Lewis and Clark, carrying her baby son with her the whole way. Because she spoke several languages, she helped the explorers talk with the Native peoples they met. She also knew which plants were safe to eat and helped the group get horses. Her help still matters today, because the journey could not have succeeded without her.",
  },
  {
    task: "Use these notes to write a paragraph about Isaac Newton.",
    source:
      "born 1643 in England; studied at Cambridge University; explained gravity, the force that pulls things toward Earth; worked out laws of how things move; studied light and showed that white light is made of colors",
    model:
      "Isaac Newton was a scientist who explained how the world moves. He was born in England in 1643 and studied at Cambridge University. He explained gravity, the force that pulls things toward the Earth and keeps the Moon in its path. He also wrote laws that describe how objects move when they are pushed or pulled. In addition, he showed that white light is made of all the colors of the rainbow. His ideas still matter today, because engineers use his laws to build bridges and send rockets into space.",
  },
  {
    task: "Use these notes to write a paragraph about Mary Seacole.",
    source:
      "born 1805 in Jamaica; learned healing from her mother; traveled to the Crimean War in 1854 to help wounded soldiers; built the British Hotel to care for them; called Mother Seacole by soldiers",
    model:
      "Mary Seacole was a nurse who cared for soldiers during war. She was born in Jamaica in 1805 and learned how to heal people from her mother. In 1854, she traveled to the Crimean War to help wounded soldiers. She paid for a building she called the British Hotel, where she gave soldiers food, medicine and comfort. The soldiers loved her and called her Mother Seacole. Her story still matters today, because she shows how one brave person can help many others.",
  },
  {
    task: "Use these notes to write a paragraph about Hua Mulan.",
    source:
      "heroine of an old Chinese poem; took her father's place in the army; dressed as a man; fought for twelve years; refused a reward and went home to her family",
    model:
      "Hua Mulan is the heroine of a famous old Chinese poem. In the story, the emperor called one man from each family to join the army, but Mulan's father was too old to fight. So Mulan dressed as a man and took his place. She fought bravely for twelve years. When the war ended, the emperor offered her a high reward, but she asked only to go home to her family. Her story still matters today, because it teaches about courage and love for family.",
  },
  {
    task: "Use these notes to write a paragraph about Steve Irwin.",
    source:
      "born 1962 in Australia; grew up at his parents' reptile park; became a famous wildlife expert on television; known as the Crocodile Hunter; taught people to protect animals and their homes",
    model:
      "Steve Irwin was a wildlife expert who taught the world to love animals. He was born in Australia in 1962 and grew up at his parents' reptile park, where he learned to handle snakes and crocodiles. He became famous on television as the Crocodile Hunter. On his shows, he shared his excitement about animals that many people feared. He also bought land to protect wild animals and their homes. His work still matters today, because his zoo and his family continue to protect wildlife.",
  },
  {
    task: "Use these notes to write a paragraph about Zheng He.",
    source:
      "born 1371 in China; became an admiral; led seven great voyages between 1405 and 1433; sailed huge ships to Southeast Asia, India, Arabia and Africa; brought back gifts such as a giraffe",
    model:
      "Zheng He was a Chinese admiral who led some of the greatest voyages in history. He was born in China in 1371. Between 1405 and 1433, he led seven voyages with fleets of enormous wooden ships. His ships sailed to Southeast Asia, India, Arabia and the coast of Africa. On these journeys, he traded goods and brought back gifts for the emperor, including a giraffe. His voyages still matter today, because they show how far Chinese sailors traveled long ago.",
  },
  {
    task: "Use these notes to write a paragraph about Katherine Johnson.",
    source:
      "born 1918 in West Virginia, USA; very good at math from a young age; worked for NASA as a mathematician; calculated the paths of spacecraft; helped send astronauts to the Moon",
    model:
      "Katherine Johnson was a mathematician who helped send astronauts into space. She was born in West Virginia in 1918 and was so good at math that she started high school at only ten years old. Later, she worked for NASA. She calculated the paths spacecraft needed to fly, and astronauts trusted her numbers with their lives. Her work helped send the first Americans to the Moon. Her story still matters today, because she broke barriers for women and Black scientists.",
  },
];

/** bioOrderBank asks for a paragraph of biography that tells the key events of a life in order and keeps to the notes. */
const bioOrderBank: readonly WritingItem[] = [
  {
    task: "Use these notes to write a paragraph about Malala Yousafzai. Tell the events in the order they happened.",
    source:
      "won the Nobel Peace Prize in 2014, at seventeen; born 1997 in Pakistan; spoke out for girls' right to go to school; was attacked in 2012 but recovered; started a fund to help girls get an education",
    model:
      "Malala Yousafzai is an activist who fights for girls' education. She was born in Pakistan in 1997. As a girl, she spoke out for the right of girls to go to school. In 2012, she was attacked for speaking out, but she recovered. In 2014, at seventeen, she won the Nobel Peace Prize. She also started a fund to help girls get an education. Her work still matters, because millions of girls around the world still cannot go to school.",
  },
  {
    task: "Use these notes to write a paragraph about Jesse Owens. Tell the events in the order they happened.",
    source:
      "won four gold medals at the 1936 Olympics in Berlin; born 1913 in Alabama, USA; family moved to Ohio; set three world records in one afternoon in 1935; grandson of enslaved people",
    model:
      "Jesse Owens was an American runner and jumper who became an Olympic hero. He was born in Alabama in 1913, the grandson of enslaved people, and his family later moved to Ohio. In 1935, he set three world records in a single afternoon. The next year, at the 1936 Olympics in Berlin, he won four gold medals. His story still matters, because he showed the world what talent can do, even in the face of unfairness.",
  },
  {
    task: "Use these notes to write a paragraph about Tu Youyou. Tell the events in the order they happened.",
    source:
      "won the Nobel Prize in Medicine in 2015; born 1930 in Ningbo, China; studied medicine; in 1969 began searching for a cure for malaria; found artemisinin in sweet wormwood, a plant of old Chinese medicine",
    model:
      "Tu Youyou is a Chinese scientist who found a medicine for malaria. She was born in Ningbo, China, in 1930 and studied medicine. In 1969, she began searching for a cure for malaria, a disease spread by mosquitoes. By studying old Chinese medicine, she found artemisinin in a plant called sweet wormwood. In 2015, she won the Nobel Prize in Medicine. Her work still matters, because her medicine has saved millions of lives.",
  },
  {
    task: "Use these notes to write a paragraph about Neil Armstrong. Tell the events in the order they happened.",
    source:
      "first person to walk on the Moon, July 1969; born 1930 in Ohio, USA; got his pilot's license at sixteen; became a test pilot and then an astronaut; commanded Apollo 11",
    model:
      "Neil Armstrong was an astronaut and the first person to walk on the Moon. He was born in Ohio in 1930 and got his pilot's license when he was only sixteen. He became a test pilot and then an astronaut. He commanded the Apollo 11 mission, and in July 1969 he stepped onto the Moon. His journey still matters, because it showed that people can reach places that once seemed impossible.",
  },
  {
    task: "Use these notes to write a paragraph about Wilma Rudolph. Tell the events in the order they happened.",
    source:
      "won three gold medals in running at the 1960 Olympics; born 1940 in Tennessee, USA; had polio as a child and wore a leg brace; took off the brace at about twelve; became a track star in high school",
    model:
      "Wilma Rudolph was an American runner who overcame illness to become a champion. She was born in Tennessee in 1940. As a child, she had polio and had to wear a brace on her leg. At about twelve, she took off the brace, and by high school she was a track star. At the 1960 Olympics, she won three gold medals in running. Her story still matters, because it shows that hard work can overcome great challenges.",
  },
  {
    task: "Use these notes to write a paragraph about Mae Jemison. Tell the events in the order they happened.",
    source:
      "flew into space on the shuttle Endeavour in 1992; born 1956 in Alabama, USA; grew up in Chicago; studied engineering and became a doctor; joined NASA as an astronaut in 1987; first African American woman in space",
    model:
      "Mae Jemison is a doctor and astronaut who was the first African American woman in space. She was born in Alabama in 1956 and grew up in Chicago. She studied engineering and then became a doctor. In 1987, she joined NASA as an astronaut. In 1992, she flew into space on the shuttle Endeavour. Her journey still matters, because it encourages young people of every background to study science.",
  },
  {
    task: "Use these notes to write a paragraph about Ada Lovelace. Tell the events in the order they happened.",
    source:
      "wrote what many call the first computer program, in 1843; born 1815 in London, England; loved mathematics as a girl; met the inventor Charles Babbage in 1833; worked on his plans for a calculating machine",
    model:
      "Ada Lovelace was a mathematician who is often called the first computer programmer. She was born in London in 1815 and loved mathematics as a girl. In 1833, she met the inventor Charles Babbage, who was planning a calculating machine. She worked on his plans, and in 1843 she wrote what many call the first computer program. Her ideas still matter, because computers today follow programs just as she imagined.",
  },
  {
    task: "Use these notes to write a paragraph about Ludwig van Beethoven. Tell the events in the order they happened.",
    source:
      "wrote his famous Ninth Symphony while completely deaf; born 1770 in Bonn, Germany; gave his first concert at seven; moved to Vienna at twenty-one; began to lose his hearing in his late twenties",
    model:
      "Ludwig van Beethoven was a composer of some of the world's greatest music. He was born in Bonn, Germany, in 1770 and gave his first concert when he was seven. At twenty-one, he moved to Vienna. In his late twenties, he began to lose his hearing, but he kept writing music. He wrote his famous Ninth Symphony when he was completely deaf. His music still matters, because orchestras around the world play it today.",
  },
  {
    task: "Use these notes to write a paragraph about the Wright brothers. Tell the events in the order they happened.",
    source:
      "made the first powered airplane flight in 1903 at Kitty Hawk; Wilbur born 1867, Orville born 1871; ran a bicycle shop in Ohio; tested gliders for several years; first flight lasted twelve seconds",
    model:
      "Wilbur and Orville Wright were two brothers who built the first airplane. Wilbur was born in 1867 and Orville in 1871. Together they ran a bicycle shop in Ohio. For several years, they tested gliders to learn how to control a flying machine. In 1903, at Kitty Hawk, they made the first powered airplane flight, which lasted twelve seconds. Their work still matters, because airplanes now carry millions of people around the world.",
  },
  {
    task: "Use these notes to write a paragraph about Rachel Carson. Tell the events in the order they happened.",
    source:
      "wrote Silent Spring in 1962; born 1907 in Pennsylvania, USA; studied biology; worked as a scientist for the government, writing about the ocean; her book warned that some sprays harmed birds and other wildlife",
    model:
      "Rachel Carson was a scientist and writer who helped start the movement to protect nature. She was born in Pennsylvania in 1907 and studied biology. She worked as a scientist for the government and wrote about the ocean. In 1962, she wrote Silent Spring, a book that warned that some sprays harmed birds and other wildlife. Her work still matters, because it taught people to think about how their actions affect the natural world.",
  },
  {
    task: "Use these notes to write a paragraph about Nelson Mandela. Tell the events in the order they happened.",
    source:
      "became president of South Africa in 1994; born 1918 in South Africa; became a lawyer; fought against laws that kept people apart by race; was in prison for twenty-seven years; freed in 1990",
    model:
      "Nelson Mandela was a leader who fought for equal rights in South Africa. He was born in South Africa in 1918 and became a lawyer. He fought against laws that kept people apart by race. Because of this, he was put in prison for twenty-seven years. He was freed in 1990, and in 1994 he became president of South Africa. His life still matters, because he showed that forgiveness can help a country heal.",
  },
  {
    task: "Use these notes to write a paragraph about Thomas Edison. Tell the events in the order they happened.",
    source:
      "made a light bulb that lasted many hours in 1879; born 1847 in Ohio, USA; sold newspapers on trains as a boy; invented the phonograph in 1877; held over a thousand patents",
    model:
      "Thomas Edison was an American inventor of many useful machines. He was born in Ohio in 1847, and as a boy he sold newspapers on trains. In 1877, he invented the phonograph, which could record and play sound. Two years later, in 1879, he made a light bulb that lasted many hours. Over his life he held more than a thousand patents. His work still matters, because electric light and recorded sound are part of everyday life.",
  },

  {
    task: "Use these notes to write a paragraph about Albert Einstein. Tell the events in the order they happened.",
    source:
      "won the Nobel Prize in 1921; born 1879 in Germany; worked in a patent office while studying physics; published famous ideas about time and light in 1905; moved to the United States in 1933",
    model:
      "Albert Einstein was a scientist whose ideas changed how we understand the universe. He was born in Germany in 1879. As a young man, he worked in a patent office while he studied physics in his free time. In 1905, he published his famous ideas about time and light. In 1921, he won the Nobel Prize. Then, in 1933, he moved to the United States. His work still matters today, because it helps scientists understand space, time and energy.",
  },
  {
    task: "Use these notes to write a paragraph about Harriet Tubman. Tell the events in the order they happened.",
    source:
      "led about seventy people to freedom; born about 1822 in Maryland, enslaved; escaped to freedom in 1849; returned south about thirteen times; later worked as a nurse and spy in the Civil War",
    model:
      "Harriet Tubman was a brave woman who led people out of slavery. She was born enslaved in Maryland around 1822. In 1849, she escaped to freedom in the North. Instead of staying safe, she returned to the South about thirteen times and led about seventy people to freedom. Later, during the Civil War, she worked as a nurse and a spy. Her courage still matters today, because she showed how one person can fight for the freedom of others.",
  },
  {
    task: "Use these notes to write a paragraph about Roald Amundsen. Tell the events in the order they happened.",
    source:
      "reached the South Pole first in 1911; born 1872 in Norway; sailed through the Northwest Passage in 1906; learned survival skills from Inuit people; used sled dogs on his polar trip",
    model:
      "Roald Amundsen was an explorer who reached places no one had reached before. He was born in Norway in 1872. During a journey in the Arctic, he learned survival skills from the Inuit people. In 1906, he became the first to sail through the Northwest Passage. Then, using sled dogs, he raced to the South Pole and reached it first in 1911. His journeys still matter today, because they showed how careful planning helps explorers survive.",
  },
  {
    task: "Use these notes to write a paragraph about Simone Biles. Tell the events in the order they happened.",
    source:
      "won four gold medals at the 2016 Olympics; born 1997 in Ohio, USA; started gymnastics at age six on a daycare trip; became world champion in 2013; spoke openly about mental health in 2021",
    model:
      "Simone Biles is one of the greatest gymnasts of all time. She was born in Ohio in 1997. At six years old, she tried gymnastics for the first time on a daycare trip. In 2013, she became world champion. Three years later, at the 2016 Olympics, she won four gold medals. In 2021, she spoke openly about her mental health. Her story still matters today, because it shows that taking care of your mind is as important as winning.",
  },
  {
    task: "Use these notes to write a paragraph about Pablo Picasso. Tell the events in the order they happened.",
    source:
      "painted Guernica in 1937; born 1881 in Spain; showed talent for drawing as a child; moved to Paris in 1904; helped invent a new style called cubism",
    model:
      "Pablo Picasso was one of the most famous artists of all time. He was born in Spain in 1881. As a child, he showed great talent for drawing. In 1904, he moved to Paris, where he met many artists. There he helped invent a new style called cubism, which shows objects from many sides at once. In 1937, he painted Guernica, a large painting about the horror of war. His art still matters today, because it changed how people think about painting.",
  },
  {
    task: "Use these notes to write a paragraph about Lin Huiyin. Tell the events in the order they happened.",
    source:
      "studied architecture in the United States in the 1920s; born 1904 in China; returned to China and studied old temples and buildings; helped design the Monument to the People's Heroes; also wrote poems",
    model:
      "Lin Huiyin was an architect and poet who helped protect China's old buildings. She was born in China in 1904. In the 1920s, she traveled to the United States to study architecture. After she returned to China, she traveled to many villages to study and record old temples and buildings. Later, she helped design the Monument to the People's Heroes in Beijing. She also wrote poems. Her work still matters today, because her records help people care for historic buildings.",
  },
  {
    task: "Use these notes to write a paragraph about Ernest Shackleton. Tell the events in the order they happened.",
    source:
      "ship Endurance was crushed by ice in 1915; born 1874 in Ireland; set out to cross Antarctica in 1914; sailed a small boat 1,300 kilometers to find help; every member of his crew survived",
    model:
      "Ernest Shackleton was an explorer famous for saving his crew. He was born in Ireland in 1874. In 1914, he set out to cross Antarctica on foot. In 1915, his ship, the Endurance, was trapped and crushed by sea ice. To find help, he sailed a small boat about 1,300 kilometers across stormy seas. In the end, every member of his crew survived. His story still matters today, because it shows the power of leadership and hope.",
  },
  {
    task: "Use these notes to write a paragraph about Jackie Robinson. Tell the events in the order they happened.",
    source:
      "won Rookie of the Year in 1947; born 1919 in Georgia, USA; was a star athlete at university; joined the Brooklyn Dodgers in 1947 as the first Black player in modern Major League Baseball; faced unfair treatment but kept playing",
    model:
      "Jackie Robinson was a baseball player who broke a barrier in sport. He was born in Georgia in 1919. At university, he was a star in several sports. In 1947, he joined the Brooklyn Dodgers and became the first Black player in modern Major League Baseball. Many people treated him unfairly, but he kept playing with skill and calm. That same year, he won the Rookie of the Year award. His courage still matters today, because he opened the door for many athletes who came after him.",
  },
];

/** scriptBioTopics4 are the judged writing topics of grade 4 for a short script and a paragraph of biography. */
export const scriptBioTopics4: readonly TopicDef[] = [
  {
    id: "writing-a-short-script",
    title: t("Writing a Short Script", "写短剧本"),
    summary: t(
      "Write a one-scene script for two or three characters, in script format, with a problem, dialogue that shows who the characters are and stage directions that help the actors.",
      "为两三个人物写一场戏的剧本：用剧本格式，有一个问题，用对话表现人物是什么样的人，用舞台说明帮助演员。",
    ),
    intro: t(
      "Put two friends on a crowded school bus eyeing the same last seat, and let their dialogue and bracketed stage directions carry the whole scene—no narrator needed. That is how a short one-scene script comes alive.",
      "把两个都想抢校车最后一个座位的朋友放进同一场戏里，不用叙述者，只靠台词和括号里的舞台说明就把冲突和性格演活——这就是短剧本的写法。",
    ),
    prerequisites: ["script-format", "writing-a-narrative-paragraph"],
    encompasses: [{ topic: "script-format", weight: 0.3 }],
    xp: 22,
    strand: "writing",
    criteria: ["g4-script-format", "g4-script-conflict", "g4-script-dialogue", "g4-script-directions"].map(criterion),
    knowledgePoints: [
      point(
        "a-scene-with-a-problem",
        t("A Scene with a Problem", "有问题的一场戏"),
        t(
          "A good scene has a **problem**: two characters want different things, or something goes wrong. The scene shows the problem, lets the characters argue or try, and brings it to some end. Write every line in **script format**: *MAYA: (running up the steps) Wait! That seat is mine.*\n\n> **Watch out.** Do not slip back into story narration with quotation marks or *she said*—every line must begin with the speaker's name and a colon.",
          "好的一场戏要有一个**问题**：两个人物想要不同的东西，或者出了什么差错。这场戏展现问题，让人物争论或尝试，最后给出某种结果。每句台词都要用**剧本格式**写：*MAYA: (running up the steps) Wait! That seat is mine.*\n\n> **注意。** 不要写着写着滑回故事写法（加引号或 *she said*）——每行台词都必须以角色名加冒号开头。",
        ),
        writingGenerator(
          t(
            "Write a short script of one scene in English, in script format, with a problem between the characters.",
            "用英语写一场戏的短剧本，使用剧本格式，人物之间要有一个问题。",
          ),
          scriptBank,
          ["g4-script-format", "g4-script-conflict", "g4-script-dialogue"],
          { minWords: 50, maxChars: 2000 },
          checkedPiece(
            "Check every line for script format (SPEAKER:, stage directions in brackets, no quotation marks) and confirm the scene introduces a problem and reaches an ending.",
            "逐行检查剧本格式（角色名加冒号、括号里的舞台说明、不加引号），并确认这场戏提出了冲突且有收尾。",
          ),
        ),
      ),
      point(
        "dialogue-and-directions",
        t("Dialogue and Directions", "对话和舞台说明"),
        t(
          "In a script there is no narrator, so the **dialogue** must show who the characters are: a shy boy says *Um... I don't want to take someone's seat.* **Stage directions** in brackets tell the actors what to do and how to speak: *(quietly, not moving)*, *(smiling for the first time)*.\n\n> **Watch out.** Make your stage directions actable—write what an actor can *show* on stage (*(pacing, holding a card)*), not hidden thoughts no audience could see.",
          "剧本中没有叙述者，所以**对话**必须表现出人物是什么样的人：害羞的男孩会说 *Um... I don't want to take someone's seat.* 括号中的**舞台说明**告诉演员做什么、怎么说：*(quietly, not moving)*、*(smiling for the first time)*。\n\n> **注意。** 舞台说明必须能演出来——写演员能*做*出的动作和语气（如 *(pacing, holding a card)*），不要写观众看不见的内心独白。",
        ),
        writingGenerator(
          t(
            "Write a short script of one scene in English whose dialogue shows who the characters are, with stage directions for the actors.",
            "用英语写一场戏的短剧本，用对话表现人物，并为演员写上舞台说明。",
          ),
          sceneBank,
          ["g4-script-dialogue", "g4-script-directions", "g4-script-format"],
          { minWords: 50, maxChars: 2000 },
          checkedPiece(
            "Read your dialogue aloud to check that each character sounds distinct, and confirm you included bracketed stage directions that tell actors how to move or speak.",
            "把台词念一遍，检查每个角色的语气各有特点，并确认包含了指导演员动作或语气的括号舞台说明。",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-biography-paragraph",
    title: t("Writing About a Life", "写人物生平"),
    summary: t(
      "Write a paragraph from notes about a person who made a difference: who they were, the key events of their life in order, facts from the notes and why their work still matters.",
      "根据笔记写一个段落，介绍一位改变了世界的人：他们是谁，按顺序写出生平大事，事实来自笔记，并说明他们的成就为什么至今仍然重要。",
    ),
    intro: t(
      "A few jotted notes—*born 1867 in Warsaw; discovered radium; won two Nobel Prizes*—become a strong biography paragraph when you open by naming who the person was, weave the facts in time order, and close with why their work still matters.",
      "几条零散笔记——“1867 年生于华沙；发现镭；两获诺贝尔奖”——只要开头点明人物身份、按时间顺序串起事实、结尾说明至今仍重要的原因，就能写成一段扎实的人物生平。",
    ),
    prerequisites: ["writing-a-paragraph", "biography-or-autobiography", "turning-notes-into-sentences"],
    encompasses: [{ topic: "turning-notes-into-sentences", weight: 0.3 }],
    xp: 22,
    strand: "writing",
    criteria: ["g4-bio-person", "g4-bio-order", "g4-bio-facts", "g4-bio-importance"].map(criterion),
    knowledgePoints: [
      point(
        "who-they-were-and-why-they-matter",
        t("Who They Were and Why They Matter", "他们是谁，为什么重要"),
        t(
          "A paragraph of biography opens by saying **who the person was** and what they are known for: *Marie Curie was a scientist known for her discoveries about radioactivity.* It ends by saying **why their work still matters** today. In between, it turns the notes into sentences, keeping every fact as the notes give it.\n\n> **Watch out.** Do not invent dates or achievements that are not in the notes—stick accurately to the facts provided.",
          "人物生平段落开头说明**这个人是谁**、以什么闻名：*Marie Curie was a scientist known for her discoveries about radioactivity.* 结尾说明**他们的成就为什么至今仍然重要**。中间把笔记写成句子，每个事实都和笔记一致。\n\n> **注意。** 不要编造笔记里没有的年份或成就——严格忠实于给出的事实。",
        ),
        writingGenerator(
          t("Use the notes to write a paragraph in English about the person.", "根据笔记，用英语写一个介绍这个人的段落。"),
          bioBank,
          ["g4-bio-person", "g4-bio-facts", "g4-bio-importance"],
          { minWords: 60, maxChars: 2000 },
          checkedPiece(
            "Verify your first sentence introduces who the person was, every date and fact matches the notes accurately, and your final sentence explains why their work still matters.",
            "核对首句交代了人物身份、每个年份和事实都与笔记完全一致，且末句说明了他们的成就为何至今仍重要。",
          ),
        ),
      ),
      point(
        "the-events-of-a-life-in-order",
        t("The Events of a Life in Order", "按顺序写生平大事"),
        t(
          "Notes are not always in order. Before you write, find the **year or age** of each event and put them in time order, starting with the birth. Words such as *as a girl*, *later*, *in 1960* and *two years later* help the reader follow the life from one event to the next.\n\n> **Watch out.** The first note in the prompt is often a later achievement (like winning a prize)—do not copy the notes' scrambled order into your paragraph.",
          "笔记不一定是按顺序排的。动笔之前，找出每件事的**年份或年龄**，按时间顺序排好，从出生开始。*as a girl*、*later*、*in 1960*、*two years later* 这样的词帮助读者从一件事跟到下一件事。\n\n> **注意。** 题目里第一条笔记往往是后来的成就（如获奖）——千万别照搬笔记的乱序来写。",
        ),
        writingGenerator(
          t(
            "Use the notes to write a paragraph in English about the person, telling the events in order.",
            "根据笔记，用英语写一个介绍这个人的段落，按顺序讲述事件。",
          ),
          bioOrderBank,
          ["g4-bio-order", "g4-bio-facts", "g4-bio-person"],
          { minWords: 60, maxChars: 2000 },
          checkedPiece(
            "Scan every year and age in your paragraph from start to finish and confirm they move strictly forward from birth to later achievements.",
            "从头到尾扫一遍段落里的每个年份和年龄，确认它们严格按从出生到后期成就的先后顺序排列。",
          ),
        ),
      ),
    ],
  },
];
