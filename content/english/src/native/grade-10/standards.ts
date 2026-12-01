// Grade 10: the reading that CCSS asks of grades 9 and 10 beyond the first topics of the course (docs/english-
// curriculum.md §16.6): what the words of a seminal U.S. speech do, read in the speakers' own public-domain words
// (RI.9-10.9), and how accounts of one subject in different mediums emphasize different details (RI.9-10.7).

import { type TopicDef, t } from "@ga/content";
import { typed } from "@ga/subject-english";
import { type } from "../grade-5/kit.ts";
import { choose, field, rows, topic } from "../grade-6/kit.ts";

// A line of a speech and its speaker's surname: shown|speaker|wrong|wrong
const speakerLines = rows(`
  "...that government of the people, by the people, for the people, shall not perish from the earth." (1863, at a battlefield cemetery)|Lincoln|Washington|Kennedy
  "With malice toward none, with charity for all, with firmness in the right..." (1865, a second inaugural address)|Lincoln|Roosevelt|Douglass
  "...warn you in the most solemn manner against the baneful effects of the spirit of party." (1796, a farewell address)|Washington|Lincoln|Henry
  "I know not what course others may take; but as for me, give me liberty or give me death!" (1775, to the Virginia Convention)|Henry|Washington|Douglass
  "What, to the American slave, is your 4th of July?" (1852, to an audience in Rochester)|Douglass|Lincoln|Anthony
  "...the only thing we have to fear is fear itself..." (1933, a first inaugural address in the Depression)|Roosevelt|Kennedy|Eisenhower
  "Yesterday, December 7, 1941—a date which will live in infamy..." (1941, to Congress)|Roosevelt|Kennedy|Lincoln
  "...ask not what your country can do for you—ask what you can do for your country." (1961, an inaugural address)|Kennedy|Roosevelt|Eisenhower
  "...we must guard against the acquisition of unwarranted influence ... by the military-industrial complex." (1961, a farewell address)|Eisenhower|Kennedy|Roosevelt
  "It was we, the people; not we, the white male citizens ... but we, the whole people, who formed the Union." (1873, after her arrest for voting)|Anthony|Douglass|Lincoln
  "A house divided against itself cannot stand." (1858, accepting a nomination for the Senate in Illinois)|Lincoln|Douglass|Washington
  "We are all Republicans, we are all Federalists." (1801, a first inaugural address after a bitter election)|Jefferson|Washington|Adams
  "...we look forward to a world founded upon four essential human freedoms." (1941, an annual message to Congress)|Roosevelt|Kennedy|Lincoln
  "...we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe, to assure the survival and the success of liberty." (1961, an inaugural address)|Kennedy|Eisenhower|Roosevelt
  "Mr. Gorbachev, tear down this wall!" (1987, at the Brandenburg Gate in Berlin)|Reagan|Kennedy|Eisenhower
  "Let us have faith that right makes might..." (1860, at Cooper Union in New York before his nomination)|Lincoln|Douglass|Jefferson
  "Fondly do we hope—fervently do we pray—that this mighty scourge of war may speedily pass away." (1865, a second inaugural address)|Lincoln|Roosevelt|Washington
  "It is not the critic who counts ... The credit belongs to the man who is actually in the arena..." (1910, a speech at the Sorbonne in Paris)|Roosevelt|Wilson|Kennedy
  "The world must be made safe for democracy." (1917, asking Congress to declare war)|Wilson|Roosevelt|Lincoln
  "Ich bin ein Berliner." (1963, to a crowd in West Berlin)|Kennedy|Reagan|Eisenhower
`);

