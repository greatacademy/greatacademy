// Exam words of actions: the verbs of thinking, teaching and choosing, and of holding, placing and stopping, which the
// test subjects use and no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New General
// Service List; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const minds = vocabularyTopic({
  id: "exam-words-actions-1",
  title: t("Exam Words: Actions, 1", "考试词汇：行为（一）"),
  summary: t(
    "Thinking, teaching and choosing: associate, characterize, underlie, specialize, educate, appoint, counsel, prompt and complicate.",
    "思考、教育与选择：联系、以……为特征、构成……的基础、专攻、教育、任命、辅导、促使和使复杂化。",
  ),
  intro: t(
    "Some verbs are about minds and choices. We **associate** summer with holidays, and hot summers **characterize** a region. A simple idea can **underlie** a painting. A doctor may **specialize** in the heart, and schools **educate** children. A president **appoints** a minister, a teacher **counsels** a worried student, rain can **prompt** a town to act, and bad weather can **complicate** a rescue.",
    "有些动词与思考和选择有关。我们把夏天和假期 **associate**（联系）在一起，炎热的夏季 **characterize**（是……的特征）一个地区。一个简单的想法可以 **underlie**（构成……的基础）一幅画。医生可能 **specialize**（专攻）心脏，学校 **educate**（教育）孩子。总统 **appoint**（任命）部长，老师 **counsel**（辅导）焦虑的学生，大雨会 **prompt**（促使）小镇采取行动，坏天气会 **complicate**（使复杂化）救援。",
  ),
  prerequisites: ["b2-words-thinking-verbs", "b2-words-formal-verbs"],
  words: [
    word(
      "associate associates associated",
      "to connect one thing with another in your mind",
      "把……联系起来；联想",
      "Most people {associate} summer with holidays.|educate appoint | Smoking is {associated} with heart disease.|appointed prompted | I always {associate} this song with my first school.|appoint counsel",
      "educate appoint",
    ),
    word(
      "characterize characterizes characterized",
      "to be a typical feature of something; to describe what something is like",
      "以……为特征；描述",
      "Hot summers and cold winters {characterize} this region.|appoint counsel | The writer {characterizes} the city as noisy but friendly.|appoints educates | The 1960s were {characterized} by new kinds of music.|appointed prompted",
      "appoint counsel",
    ),
    word(
      "underlie underlies underlying",
      "to be the real cause or idea behind something",
      "构成……的基础；是……的根本原因",
      "Poverty and poor schools often {underlie} crime.|appoint educate | What is the {underlying} cause of the problem?|appointing prompting | A simple idea {underlies} all of her paintings.|appoints counsels",
      "appoint educate",
    ),
    word(
      "specialize specializes specialized",
      "to study or work mostly in one area",
      "专门从事；专攻",
      "She plans to {specialize} in heart medicine.|associate appoint | This shop {specializes} in old maps.|appoints prompts | You need {specialized} tools to repair this watch.|appointed prompted",
      "associate appoint",
    ),
    word(
      "educate educates",
      "to teach someone, often at a school or university; to give people information about something",
      "教育；培养",
      "Schools {educate} children in many subjects.|appoint prompt | The campaign aims to {educate} people about healthy eating.|appoint underlie | The museum {educates} visitors about the history of the town.|appoints underlies",
      "appoint prompt",
    ),
    word(
      "appoint appoints appointed",
      "to choose someone officially for a job",
      "任命；委派",
      "The school has {appointed} a new head teacher.|associated characterized | The president will {appoint} a new minister next week.|underlie associate | She was {appointed} captain of the team.|associated specialized",
      "associate underlie",
    ),
    word(
      "counsel counsels",
      "to give someone advice, often about personal problems",
      "劝告；辅导",
      "Teachers {counsel} students who are worried about exams.|underlie characterize | Doctors {counsel} patients to eat less salt.|underlie specialize | She {counsels} young people who have lost a parent.|underlies characterizes",
      "underlie characterize",
    ),
    word(
      "prompt prompts prompted",
      "to cause someone to do something; to remind someone what to say",
      "促使；提示",
      "The heavy rain {prompted} the town to build a new wall by the river.|characterized specialized | What {prompted} you to study biology?|characterized associated | If the actor forgets his lines, someone will {prompt} him.|underlie characterize",
      "characterize specialize",
    ),
    word(
      "complicate complicates",
      "to make something more difficult",
      "使复杂化",
      "Bad weather may {complicate} the rescue.|educate counsel | Don't {complicate} things; just tell the truth.|specialize associate | The new rule {complicates} the job of the nurses.|counsels educates",
      "educate counsel",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Look at the little word after the gap: *associate* A *with* B, *specialize in*, *characterized by*, *appointed* captain, *prompt* someone *to* do it.",
        "看空格后的小词：*associate* A *with* B、*specialize in*、*characterized by*、*appointed* captain、*prompt* someone *to* do it。",
      ),
      meaning: t(
        "*Underlie* is to be the hidden cause; *counsel* is to advise; *appoint* is to choose for a job; *complicate* is to make harder.",
        "*underlie* 是作为深层原因；*counsel* 是给建议；*appoint* 是任命；*complicate* 是使更难。",
      ),
      spell: t(
        "*Characterize* starts with *ch* said as k; *specialize* has *-cial-*; *appoint* has double p; *underlie* becomes *underlying*.",
        "*characterize* 开头的 *ch* 读 k；*specialize* 中有 *-cial-*；*appoint* 有两个 p；*underlie* 变为 *underlying*。",
      ),
    },
    notes: `
      associate|summer and holidays;smoking and heart disease;a song and a school|to associate is to connect in your mind; to separate is to keep apart|associate 是联系；separate 是分开|educate=*educate summer with holidays* isn't English=educate 是教育;appoint/appointed=to appoint is to choose for a job, not to connect two ideas=appoint 是任命;prompted=*prompted with heart disease* is not said in English=prompt 是促使;counsel=*counsel this song with my school* doesn't work in English=counsel 是辅导|associate A with B · associated with|*associate*: double s, and *-ciate* said as shee · ate|*associate* 有两个 s
      characterize|summers and winters of a region;a writer describing a city;music in the 1960s|to characterize is to be typical of or to describe; to change is to make different|characterize 是以……为特征、描述；change 是改变|appoint/appoints/appointed=to appoint is to choose for a job, and weather can't choose=appoint 是任命;counsel=*winters counsel this region* isn't English=counsel 是辅导;educates=*educates the city as noisy* is not said in English=educate 是教育;prompted=*prompted by new kinds of music* would mean caused, not typical of=prompt 是促使|characterized by · characterize as|*characterize* starts with *ch* said as k|*characterize* 开头 *ch* 读 k
      underlie|poverty and crime;the cause of a problem;a simple idea in paintings|to underlie is to be the hidden cause or idea; to follow is to come after|underlie 是构成……的基础；follow 是跟随|appoint/appointing/appoints=to appoint is to choose someone for a job, not to cause crime=appoint 是任命;educate=*poverty educates crime* isn't English=educate 是教育;prompting=*the prompting cause* is not said in English=prompt 是促使;counsels=*an idea counsels her paintings* doesn't work in English=counsel 是辅导|the underlying cause · underlie all|*underlie* becomes *underlying*: ie changes to y|*underlie* 变 *underlying*，ie 变 y
      specialize|heart medicine;a shop of old maps;watch repair tools|to specialize is to work mostly in one area; to generalize is to cover many|specialize 是专攻；generalize 是泛化|associate=*associate in heart medicine* isn't English=associate 是联系;appoint/appoints/appointed=to appoint is to choose for a job, and a shop can't appoint in maps=appoint 是任命;prompts/prompted=*prompted tools* is not said in English=prompt 是促使|specialize in · specialized tools|*specialize* has *-cial-*: SPESH · uh · lize|*specialize* 中有 *-cial-*
      educate|schools and children;healthy eating;a town museum|to educate is to teach or inform; to entertain is to give fun|educate 是教育；entertain 是娱乐|appoint/appoints=to appoint is to choose for a job, not to teach subjects=appoint 是任命;prompt=*prompt children in many subjects* isn't English=prompt 是促使;underlie/underlies=to underlie is to be the hidden cause, not to teach people=underlie 是构成……的基础|educate people about · educate children|*educate*: ED · yoo · kate|*educate* 读 ED · yoo · kate
      appoint|a head teacher;a minister;a team captain|to appoint is to choose officially; to dismiss is to remove from a job|appoint 是任命；dismiss 是解雇|associated=*associated a new head teacher* isn't English=associate 是联系;characterized=*characterized a new head teacher* isn't choosing=characterize 是描述;underlie=*underlie a new minister* is not said in English=underlie 是构成……的基础;associate=*associate a new minister next week* isn't choosing one=associate 是联系;specialized=*was specialized captain* doesn't work in English=specialize 是专攻|appoint someone · appointed captain|*appoint* has double p|*appoint* 有两个 p
      counsel|worried students;patients and salt;young people who lost a parent|to counsel is to advise; to ignore is to pay no attention|counsel 是辅导、劝告；ignore 是忽视|underlie/underlies=to underlie is to be a hidden cause, not to give advice=underlie 是构成……的基础;characterize/characterizes=to characterize is to describe, not to help worried people=characterize 是描述;specialize=*specialize patients to eat less salt* isn't English=specialize 是专攻|counsel students · counsel someone to|*counsel* ends in *-sel*, unlike *council*|*counsel* 以 *-sel* 结尾，不同于 *council*
      prompt|a town building a wall;choosing biology;an actor's lines|to prompt is to cause or to remind; to prevent is to stop|prompt 是促使、提示；prevent 是阻止|characterized/characterize=*characterized the town to build* isn't English=characterize 是描述;specialized/specialize=*specialized the town to build* is not said in English=specialize 是专攻;associated=*what associated you to study* doesn't work in English=associate 是联系;underlie=*someone will underlie him* isn't a phrase English uses=underlie 是构成……的基础|prompt someone to · what prompted you|*prompt* has *mpt*: the p is light|*prompt* 中有 *mpt*
      complicate|a rescue;telling the truth;nurses' work|to complicate is to make harder; to simplify is to make easier|complicate 是使复杂化；simplify 是简化|educate/educates=to educate is to teach, and weather can't teach a rescue=educate 是教育;counsel/counsels=to counsel is to advise, and a rule doesn't advise a job=counsel 是辅导;specialize=*don't specialize things* isn't English=specialize 是专攻;associate=*don't associate things* isn't about making things harder=associate 是联系|complicate things · complicate matters|*complicate* comes before *complicated*|*complicate* 是 *complicated* 的动词形式
    `,
  },
});