const speech = topic("reading", {
  id: "reading-a-seminal-us-speech",
  title: ["Reading a Seminal U.S. Speech", "阅读美国历史上的重要演讲"],
  summary: [
    "Read a speech that shaped the United States in its speaker's own words, and say what a passage does: the idea it advances, the audience it answers and the rhetoric it uses.",
    "用演讲者自己的原话阅读一篇塑造了美国的演讲，说出一段话起什么作用：它推进了什么观点，回应了哪些听众，用了什么修辞。",
  ],
  intro: [
    "In March 1865, with the Civil War nearly won, Abraham Lincoln could have celebrated. Instead his second inaugural address said that both sides prayed to the same God, and asked the victors to act *with malice toward none*. Speeches like this one are **seminal**: later speakers quote them, and they changed what the country argued about. Reading one well means asking of each passage what it does, for whom, and how.",
    "1865 年 3 月，内战胜利在望，亚伯拉罕·林肯本可以庆祝。可他的第二次就职演说却说，交战双方向同一位上帝祈祷，并请胜利者 *with malice toward none*（不对任何人怀有恶意）。这样的演讲是**开创性的**：后来的演讲者引用它们，它们也改变了这个国家争论的问题。读好这样的演讲，就要问每一段：它做了什么，为了谁，怎样做到的。",
  ],
  after: ["rhetorical-devices"],
  points: [
    choose(
      "what-the-passage-does",
      ["What the Passage Does", "这段话起什么作用"],
      [
        "Read a passage of a speech against its **moment**: who is speaking, to whom, and what has just happened. Then say what the passage **does**: it may state the purpose of a struggle, answer an objection, shame a listener, rally a frightened nation or turn from blame to healing. Name the device that does the work, such as a contrast, a repetition or a reversal of words, and what it adds.\n\n> **Watch out.** A passage often does the opposite of what a hasty reader expects: Lincoln in victory blames both sides, and Douglass on a holiday of freedom mourns.",
        "把演讲中的一段话放回它的**时刻**去读：谁在讲，讲给谁听，刚刚发生了什么。然后说出这段话**做了什么**：它可能说明一场斗争的目的，回答一种反对意见，让听众羞愧，鼓舞恐慌的国民，或者从追究责任转向治愈创伤。说出起作用的修辞手法，比如对比、重复或词语的颠倒，以及它增添了什么。\n\n> **注意。** 一段话常常做的正是匆忙的读者想不到的事：胜利中的林肯把责任归于双方，自由节日里的道格拉斯却在哀悼。",
      ],
      ["What does this passage of the speech do?", "演讲中的这段话起什么作用？"],
      `
      Lincoln, 1865, as the North nears victory in the Civil War: "Both read the same Bible and pray to the same God, and each invokes His aid against the other."|It refuses to cast the South alone as wicked, showing that both sides share one faith and one guilt.|It claims that God is on the side of the North alone.|It announces how the South will be punished after the war.
      Lincoln, 1865, closing the same speech: "With malice toward none, with charity for all ... to bind up the nation's wounds..."|It turns from blame to healing, asking the winners to rebuild the nation without revenge.|It demands that the defeated states pay for the cost of the war.|It celebrates the battles the Union army has won.
      Lincoln, 1863, at a cemetery for soldiers: "We can not dedicate—we can not consecrate—we can not hallow—this ground. The brave men, living and dead, who struggled here, have consecrated it..."|It honors the soldiers by saying that their deeds, not the speakers' words, made the ground sacred.|It says that the ceremony has made the ground sacred.|It complains that the soldiers died for nothing.
      Lincoln, 1863, ending the same speech: "...that government of the people, by the people, for the people, shall not perish from the earth."|It names the war's purpose as saving government by the people, a cause larger than one battle.|It promises that the government will soon end the war.|It lists the three branches of the government.
      Washington, 1796, leaving the presidency: he warns "in the most solemn manner against the baneful effects of the spirit of party."|It warns that loyalty to political parties could divide the young nation.|It urges every citizen to join a political party.|It asks the people to elect him for a third term.
      Patrick Henry, 1775, as Virginia debates resisting Britain: "I know not what course others may take; but as for me, give me liberty or give me death!"|It ends with a stark choice that makes resistance a matter of life and death.|It asks the convention to make peace with Britain.|It admits that he does not know what to do.
      Douglass, 1852, invited to speak on Independence Day: "What, to the American slave, is your 4th of July? I answer: a day that reveals to him ... the gross injustice and cruelty to which he is the constant victim."|It turns a holiday of freedom into evidence of the nation's hypocrisy, since the enslaved are not free.|It celebrates the holiday as a day of freedom for all Americans.|It asks for the holiday to be moved to another date.
      Douglass, 1852, in the same speech: "This Fourth of July is yours, not mine. You may rejoice, I must mourn."|Its contrast of "yours" and "mine" shows how the nation's freedom shuts him and the enslaved out.|It invites the audience to mourn the soldiers of the Revolution.|It thanks the audience for sharing their holiday with him.
      Franklin Roosevelt, 1933, in the depths of the Depression: "...the only thing we have to fear is fear itself—nameless, unreasoning, unjustified terror which paralyzes needed efforts..."|It names panic as the real danger, to rally a frightened nation to act.|It admits that the nation has good reason to be afraid.|It blames the people for causing the Depression.
      Franklin Roosevelt, 1941, to Congress the day after Pearl Harbor: "Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked..."|It frames the attack as a deliberate betrayal that history will condemn, preparing Congress to declare war.|It says that the attack was an accident that should be forgiven.|It asks Congress to stay out of the war.
      Kennedy, 1961, at his inauguration: "...ask not what your country can do for you—ask what you can do for your country."|Its reversal of the same words calls citizens to serve the nation rather than expect from it.|It promises citizens new services from the government.|It warns other nations not to ask the United States for help.
      Susan B. Anthony, 1873, after her arrest for voting: "It was we, the people; not we, the white male citizens ... but we, the whole people, who formed the Union."|It reads the Constitution's own words to argue that women are among the people it serves.|It argues that the Constitution should be thrown out.|It agrees that only male citizens formed the Union.
      Lincoln, 1858, accepting his party's nomination for the Senate: "A house divided against itself cannot stand."|It warns that the nation cannot stay half slave and half free, but must become all one or all the other.|It praises the nation for being divided into free and slave states.|It describes a house in Illinois that has fallen down.
      Jefferson, 1801, after a bitter election: "We are all Republicans, we are all Federalists."|It reaches out to the losing side, asking the parties to see what unites them.|It announces that the Federalist party has been banned.|It says that he belongs to neither party.
      Washington, 1796, leaving office: "It is our true policy to steer clear of permanent alliances with any portion of the foreign world..."|It advises the young nation to stay free of lasting ties to foreign powers.|It urges the nation to join a permanent alliance with France.|It asks the people to declare war on Britain.
      Theodore Roosevelt, 1910: "The credit belongs to the man who is actually in the arena, whose face is marred by dust and sweat and blood..."|It honors those who act and risk failure above critics who only watch.|It praises the critics who point out others' mistakes.|It describes a real sporting contest he watched.
      Wilson, 1917, asking Congress to declare war: "The world must be made safe for democracy."|It gives the war a higher purpose than revenge or gain: defending free government.|It says that America will conquer other nations.|It argues that the United States should stay out of the war.
      Franklin Roosevelt, 1941, on the eve of war: freedom of speech and of worship, freedom from want and from fear, "everywhere in the world."|It widens America's purpose into four freedoms meant for every people, not only its own.|It promises these freedoms to Americans alone.|It lists four new taxes to pay for the war.
      Kennedy, 1963, in divided Berlin: "All free men, wherever they may live, are citizens of Berlin, and therefore, as a free man, I take pride in the words 'Ich bin ein Berliner.'"|It stands with the people of a city walled in by a dictatorship, promising them America's support.|It announces that he is moving to Berlin.|It asks the people of Berlin to accept the wall.
      Reagan, 1987, at the Brandenburg Gate: "Mr. Gorbachev, tear down this wall!"|It turns from description to a direct challenge to the Soviet leader to prove his openness.|It thanks the Soviet leader for building the wall.|It asks the people of Berlin to build a higher wall.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Put the passage back in its moment, *${shown.slice(0, 60)}…*: who was listening, and what did they expect to hear?`,
        `${right}\n\n**检验。** 把这段话放回它的时刻：当时谁在听，他们期待听到什么？`,
      ],
      [
        ["*{wrong}* says the opposite of what the passage does.", "*{wrong}* 说的正与这段话的作用相反。"],
        ["*{wrong}* is not what the words of the passage say.", "*{wrong}* 不是这段话的字面所说。"],
      ],
    ),
    type(
      "naming-the-speaker",
      ["Naming the Speaker", "说出演讲者"],
      [
        "Some lines of American speeches are quoted so often that knowing their speakers is part of reading the country's arguments: **Washington** leaving office in 1796, **Henry** before the Revolution, **Jefferson** after the bitter election of 1800, **Douglass** on the Fourth of July in 1852, **Lincoln** at Gettysburg and in his second inaugural, **Anthony** on women's votes, **Theodore Roosevelt** on the man in the arena in 1910, **Wilson** asking for war in 1917, **Franklin Roosevelt** in the Depression and in war, **Eisenhower** and **Kennedy** in 1961, and **Reagan** in Berlin in 1987. The date and the occasion are the best clues.\n\n> **Watch out.** Two presidents gave famous speeches in 1961, Eisenhower's farewell and Kennedy's inaugural: the occasion tells them apart.",
        "有些美国演讲的句子被引用得太多了，知道是谁说的，就成了读懂这个国家各种争论的一部分：1796 年离任的**华盛顿**，革命前夕的**亨利**，1800 年激烈选举之后的**杰斐逊**，1852 年国庆日的**道格拉斯**，在葛底斯堡和第二次就职演说中的**林肯**，为妇女投票权发言的**安东尼**，1910 年谈“竞技场中的人”的**西奥多·罗斯福**，1917 年请求宣战的**威尔逊**，大萧条和战争中的**富兰克林·罗斯福**，1961 年的**艾森豪威尔**和**肯尼迪**，以及 1987 年在柏林的**里根**。年份和场合是最好的线索。\n\n> **注意。** 1961 年有两位总统发表了著名演讲，艾森豪威尔的告别演说和肯尼迪的就职演说：场合能把它们区分开。",
      ],
      ["Type the surname of the person who spoke these words.", "键入说出这些话的人的姓。"],
      speakerLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** The year and the occasion in *${shown.slice(-60)}* point to ${right}.`,
        `${right}\n\n**检验。** 括号里的年份和场合指向 ${right}。`,
      ],
      (wrong, right) =>
        t(
          `*${wrong}* did not say these words: they are ${right}'s, as the year and the occasion show.`,
          `这些话不是 *${wrong}* 说的，而是 ${right} 说的，年份和场合就能说明。`,
        ),
    ),
  ],
});

// A detail an account dwells on and the medium that shows it best: shown|medium|wrong|wrong
const mediumLines = rows(`
  The account lets you hear the crack in an old soldier's voice as he remembers the day the war ended.|audio|print|photograph
  The account sets out the dates, figures and sources of a famine in footnotes you can check one by one.|print|video|audio
  The account shows the flood rising over a street in moving pictures, with the sound of the water.|video|print|photograph
  The account is one frozen moment: a girl's face as soldiers block the school door.|photograph|audio|print
  The account quotes a scientist's letters at length and explains her reasoning in long paragraphs.|print|photograph|video
  The account plays the crowd's roar as the runner crosses the line, with no pictures at all.|audio|video|print
  The account shows the rocket lifting off in slow motion, then cuts to the faces in the control room.|video|audio|photograph
  The account is a single picture of a mother and her children, taken in a camp in the Depression.|photograph|video|print
  The account reads aloud a pilot's last radio messages, with the static and his calm voice.|audio|photograph|print
  The account prints the full text of a treaty with notes explaining each article.|print|audio|video
  The account follows a family across a border in moving pictures, with their own voices.|video|print|photograph
  The account is one picture of a sailor kissing a nurse in a crowded square on the day the war ended.|photograph|audio|video
  The account gives a historian's long argument about the causes of a revolution, with sources listed.|print|photograph|audio
  The account plays the sirens and the radio announcer describing the city as the bombs fall.|audio|photograph|print
  The account shows a wall being torn down by a cheering crowd, filmed through the night.|video|audio|print
  The account is a single picture of a firefighter carrying a child from a burning building.|photograph|print|audio
  The account lets you hear a famous singer's first recording, scratches and all.|audio|video|print
  The account sets out a city's budget line by line in tables you can study and compare.|print|video|photograph
  The account shows a glacier collapsing into the sea, filmed from a boat, with the roar of the ice.|video|photograph|print
  The account is one frozen moment: a man standing alone in front of a line of tanks.|photograph|audio|print
`);