const hands = vocabularyTopic({
  id: "exam-words-actions-2",
  title: t("Exam Words: Actions, 2", "考试词汇：行为（二）"),
  summary: t(
    "Holding, placing and stopping: possess, bind, capture, insure, situate, frame, rid, counter and pause.",
    "持有、放置与停止：拥有、捆绑、捕获、给……上保险、使位于、装框、摆脱、反驳和暂停。",
  ),
  intro: t(
    "Some verbs are about having and keeping. We **possess** what we own, **bind** sticks together, and **capture** an animal, or a moment in a photo. We **insure** a bike against theft. A hotel is **situated** by the sea, and we **frame** a picture. We get **rid** of what we don't want, **counter** an argument, and **pause** for a short rest.",
    "有些动词与拥有和保管有关。我们 **possess**（拥有）自己的东西，把树枝 **bind**（捆绑）在一起，**capture**（捕获）一只动物，或在照片中捕捉一个瞬间。我们给自行车 **insure**（上保险）以防被盗。酒店 **situated**（坐落）在海边，我们给画 **frame**（装框）。我们摆脱（get **rid** of）不想要的东西，**counter**（反驳）一个观点，**pause**（暂停）休息片刻。",
  ),
  prerequisites: ["exam-words-actions-1"],
  words: [
    word(
      "possess possesses",
      "to have or own something",
      "拥有；具有",
      "He {possesses} a rare collection of old coins.|pauses binds | Few people {possess} the skills to fly a plane.|counter pause | Some animals {possess} amazing senses.|situate pause",
      "pause bind",
    ),
    word(
      "bind binds binding",
      "to tie or hold things together; to make someone keep a promise or follow a rule",
      "捆绑；使结合；约束",
      "Use string to {bind} the sticks together.|possess capture | Eggs help to {bind} the flour and sugar in a cake.|insure counter | The contract is {binding}, so both sides must follow it.|possessing capturing",
      "possess capture",
    ),
    word(
      "capture captures captured",
      "to catch a person or animal; to show something well in a picture or in words",
      "捕获；捕捉；表现",
      "Scientists {captured} the bird to put a ring on its leg.|paused situated | The photo {captures} the beauty of the mountains.|insures pauses | Trees {capture} carbon from the air.|insure situate",
      "pause situate",
    ),
    word(
      "insure insures",
      "to pay a company so that it will pay you if something is lost, damaged or stolen",
      "给……上保险",
      "You should {insure} your bike against theft.|possess counter | The museum {insures} its paintings for millions of dollars.|frames captures | Did you {insure} the house before the flood?|capture bind",
      "possess counter",
    ),
    word(
      "situate situates situated",
      "to put something in a certain place; in the passive, to be in a place",
      "使位于；使坐落于",
      "The hotel is {situated} next to the beach.|possessed captured | The school is {situated} on a hill outside the town.|paused insured | The writer {situates} the story in a small village.|insures pauses",
      "possess capture",
    ),
    word(
      "frame frames framed",
      "a border around a picture, a door or a window; to put a picture in one",
      "框架；画框；给……装框",
      "She put the photo in a silver {frame}.|counter pause | We {framed} our daughter's first drawing and hung it on the wall.|situated paused | The window {frame} is made of wood.|pause bind",
      "counter pause",
    ),
    word(
      "rid",
      "to free a place or a person from something not wanted; used mostly after *get* and before *of*",
      "使摆脱；清除",
      "We need to get {rid} of these old books.|counter frame | The town wants to {rid} its streets of litter.|insure pause | It took weeks to get {rid} of my cough.|pause bind",
      "counter frame",
    ),
    word(
      "counter counters countered",
      "to answer or act against something; a long table where you pay or are served",
      "反驳；抵消；柜台",
      "She {countered} his argument with clear facts.|situated framed | Pay for your food at the {counter}.|frame pause | Exercise helps to {counter} the effects of sitting all day.|situate frame",
      "situate frame",
    ),
    word(
      "pause pauses paused",
      "to stop for a short time; a short stop",
      "暂停；停顿",
      "She {paused} to catch her breath.|framed insured | After a short {pause}, he answered the question.|frame counter | Press the button to {pause} the video.|situate possess",
      "frame insure",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some live in set phrases: get *rid* of, be *situated* on or next to, *insure* against, a *binding* contract, after a short *pause*.",
        "有些用在固定短语里：get *rid* of、be *situated* on 或 next to、*insure* against、a *binding* contract、after a short *pause*。",
      ),
      meaning: t(
        "*Possess* is to own, *capture* is to catch, and *bind* is to tie; *counter* answers against, and *pause* stops for a moment.",
        "*possess* 是拥有，*capture* 是捕获，*bind* 是捆绑；*counter* 是反驳，*pause* 是暂停片刻。",
      ),
      spell: t(
        "*Possess* has two double s's; *insure* ends in *-ure*; *pause* has *au*; *situate* ends in *-ate*.",
        "*possess* 有两组 ss；*insure* 以 *-ure* 结尾；*pause* 中是 *au*；*situate* 以 *-ate* 结尾。",
      ),
    },
    notes: `
      possess|old coins;flying a plane;animals' senses|to possess is to have or own; to lack is not to have|possess 是拥有；lack 是缺少|pauses/pause=to pause is to stop for a moment, not to own coins or skills=pause 是暂停;binds=*binds a collection of coins* isn't owning=bind 是捆绑;counter=*counter the skills to fly* isn't English=counter 是反驳;situate=*animals situate senses* is not said in English=situate 是使位于|possess skills · possess a collection|*possess* has two double s's|*possess* 有两组 ss
      bind|sticks and string;eggs in a cake;a contract|to bind is to tie together or to hold to a rule; to loosen is to make less tight|bind 是捆绑、约束；loosen 是松开|possess/possessing=to possess is to own, not to tie sticks or hold flour together=possess 是拥有;capture/capturing=to capture is to catch, not to hold a cake together=capture 是捕获;insure=*insure the flour and sugar* isn't about holding them together=insure 是上保险;counter=*counter the flour and sugar* isn't English=counter 是反驳|bind together · a binding contract|*bind* is said like *find*|*bind* 与 *find* 押韵
      capture|ringing a bird;a mountain photo;trees and carbon|to capture is to catch or show well; to release is to let go|capture 是捕获、捕捉；release 是释放|paused=*paused the bird* isn't English=pause 是暂停;situated=*situated the bird to put a ring* isn't catching it=situate 是使位于;insures/insure=to insure is to pay against loss, not to catch beauty or carbon=insure 是上保险;pauses=*the photo pauses the beauty* is not said in English=pause 是暂停;situate=*trees situate carbon* doesn't work in English=situate 是使位于|capture the beauty · capture carbon|*capture* ends in *-ture*: KAP · chur|*capture* 以 *-ture* 结尾
      insure|a bike and theft;paintings in a museum;a flood|to insure is to pay so a company covers a loss; to risk is to leave it open to loss|insure 是上保险；risk 是冒险|possess=*possess your bike against theft* isn't English=possess 是拥有;counter=*counter your bike* is not said in English=counter 是反驳;frames=*frames its paintings for millions of dollars* isn't about covering loss=frame 是装框;captures=*captures its paintings for millions* doesn't work in English=capture 是捕获;capture=*capture the house before the flood* isn't a phrase English uses=capture 是捕获;bind=*bind the house before the flood* doesn't protect its value=bind 是捆绑|insure against · insure for|*insure* ends in *-ure*, like *sure*|*insure* 以 *-ure* 结尾
      situate|a beach hotel;a school on a hill;a story in a village|to situate is to put in a place; to move is to change its place|situate 是使位于；move 是移动|possessed=*the hotel is possessed next to the beach* isn't English=possess 是拥有;captured=*is captured next to the beach* isn't where a hotel stands=capture 是捕获;paused=*is paused on a hill* is not said in English=pause 是暂停;insured=*insured on a hill* isn't where a school stands=insure 是上保险;insures=*insures the story in a village* doesn't work in English=insure 是上保险;pauses=*pauses the story in a village* isn't placing it=pause 是暂停|situated next to · situated on|*situate*: SICH · oo · ate|*situate* 读 SICH · oo · ate
      frame|a silver one for a photo;a child's drawing;a wooden window|a frame is a border around a picture or window; the picture is inside it|frame 是框架；picture 是画|counter=*in a silver counter* isn't English=counter 是柜台;pause=*in a silver pause* is not said in English=pause 是停顿;situated=*situated our daughter's first drawing* doesn't work in English=situate 是使位于;paused=*paused our daughter's drawing* isn't a phrase English uses=pause 是暂停;bind=*the window bind* isn't English=bind 是捆绑|a photo frame · a window frame|*frame* ends in silent e|*frame* 以不发音的 e 结尾
      rid|old books;litter in streets;a cough|to rid is to free from something unwanted; to keep is to hold on to it|rid 是摆脱；keep 是保留|counter=*get counter of* isn't English=counter 是反驳;frame=*get frame of* is not said in English=frame 是装框;insure=*insure its streets of litter* doesn't work in English=insure 是上保险;pause=*get pause of my cough* isn't a phrase English uses=pause 是暂停;bind=*get bind of my cough* isn't English=bind 是捆绑|get rid of · rid A of B|*rid* stays *rid* in the past: *got rid of*|*rid* 的过去式仍是 *rid*
      counter|an argument;paying for food;sitting all day|to counter is to answer or act against; to agree is to accept|counter 是反驳、抵消；agree 是同意|situated/situate=to situate is to put in a place, not to answer an argument=situate 是使位于;framed=*framed his argument with facts* isn't answering it=frame 是装框;frame=*pay at the frame* isn't English=frame 是框;pause=*pay at the pause* is not said in English=pause 是停顿|counter an argument · at the counter|*counter* is *count* plus *-er*|*counter* 是 *count* 加 *-er*
      pause|catching your breath;answering a question;a video|to pause is to stop for a short time; to continue is to go on|pause 是暂停；continue 是继续|framed=*framed to catch her breath* isn't English=frame 是装框;insured=*insured to catch her breath* is not said in English=insure 是上保险;frame=*after a short frame* doesn't work in English=frame 是框;counter=*after a short counter* isn't a phrase English uses=counter 是反驳;situate=*situate the video* isn't English=situate 是使位于;possess=*press the button to possess the video* isn't what a button does=possess 是拥有|a short pause · pause the video|*pause* has *au*, unlike *paws*|*pause* 中是 *au*
    `,
  },
});

/** topics are the exam word topics of actions. */
export const topics: readonly TopicDef[] = [minds, hands].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [minds, hands].map((v) => v.batch);