const mediums = topic("reading", {
  id: "a-text-in-two-mediums",
  title: ["One Subject in Two Mediums", "两种媒介中的同一题材"],
  summary: [
    "Compare accounts of one subject told in different mediums, such as a life in a book and in a documentary, and say which details each account emphasizes.",
    "比较用不同媒介讲述的同一题材，比如书里和纪录片里的同一段人生，说出每种讲述强调了哪些细节。",
  ],
  intro: [
    "A biography of Amelia Earhart can quote her letters and her flight plans; a newsreel of her shows her grin, her plane and the crowds. Both tell the truth, but each **medium** makes some details loud and leaves others out. To understand a subject fully, you compare the accounts and ask what each one **emphasizes**.",
    "一本阿梅莉亚·埃尔哈特的传记可以引用她的信和飞行计划；一段关于她的新闻纪录片则拍下她的笑容、她的飞机和人群。两者都是真实的，可每种**媒介**都让某些细节突出，又把另一些略去。要全面了解一个题材，就要比较这些讲述，问每一种**强调**了什么。",
  ],
  after: ["print-or-video-or-audio", "a-subject-in-two-mediums"],
  points: [
    choose(
      "what-each-account-emphasizes",
      ["What Each Account Emphasizes", "每种讲述强调了什么"],
      [
        "A **print** account can hold dates, figures, quotations from letters and long chains of reasoning, and the reader can stop to check them. A **video** account shows faces, movement and places, and sets a pace and a mood with music and cutting. An **audio** account carries voices, their pauses and their feeling. A **photograph** freezes one moment and makes us look hard at it. Compare two accounts by naming what each one dwells on and what it leaves out.\n\n> **Watch out.** Keep each detail with the account that shows it: a slip that swaps the two accounts is the commonest mistake.",
        "**文字**讲述能容纳日期、数字、书信引文和长长的推理，读者可以停下来核对。**视频**讲述呈现面孔、动作和地点，用音乐和剪辑定下节奏和气氛。**音频**讲述传达声音、停顿和其中的感情。**照片**定格一个瞬间，让我们仔细端详。比较两种讲述时，要说出每一种着力表现什么、略去了什么。\n\n> **注意。** 每个细节要配对展现它的那种讲述：最常见的错误是把两种讲述弄反。",
      ],
      ["Which details does each account emphasize?", "每种讲述强调了哪些细节？"],
      `
      ACCOUNT A: A printed biography of Amelia Earhart. ACCOUNT B: A newsreel from 1932 about her flight across the Atlantic.|A dwells on her letters, plans and doubts; B on her grin, her plane and the cheering crowds.|A dwells on the cheering crowds; B on her letters and private doubts.|Both dwell only on the technical details of her plane's engine.
      ACCOUNT A: A newspaper's front page the morning after the first moon landing. ACCOUNT B: The live television broadcast of the landing.|A gives the facts, times and reactions in print; B gives the grainy picture and Armstrong's words as they happened.|A gives the moment live as it happened; B gives a printed summary the next morning.|Both give only the cost of the space program.
      ACCOUNT A: A radio report from inside a hurricane. ACCOUNT B: A photo essay printed after the storm.|A carries the howling wind and the reporter's shouted words; B shows the stillness of wrecked homes afterward.|A shows the wrecked homes; B carries the howling wind.|Both explain how hurricanes form over warm water.
      ACCOUNT A: An encyclopedia entry on Marie Curie. ACCOUNT B: A podcast in which a historian talks about her life.|A gives dates, discoveries and prizes in order; B dwells on her struggles and character through a historian's voice and stories.|A dwells on her struggles through a historian's voice; B lists dates and prizes.|Both are made only of photographs of her laboratory.
      ACCOUNT A: A survivor's memoir of the sinking of the Titanic. ACCOUNT B: A documentary with computer animation of the ship breaking apart.|A dwells on one person's fear and memories in the lifeboat; B shows how the ship broke and sank, step by step.|A shows the ship breaking in animation; B tells one person's memories.|Both list the names of every passenger.
      ACCOUNT A: Helen Keller's autobiography. ACCOUNT B: A film about her childhood.|A gives her own thoughts about learning words; B shows the struggle at the water pump with actors, movement and sound.|A shows the struggle at the pump with actors; B gives her own thoughts in her own words.|Both are told by her teacher alone.
      ACCOUNT A: A newspaper report of a civil rights march in 1965. ACCOUNT B: A photograph of marchers crossing a bridge.|A gives the numbers, the route and the officials' statements; B makes us look at the faces and the line of police ahead.|A shows the marchers' faces; B gives the numbers and statements.|Both explain the laws that were passed years later.
      ACCOUNT A: A newspaper report of Jesse Owens's wins at the 1936 Olympics. ACCOUNT B: Film footage of his races.|A gives his times, his medals and the political setting of the Games; B shows his speed and form as he runs.|A shows his speed and form; B gives his times and the political setting.|Both dwell on the design of the stadium.
      ACCOUNT A: The Wright brothers' diaries. ACCOUNT B: A museum exhibit with their first airplane hung overhead.|A gives their daily trials, failures and figures; B lets visitors see the real size and frailty of the machine.|A lets visitors see the machine's size; B gives their daily failures.|Both dwell on the brothers' bicycle shop.
      ACCOUNT A: A scientific report on a volcano's eruption. ACCOUNT B: An eyewitness's phone video of the eruption.|A gives measurements, causes and the danger zone; B gives the noise, the ash cloud and the panic of being there.|A gives the panic of being there; B gives measurements and causes.|Both dwell on the history of the town below the volcano.
      ACCOUNT A: A printed timeline of a city's history. ACCOUNT B: An audio walking tour of the old town.|A sets out events and dates in order; B ties stories to the places the listener is standing in.|A ties stories to places as you walk; B sets out the dates in order.|Both are made of photographs of the city today.
      ACCOUNT A: A long printed biography of Abraham Lincoln. ACCOUNT B: A short documentary built from old photographs and actors reading his words.|A can weigh his decisions with evidence and argument; B dwells on his face, his voice as an actor imagines it and the mood of the war.|A dwells on his face and the mood of the war; B weighs his decisions with evidence.|Both dwell only on his childhood in Kentucky.
      ACCOUNT A: A printed history of the 1906 San Francisco earthquake. ACCOUNT B: A set of photographs taken in the burning city that week.|A explains causes, numbers of dead and the rebuilding; B shows the ruined streets and the faces of the homeless.|A shows ruined streets and faces; B explains causes and numbers.|Both dwell only on the history of the city's founding.
      ACCOUNT A: Frederick Douglass's written autobiography. ACCOUNT B: An actor's audio recording of his speeches.|A gives his own account of slavery and escape in detail; B gives the power and rhythm of his voice as an orator.|A gives the rhythm of his voice; B gives his written account in detail.|Both dwell only on the cost of his travels.
      ACCOUNT A: A newspaper report of a championship chess match. ACCOUNT B: A video of the final game with commentary.|A gives the moves, the result and the players' words afterward; B shows the tension at the board and the commentators' excitement.|A shows the tension at the board; B gives only the final score.|Both dwell only on the history of chess.
      ACCOUNT A: A scientist's published paper on a new vaccine. ACCOUNT B: A television interview with a family whose child was saved by it.|A gives the trials, numbers and methods; B gives the human relief and gratitude.|A gives the family's feelings; B gives the methods and numbers.|Both dwell only on the price of the vaccine.
      ACCOUNT A: A diary kept by a young girl during a war. ACCOUNT B: A museum exhibit with the room where she hid.|A gives her private thoughts, hopes and fears day by day; B lets visitors see how small and closed in the hiding place was.|A shows the size of the room; B gives her private thoughts.|Both dwell only on the battles of the war.
      ACCOUNT A: A printed report on a famous mountain climb. ACCOUNT B: A helmet-camera video from the summit.|A gives the route, the dates and the planning; B gives the thin air, the wind and the climbers' gasps at the top.|A gives the wind and gasps; B gives the route and planning.|Both dwell only on the cost of the gear.
      ACCOUNT A: A news article on the opening of a new bridge. ACCOUNT B: A drone video flying along it on opening day.|A gives its cost, length and the officials' speeches; B shows its scale and the crowds crossing it.|A shows the bridge from the air; B gives its cost and the speeches.|Both dwell only on the river's fish.
      ACCOUNT A: A biography of Mozart in print. ACCOUNT B: A recording of his last symphony.|A tells his life, letters and struggles; B lets listeners hear the music itself.|A lets readers hear the music; B tells his life story.|Both dwell only on the history of Vienna's streets.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Ask what each medium in *${shown.slice(0, 60)}…* can do that the other cannot: hold facts to check, show movement, carry a voice or freeze a moment.`,
        `${right}\n\n**检验。** 问一问两种媒介各自能做到什么而另一种做不到：容纳可核对的事实、呈现动作、传达声音，还是定格瞬间。`,
      ],
      [
        ["*{wrong}* swaps what the two accounts emphasize.", "*{wrong}* 把两种讲述强调的东西弄反了。"],
        ["*{wrong}* names details neither account dwells on.", "*{wrong}* 说的是两种讲述都没有着重表现的细节。"],
      ],
    ),
    type(
      "naming-the-medium",
      ["Naming the Medium", "说出媒介"],
      [
        "Each medium is best at some details: **print** at figures, sources and reasoning a reader can check; **video** at movement, faces and pace; **audio** at voices and sounds; a **photograph** at one moment held still.\n\n> **Watch out.** Video has sound too: choose audio only when the account has sound and no pictures.",
        "每种媒介都最擅长某些细节：**print**（文字）擅长读者可以核对的数字、出处和推理；**video**（视频）擅长动作、面孔和节奏；**audio**（音频）擅长声音；**photograph**（照片）擅长一个定格的瞬间。\n\n> **注意。** 视频也有声音：只有当讲述有声音却没有画面时，才选 audio。",
      ],
      [
        "Type the medium that shows this detail best: print, video, audio or photograph.",
        "键入最能展现这个细节的媒介：print、video、audio 或 photograph。",
      ],
      mediumLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** *${shown}* needs what ${right} does best.`,
        `${right}\n\n**检验。** 这个细节需要的正是 ${right} 最擅长的东西。`,
      ],
      (wrong, right) => t(`*${wrong}* cannot show this detail as well as ${right} can.`, `*${wrong}* 展现这个细节不如 ${right}。`),
    ),
  ],
});

/** standards10 are the topics of the reading standards of grades 9 and 10 that the grade 10 course lacked. */
export const standards10: readonly TopicDef[] = [speech, mediums];
