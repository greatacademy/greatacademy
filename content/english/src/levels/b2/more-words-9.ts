// More words of B2, ninth part: words of business, computers, school, comfort and movement from the Ministry of
// Education's senior selective list (curriculum §16.5) that no level taught, in topics placed in the B2 units whose
// themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const work = vocabularyTopic({
  id: "b2-words-finance-labour-and-reputation",
  title: t("Finance, Labour and Reputation", "金融、劳动和名声"),
  summary: t(
    "Corporate finance; estates; hiring and labour; reputation; consultation and inspection; divisions; influential.",
    "公司的金融；地产；雇用和劳动；名声；咨询和检查；部门；有影响力的。",
  ),
  intro: t(
    "The company has a good **reputation**, so it is easy to **hire** people. Its sales **division** grew fast, and new **finance** paid for more **labour**. After an **inspection** and a **consultation** with experts, it bought a large **estate** for a new office. These words help you talk about business and work.",
    "这家公司 **reputation**（名声）很好，所以容易 **hire**（雇到）人。它的销售 **division**（部门）发展很快，新的 **finance**（资金）用来雇更多 **labour**（劳动力）。经过 **inspection**（检查）并与专家 **consultation**（咨询）后，它买下一大片 **estate**（地产）建新办公楼。这些词帮你谈论商业和工作。",
  ),
  prerequisites: ["b2-words-companies"],
  words: [
    word(
      "corporate",
      "of a large company or business",
      "公司的；企业的",
      "Big companies pay {corporate} tax on their profits.|influential conventional | He wore a suit to the {corporate} dinner for the company's staff.|influential dynamic | Our school has {corporate} sponsors, such as a local bank.|conventional dynamic",
      "influential conventional",
    ),
    word(
      "finance finances financed financing",
      "the management of money; to provide money for something",
      "财政；金融；为……提供资金",
      "She studied {finance} at university and now works in a bank.|reputation consultation | The new stadium was {financed} by the city government.|inspected occupied | My {finances} are in a mess this month.|reputations divisions",
      "reputation consultation",
    ),
    word(
      "estate estates",
      "a large area of land owned by one person or company; everything a person owns when they die",
      "地产；庄园；遗产",
      "The family lives on a large {estate} in the countryside.|reputation division | He works in real {estate}, buying and selling houses.|finance labour | After she died, her {estate} went to her children.|reputation division",
      "reputation division",
    ),
    word(
      "hire hires hired hiring",
      "to pay someone to work for you; to pay to use something for a short time",
      "雇用；租用",
      "The company {hired} ten new workers this year.|financed inspected | We {hired} a boat for the afternoon.|inspected financed | They're {hiring} more teachers for next year.|inspecting occupying",
      "finance inspect",
    ),
    word(
      "labour labours labor labors",
      "work, especially hard work with your hands; workers as a group",
      "劳动；劳工",
      "Building the Great Wall took the {labour} of millions of people.|finance reputation | There's a shortage of {labour} on farms in the summer.|finance consultation | May 1st is International {Labour} Day.|Finance Reputation",
      "finance reputation",
    ),
    word(
      "reputation reputations",
      "what people generally think about someone or something",
      "名声；声誉",
      "The school has a good {reputation} for science.|absence consultation | Cheating on the test ruined his {reputation}.|possession inspection | The restaurant has a {reputation} for slow service.|absence possession",
      "absence possession",
    ),
    word(
      "consultation consultations",
      "a meeting to get advice, often from a doctor or an expert; discussing something before deciding",
      "咨询；会诊；协商",
      "I booked a {consultation} with the doctor.|reputation division | The plan was made after {consultation} with parents.|inspection reputation | The first {consultation} with the lawyer is free.|inspection division",
      "inspection reputation",
    ),
    word(
      "inspection inspections",
      "a careful look at something to check it",
      "检查；视察",
      "The car failed its safety {inspection}.|consultation reputation | Officials made an {inspection} of the school kitchen.|consultation possession | On close {inspection}, the money was fake.|consultation reputation",
      "consultation reputation",
    ),
    word(
      "division divisions",
      "splitting something into parts; one part of a big company or group; working out how many times one number goes into another",
      "分割；部门；除法",
      "We're learning {division} in maths: 12 ÷ 3 = 4.|inspection consultation | She works in the sales {division} of the company.|reputation inspection | There's a {division} between rich and poor in the city.|possession reputation",
      "inspection reputation",
    ),
    word(
      "influential",
      "having a lot of effect on what people think or do",
      "有影响力的",
      "Confucius is one of the most {influential} thinkers in history.|corporate conventional | Her father is an {influential} man in the town.|corporate worthwhile | The book was very {influential}: it changed how people saw the world.|corporate conventional",
      "corporate conventional",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Corporate* means of a company, and *finance* is the management of money. An *estate* is land or everything a person owns, to *hire* is to pay someone to work or to rent, and *labour* is hard work.",
        "*corporate* 是公司的，*finance* 是金融。*estate* 是地产、遗产，*hire* 是雇用、租用，*labour* 是劳动。",
      ),
      meaning: t(
        "A *reputation* is what people think of you, a *consultation* is a meeting for advice, and an *inspection* is a careful check. A *division* is a part of a company, and *influential* means having power over what people think.",
        "*reputation* 是名声，*consultation* 是咨询，*inspection* 是检查。*division* 是部门，*influential* 是有影响力的。",
      ),
      spell: t(
        "British *labour* has ou and American *labor* has o; *estate* isn't *state*; *hire* rhymes with *fire*.",
        "英式 *labour*，美式 *labor*；*estate* 不是 *state*；*hire* 和 *fire* 押韵。",
      ),
    },
    notes: `
      corporate|tax on profits;a company dinner;sponsors|corporate means of a company; personal means of one person|corporate 是公司的；personal 是个人的|influential=an influential person has power over others, and tax isn't paid by power=influential 是有影响力的;conventional=conventional means usual or traditional, not belonging to a company=conventional 是传统的;dynamic=dynamic means full of energy, and it doesn't say the dinner or sponsors belong to companies=dynamic 是有活力的|corporate tax · corporate culture|*corporate* comes from *corporation*|*corporate* 与 *corporation* 同源
      finance|studying at university;a new stadium;a mess this month|finance is money and how it's managed; economy is the whole system of a country's trade|finance 是金融、资金；economy 是经济|reputation/reputations=a reputation is what people think of you, not your money=reputation 是名声;consultation=a consultation is a meeting for advice, not a subject that leads to a bank=consultation 是咨询;inspected=to inspect a stadium is to check it, not to pay for it=inspect 是检查;occupied=to occupy a stadium is to be in it, not to pay for building it=occupy 是占用;divisions=*my divisions are in a mess* says nothing about money=division 是部门|personal finance · finance a project|*finance* gives *financial*|*finance* 派生 *financial*
      estate|the countryside;buying and selling houses;what she left her children|an estate is land, or everything a person owns; a farm is land for growing food|estate 是庄园、遗产；farm 是农场|reputation=a reputation is what people think of you, and nobody lives on it=reputation 是名声;division=a division is a part of a company, not land in the countryside=division 是部门;finance=*real finance* isn't how we name houses for sale=finance 是金融;labour=*real labour* isn't English=labour 是劳动|real estate · an estate agent|*estate* is e · STATE, not *state*|*estate* 读 e · STATE
      hire|ten new workers;a boat;more teachers|to hire is to pay for work or for short use; to fire is to make someone leave a job|hire 是雇用、租用；fire 是解雇|financed=to finance is to pay for a project, not to give people jobs or rent a boat=finance 是资助;inspected/inspecting=to inspect is to look at closely to check, not to take on or rent=inspect 是检查;occupying=*occupying more teachers* isn't English=occupy 是占据|hire a car · for hire|*hire* rhymes with *fire*, its opposite|*hire* 和反义词 *fire* 押韵
      labour|the Great Wall;farms in summer;May 1st|labour is hard work, or workers; leisure is free time|labour 是劳动；leisure 是休闲|finance/Finance=finance is money, but walls are built and farms run by work=finance 是资金;reputation/Reputation=a reputation is what people think, not work done=reputation 是名声;consultation=a consultation is a meeting for advice, and farms need workers=consultation 是咨询|hard labour · Labour Day|British *labour* has ou, American *labor* has o|英式 *labour*，美式 *labor*
      reputation|a school good at science;cheating;slow service|a reputation is what others think of you; character is what you are really like|reputation 是名声；character 是品格|absence=an absence is being away, and a school isn't known for being away=absence 是缺席;consultation=a consultation is a meeting to get advice, not what people think of a school=consultation 是咨询;possession=a possession is a thing you own, and cheating or slow service doesn't make one=possession 是财产;inspection=*ruined his inspection* says a check went badly, not what people think=inspection 是检查|a good reputation · a reputation for|*reputation* comes from *repute*: rep · yoo · TAY · shun|*reputation* 读 rep · yoo · TAY · shun
      consultation|booking the doctor;a plan made with parents;a lawyer|a consultation is a meeting for advice; an interview is a meeting with questions for a job or the news|consultation 是咨询；interview 是面试、采访|reputation=a reputation is what people think of you, and you can't book it=reputation 是名声;division=a division is a part of a group, not a meeting=division 是部门;inspection=an inspection is a careful check, and it isn't made *with* parents or lawyers for advice=inspection 是检查|in consultation with · a free consultation|*consultation* comes from *consult*|*consultation* 来自 *consult*
      inspection|a car's safety;a school kitchen;fake money|an inspection is an official careful check; a glance is a quick look|inspection 是检查；glance 是一瞥|consultation=a consultation is a meeting for advice, not a check of a car or of money=consultation 是咨询;reputation=*failed its safety reputation* isn't English=reputation 是名声;possession=*made a possession of the kitchen* isn't English=possession 是拥有|on close inspection · a safety inspection|*inspection* comes from *inspect*: in · SPEC · shun|*inspection* 来自 *inspect*
      division|12 ÷ 3;sales in a company;rich and poor|division is splitting into parts, or a part; addition is putting together|division 是分割、部门、除法；addition 是加法|inspection=an inspection is a check, not a sum or a part of a company=inspection 是检查;consultation=a consultation is a meeting for advice, not a way of working out 12 ÷ 3=consultation 是咨询;reputation=a reputation isn't a part of a company, and it doesn't split rich and poor=reputation 是名声;possession=a possession is a thing you own, not a split between groups=possession 是财产|long division · a division between|*division* comes from *divide*: di · VI · zhun|*division* 来自 *divide*
      influential|Confucius;a man in the town;a book that changed the world|influential means having power over what people think; famous means known by many people|influential 是有影响力的；famous 是有名的|corporate=corporate means of a company, and Confucius wasn't a company=corporate 是公司的;conventional=conventional means usual, and a book that changed the world wasn't usual=conventional 是传统的;worthwhile=*a worthwhile man* isn't how we say he has power=worthwhile 是值得的|highly influential · influential in|*influential* comes from *influence*: in · flu · EN · shul|*influential* 来自 *influence*
    `,
  },
});

const tech = vocabularyTopic({
  id: "b2-words-disks-domains-and-modes",
  title: t("Disks, Domains and Modes", "磁盘、域名和模式"),
  summary: t(
    "Directories and disks; domains; input; items and entries; modes; refresh and load; dynamic.",
    "目录和磁盘；域名；输入；项目和条目；模式；刷新和加载；动态的。",
  ),
  intro: t(
    "My computer's hard **disk** is full, so the page takes ages to **load**. I put my phone in silent **mode**, **refresh** the page and save each **item** in a new **directory**. Our school website has its own **domain**, and every **entry** needs your **input**. These words help you talk about computers and lists.",
    "我电脑的硬 **disk**（盘）满了，所以页面 **load**（加载）很慢。我把手机调到静音 **mode**（模式），**refresh**（刷新）页面，把每个 **item**（项目）存进新的 **directory**（目录）。学校网站有自己的 **domain**（域名），每个 **entry**（条目）都需要你的 **input**（输入）。这些词帮你谈论电脑和清单。",
  ),
  prerequisites: ["b2-words-networks"],
  words: [
    word(
      "directory directories",
      "a book or list of names, addresses or phone numbers; a folder on a computer",
      "名录；目录",
      "Look up the hotel's number in the phone {directory}.|domain disk | Save the file in a new {directory} on your computer.|domain mode | The {directory} by the lift shows which office is on which floor.|disk input",
      "domain disk",
    ),
    word(
      "disk disks disc discs",
      "a flat round object; a part of a computer that stores information",
      "光盘；磁盘；圆盘",
      "My computer's hard {disk} is full.|directory domain | The music was sold on a {disc}, not online.|domain mode | The moon looked like a silver {disc} in the sky.|domain item",
      "directory domain",
    ),
    word(
      "domain domains",
      "an area of knowledge or activity; the name of a website, such as example.com",
      "领域；域名",
      "Our school bought the {domain} greatschool.cn for its website.|directory disk | Medicine is outside my {domain}: ask a doctor.|directory mode | The photos are in the public {domain}, so anyone can use them.|mode directory",
      "directory mode",
    ),
    word(
      "input inputs",
      "information, ideas or work put into something; information put into a computer",
      "投入；输入",
      "Thanks for your {input}: your ideas helped a lot.|item mode | The keyboard and mouse are {input} devices.|directory domain | The computer turns the {input} into a chart.|domain mode",
      "item mode",
    ),
    word(
      "item items",
      "a single thing in a list or group; a piece of news",
      "项目；物品；一则",
      "There are ten {items} on the shopping list.|domains modes | Check every {item} in your bag before the flight.|mode domain | The first news {item} was about the flood.|mode disk",
      "mode domain",
    ),
    word(
      "mode modes",
      "a way of doing something; a setting on a machine",
      "方式；模式",
      "Put your phone in silent {mode} during class.|item domain | The bike is my favourite {mode} of transport.|item input | Switch the camera to night {mode}.|input directory",
      "item input",
    ),
    word(
      "refresh refreshes refreshing",
      "to make someone feel less tired or hot; to load the newest version of a web page",
      "使恢复精力；刷新",
      "A cold shower always {refreshes} me after a long walk.|loads mounts | {Refresh} the page to see the latest score.|Suspend Mount | Let me {refresh} your memory: we met at Tom's party.|load suspend",
      "load suspend",
    ),
    word(
      "entry entries",
      "going into a place; the right to go in; one thing written in a list, diary or competition",
      "进入；入口；条目",
      "{Entry} to the museum is free on Sundays.|Input Item | The dictionary has an {entry} for every word.|input mode | There were 500 {entries} in the photo competition.|modes domains",
      "input mode",
    ),
    word(
      "load loads loaded loading",
      "something heavy that is carried; to put things into or onto a vehicle; to start a program or page",
      "负担；装载；加载",
      "The truck was carrying a heavy {load} of sand.|mode entry | We {loaded} the car with suitcases.|refreshed mounted | The page is taking ages to {load}.|mount suspend",
      "mode entry",
    ),
    word(
      "dynamic",
      "full of energy and new ideas; always changing",
      "有活力的；动态的",
      "She's a {dynamic} young leader with lots of new ideas.|conventional corporate | Shenzhen is one of China's most {dynamic} cities.|conventional corporate | Prices on the website are {dynamic}: they change every hour.|conventional influential",
      "conventional corporate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *directory* is a list or a folder, a *disk* stores information, and a *domain* is a field or a website name. *Input* is what goes in, and an *item* is one thing in a list.",
        "*directory* 是目录，*disk* 是磁盘，*domain* 是领域、域名。*input* 是输入，*item* 是一项。",
      ),
      meaning: t(
        "A *mode* is a way or a setting, to *refresh* is to make fresh or reload, and an *entry* is going in or a line in a list. To *load* is to put things in or open a page, and *dynamic* means full of energy or changing.",
        "*mode* 是模式，*refresh* 是刷新，*entry* 是进入、条目。*load* 是装载、加载，*dynamic* 是有活力的、动态的。",
      ),
      spell: t(
        "*Disk* and *disc* are both right, *directory* isn't *dictionary*, and *entry* comes from *enter*.",
        "*disk* 和 *disc* 都对，*directory* 不是 *dictionary*，*entry* 来自 *enter*。",
      ),
    },
    notes: `
      directory|a hotel's number;saving a file;offices by the lift|a directory lists names and addresses; a dictionary lists words and their meanings|directory 是名录；dictionary 是词典|domain=a domain is a website's name or an area of knowledge, not a list of numbers or a folder=domain 是域名、领域;disk=a disk stores data, but you don't look up a number in a phone disk or read one by the lift=disk 是磁盘;mode=a mode is a way of working, and you don't save a file in one=mode 是模式;input=*the input by the lift* isn't a list of offices=input 是输入|phone directory · a directory of|*directory* isn't *dictionary*|*directory* 不是 *dictionary*
      disk|a full computer;music not online;the moon|a disk is flat and round; a ball is round in every direction|disk 是圆盘、磁盘；ball 是球|directory=a directory is a folder or list, and *hard directory* isn't English=directory 是目录;domain=a domain is a website's name, not something round you can hold=domain 是域名;mode=*sold on a mode* isn't English=mode 是模式;item=*a silver item* doesn't describe the moon's shape=item 是物品|hard disk · a slipped disc|*disk* is used for computers, *disc* for CDs; both are right|计算机多用 *disk*，光盘多用 *disc*
      domain|a school website;medicine;photos anyone can use|a domain is an area of knowledge or a website name; a directory is a list or folder|domain 是领域、域名；directory 是目录|directory=a directory is a folder or a list, and a school can't buy one as its web address=directory 是目录;disk=*bought the disk greatschool.cn* isn't a website name=disk 是磁盘;mode=a mode is a way of working, and *the public mode* isn't English=mode 是模式|public domain · domain name|*domain* ends in -ain, like *main*|*domain* 结尾同 *main*
      input|ideas that helped;a keyboard and mouse;a chart|input is what goes in; output is what comes out|input 是输入；output 是输出|item=an item is one thing on a list, and the ideas you give aren't one=item 是物品、条目;mode=a mode is a way of working, and you don't thank someone for it or turn it into a chart=mode 是模式;directory=*directory devices* isn't a name for a keyboard=directory 是目录;domain=a domain is a website's name or a field, not something typed into a computer=domain 是领域|input from · input data|*input* is said IN · put, the opposite of *output*|*input* 读 IN · put，反义词 *output*
      item|a shopping list;a bag before a flight;the news|an item is one thing in a list; a list is all the things together|item 是一项；list 是清单|domains/domain=a domain is a website's name or a field, not a thing to buy or pack=domain 是域名;modes/mode=a mode is a way of working, and it isn't on a list or in a bag=mode 是模式;disk=*the first news disk* isn't English=disk 是光盘|an item of clothing · news item|*item* is said EYE · tem|*item* 读 EYE · tem
      mode|a phone in class;the bike;a camera at night|a mode is a way or a setting; a model is a type of machine|mode 是方式、模式；model 是型号|item=an item is one thing in a list, not a setting or a way of travelling=item 是物品;domain=a domain is a field or website name, not a setting on a phone=domain 是领域;input=input is what goes into a machine, not a way of travelling or a setting=input 是输入;directory=*night directory* isn't a setting=directory 是目录|mode of transport · silent mode|*mode* isn't *model* or *mood*|*mode* 不是 *model* 或 *mood*
      refresh|a cold shower;the latest score;memory of a party|to refresh is to make fresh again; to tire is to make someone need rest|refresh 是使恢复、刷新；tire 是使疲劳|loads/load=to load is to put things in or onto, not to make you feel fresh=load 是装载;mounts/Mount=to mount is to climb on or to rise, not to make fresh=mount 是登上;Suspend/suspend=to suspend is to stop for a time, and that won't bring back the newest score or a memory=suspend 是暂停|refresh the page · refreshing drinks|*refresh* is *re-* + *fresh*|*refresh* 是 *re-* 加 *fresh*
      entry|a museum on Sundays;a dictionary;a photo competition|an entry is going in, or one thing written in a list; an exit is the way out|entry 是进入、条目；exit 是出口|Input/input=input is information or ideas, not going into a museum or a line in a dictionary=input 是投入;Item=*Item to the museum* isn't English=item 是物品;mode/modes=a mode is a way of working, not a line for a word or a photo sent in=mode 是方式;domains=a domain is a website's name or field, and a competition doesn't get 500 of them=domain 是领域|free entry · no entry|*entry* comes from *enter*|*entry* 来自 *enter*
      load|a truck of sand;suitcases in a car;a slow page|to load is to put things in; to unload is to take them out|load 是装载；unload 是卸下|mode=*a heavy mode of sand* isn't English=mode 是方式;entry=an entry is going in or a line in a list, not something heavy a truck carries=entry 是进入;refreshed=*refreshed the car with suitcases* isn't English=refresh 是使清爽;mounted/mount=to mount is to climb onto or rise, not to put bags in or open a page=mount 是登上;suspend=to suspend is to stop for a while, and a page doesn't take ages to stop=suspend 是暂停|a heavy load · loads of|*load* rhymes with *road*|*load* 和 *road* 押韵
      dynamic|a young leader;Shenzhen;prices that change|dynamic means full of energy or changing; static means not moving or changing|dynamic 是有活力的；static 是静态的|conventional=conventional means usual and traditional, the opposite of new ideas and change=conventional 是传统的;corporate=corporate means of a company, and a city or a leader isn't one=corporate 是公司的;influential=*influential prices* have power over others, but these change every hour=influential 是有影响力的|a dynamic leader · dynamic and|*dynamic* is said dy · NAM · ic|*dynamic* 读 dy · NAM · ic
    `,
  },
});

const school = vocabularyTopic({
  id: "b2-words-kindergartens-guidance-and-recreation",
  title: t("Kindergartens, Guidance and Recreation", "幼儿园、指导和娱乐"),
  summary: t(
    "Kindergartens and educators; guidance; recreation; absence; interaction; adaptation; conventional and worthwhile.",
    "幼儿园和教育工作者；指导；娱乐；缺席；互动；适应；传统的和值得的。",
  ),
  intro: t(
    "My sister started **kindergarten** this year. **Adaptation** to school takes time, but with the **guidance** of kind **educators** she enjoys the games and **interaction** with other children. There is a **recreation** area outside. Her teachers use no **conventional** tests, and every day is **worthwhile**. These words help you talk about schools and growing up.",
    "妹妹今年上了 **kindergarten**（幼儿园）。**Adaptation**（适应）学校需要时间，但在亲切的 **educators**（老师）**guidance**（指导）下，她喜欢做游戏、和别的孩子 **interaction**（互动）。外面有 **recreation**（娱乐）区。老师不用 **conventional**（传统的）考试，每一天都 **worthwhile**（有意义）。这些词帮你谈论学校和成长。",
  ),
  prerequisites: ["b2-words-teaching"],
  words: [
    word(
      "kindergarten kindergartens",
      "a school for children aged about three to six",
      "幼儿园",
      "My little sister goes to {kindergarten} every morning.|recreation guidance | The {kindergarten} teachers play games with the children.|recreation absence | Children in China start primary school after three years of {kindergarten}.|recreation guidance",
      "recreation guidance",
    ),
    word(
      "educator educators",
      "a teacher, or a person whose job is about teaching",
      "教育工作者",
      "Confucius was China's greatest {educator}.|adaptation kindergarten | Parents and {educators} worked together on the plan.|kindergartens absences | She is an {educator} who has taught for thirty years.|adaptation interaction",
      "adaptation kindergarten",
    ),
    word(
      "guidance",
      "help and advice about what to do",
      "指导；引导",
      "Students can ask teachers for {guidance} on choosing a university.|recreation absence | Under her {guidance}, the team improved quickly.|recreation interaction | The school has a {guidance} counsellor who helps students with problems.|recreation absence",
      "recreation absence",
    ),
    word(
      "recreation recreations",
      "things people do for fun when they are not working",
      "娱乐；消遣",
      "Swimming is his favourite form of {recreation}.|guidance absence | The park has a {recreation} area with tennis courts.|absence adaptation | Reading is my main {recreation} at weekends.|guidance adaptation",
      "guidance absence",
    ),
    word(
      "absence absences",
      "being away from a place; not having something",
      "缺席；缺乏",
      "His {absence} from school was because he was ill.|recreation guidance | She looked after the shop in her father's {absence}.|interaction adaptation | There were three {absences} in class today.|recreations adaptations",
      "recreation guidance",
    ),
    word(
      "interaction interactions",
      "talking or working with others, or acting on each other",
      "互动；相互作用",
      "Good teachers encourage {interaction} between students.|absence adaptation | Babies learn through {interaction} with their parents.|absence recreation | Scientists study the {interaction} between the two medicines.|adaptation recreation",
      "absence adaptation",
    ),
    word(
      "adaptation adaptations",
      "changing to fit a new situation; a film or play made from a book",
      "适应；改编",
      "The film is an {adaptation} of a famous novel.|interaction absence | Thick fur is the polar bear's {adaptation} to the cold.|interaction recreation | {Adaptation} to a new school takes time.|Interaction Absence",
      "interaction absence",
    ),
    word(
      "conventional",
      "usual and traditional; not new or different",
      "传统的；常规的",
      "She wore a {conventional} black suit to the meeting.|dynamic influential | {Conventional} cars use petrol, but this one is electric.|Dynamic Corporate | His ideas are new, not {conventional}.|dynamic worthwhile",
      "dynamic influential",
    ),
    word(
      "worthwhile",
      "good enough to spend time, money or effort on",
      "值得的",
      "Volunteering at the hospital was a {worthwhile} experience.|conventional corporate | It's {worthwhile} to check your answers before you finish.|conventional dynamic | The trip was long but {worthwhile}.|conventional influential",
      "conventional corporate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *kindergarten* is a school for young children, and an *educator* is a teacher. *Guidance* is advice, *recreation* is what you do for fun, and *absence* is being away.",
        "*kindergarten* 是幼儿园，*educator* 是教育工作者。*guidance* 是指导，*recreation* 是娱乐，*absence* 是缺席。",
      ),
      meaning: t(
        "*Interaction* is acting with others, and an *adaptation* is a change to fit or a film from a book. *Conventional* means usual and traditional, and *worthwhile* means worth the effort.",
        "*interaction* 是互动，*adaptation* 是适应、改编。*conventional* 是传统的，*worthwhile* 是值得的。",
      ),
      spell: t(
        "*Kindergarten* ends in -garten, *absence* ends in -ence, and *worthwhile* is one word.",
        "*kindergarten* 结尾是 -garten，*absence* 以 -ence 结尾，*worthwhile* 是一个词。",
      ),
    },
    notes: `
      kindergarten|a little sister;teachers and games;before primary school|a kindergarten is a school for children under six; a nursery cares for babies and very young children|kindergarten 是幼儿园；nursery 是托儿所|recreation=recreation is what you do for fun, not a school for little children=recreation 是娱乐;guidance=guidance is help and advice, not a school you go to=guidance 是指导;absence=*the absence teachers* isn't English=absence 是缺席|go to kindergarten · a kindergarten teacher|*kindergarten* ends in -garten, not -garden|*kindergarten* 结尾是 -garten，不是 -garden
      educator|Confucius;parents and a plan;thirty years of teaching|an educator is anyone who teaches; a student is someone who learns|educator 是教育工作者；student 是学生|adaptation=an adaptation is a change, not a person=adaptation 是改编、适应;kindergarten/kindergartens=a kindergarten is a school, not a person who teaches=kindergarten 是幼儿园;absences=*parents and absences worked together* isn't English=absence 是缺席;interaction=*she is an interaction who has taught* isn't a person=interaction 是互动|a great educator · educators and parents|*educator* comes from *educate*: ED · yoo · kay · ter|*educator* 来自 *educate*
      guidance|choosing a university;a team that improved;a counsellor|guidance is advice on what to do; an order tells you what you must do|guidance 是指导；order 是命令|recreation=recreation is fun after work, not advice=recreation 是娱乐;absence=*ask for absence* isn't how you get advice, and an absence counsellor isn't a job=absence 是缺席;interaction=*under her interaction* isn't English=interaction 是互动|under the guidance of · guidance on|*guidance* comes from *guide*: GY · dunce|*guidance* 来自 *guide*
      recreation|swimming;tennis courts in a park;reading at weekends|recreation is what you do for fun; work is what you do as a job|recreation 是娱乐；work 是工作|guidance=guidance is advice, and swimming or reading isn't advice=guidance 是指导;absence=*a form of absence* isn't a hobby, and an absence area isn't a place=absence 是缺席;adaptation=an adaptation is a change made to fit, not something fun=adaptation 是适应|recreation centre · for recreation|*recreation* is said rek · ree · AY · shun|*recreation* 读 rek · ree · AY · shun
      absence|being ill;looking after a shop;class today|absence is being away; presence is being there|absence 是缺席；presence 是出席|recreation/recreations=recreation is fun, and being ill isn't a reason for fun=recreation 是娱乐;guidance=*his guidance from school* isn't English=guidance 是指导;interaction=*in her father's interaction* isn't English=interaction 是互动;adaptation/adaptations=an adaptation is a change, not being away=adaptation 是适应|in his absence · absence of|*absence* ends in -ence|*absence* 以 -ence 结尾
      interaction|students;babies and parents;two medicines|interaction is acting with each other; action is doing something alone|interaction 是互动；action 是行动|absence=*absence between students* isn't English=absence 是缺席;adaptation=an adaptation is a change to fit, not working together=adaptation 是适应;recreation=recreation is fun, and two medicines don't have fun together=recreation 是娱乐|social interaction · interaction between|*interaction* is *inter-* + *action*|*interaction* 是 *inter-* 加 *action*
      adaptation|a film from a novel;a polar bear's fur;a new school|an adaptation is a change to fit something new, or a film from a book; the original is the first version|adaptation 是适应、改编；original 是原作|interaction/Interaction=interaction is working with others, not a film made from a book=interaction 是互动;absence/Absence=*absence to a new school* isn't English=absence 是缺席;recreation=*the polar bear's recreation to the cold* isn't English=recreation 是娱乐|adaptation to · a film adaptation|*adaptation* comes from *adapt*, not *adopt*|*adaptation* 来自 *adapt*，不是 *adopt*
      conventional|a black suit;petrol cars;new ideas|conventional means usual and traditional; unusual means not usual|conventional 是传统的；unusual 是不寻常的|dynamic/Dynamic=dynamic means full of energy and change, and a plain black suit or a petrol car isn't=dynamic 是有活力的;influential=*an influential black suit* isn't how we say it's normal=influential 是有影响力的;Corporate=*corporate cars* belong to companies, not the usual kind=corporate 是公司的;worthwhile=*new, not worthwhile* doesn't contrast with new=worthwhile 是值得的|conventional wisdom · conventional methods|*conventional* comes from *convention*|*conventional* 来自 *convention*
      worthwhile|volunteering;checking answers;a long trip|worthwhile means worth the effort; pointless means having no purpose|worthwhile 是值得的；pointless 是无意义的|conventional=a conventional experience is ordinary, but the sentence says it was good to do=conventional 是常规的;corporate=*a corporate experience* is one in a company, not in a hospital=corporate 是公司的;dynamic=*it's dynamic to check* isn't English=dynamic 是有活力的;influential=*long but influential* isn't about the trip being worth it=influential 是有影响力的|a worthwhile experience · it's worthwhile to|*worthwhile* is one word: *worth* + *while*|*worthwhile* 是一个词
    `,
  },
});

const comfort = vocabularyTopic({
  id: "b2-words-comfort-faults-and-possessions",
  title: t("Comfort, Faults and Possessions", "安慰、过错和财产"),
  summary: t(
    "Comfort and ease; soul; stability; resolutions; faults; possessions; on behalf of; a bunch.",
    "舒适和轻松；灵魂；稳定；决心；过错；财产；代表；一束。",
  ),
  intro: t(
    "After the fire destroyed their **possessions**, the family needed **comfort**. It wasn't anyone's **fault**. Neighbours brought a **bunch** of flowers, and a teacher spoke on **behalf** of the school. Slowly their life found **stability** again, and their **resolution** to start over **eased** the pain. These words help you talk about feelings and what people own.",
    "大火烧毁了他们的 **possessions**（财产），这家人需要 **comfort**（安慰）。这不是谁的 **fault**（过错）。邻居送来一 **bunch**（束）花，一位老师 **on behalf of**（代表）学校讲话。他们的生活慢慢恢复 **stability**（稳定），重新开始的 **resolution**（决心）也 **eased**（减轻）了痛苦。这些词帮你谈论感受和人们拥有的东西。",
  ),
  prerequisites: ["b2-words-wellbeing"],
  words: [
    word(
      "comfort comforts comforted comforting",
      "a pleasant feeling of being relaxed and free from pain; to make someone feel less sad",
      "舒适；安慰",
      "This sofa was made for {comfort}, not style.|fault stability | She {comforted} her friend after the bad news.|possessed suspended | Your letter was a great {comfort} to me.|fault soul",
      "fault stability",
    ),
    word(
      "ease eases eased easing",
      "with no difficulty; to make pain or a problem less bad",
      "容易；轻松；减轻",
      "She passed the test with {ease}.|fault possession | The medicine {eased} the pain.|comforted possessed | He felt at {ease} with his new classmates.|fault stability",
      "fault stability",
    ),
    word(
      "soul souls",
      "the part of a person thought to live on after death; deep feeling; a person",
      "灵魂；心灵；人",
      "Many people believe the {soul} lives on after death.|fault possession | There wasn't a {soul} in the street at 3 a.m.|fault bunch | She sings with real {soul}.|behalf possession",
      "fault possession",
    ),
    word(
      "stability",
      "being steady and not likely to change, move or fall",
      "稳定",
      "Wide tyres give the bike more {stability}.|possession resolution | A good job gives a family {stability}.|fault behalf | The country needs peace and {stability}.|fault possession",
      "possession resolution",
    ),
    word(
      "resolution resolutions",
      "a firm decision to do something; the answer to a problem; how clear a picture is",
      "决心；解决；分辨率",
      "My New Year's {resolution} is to read more books.|possession stability | The two sides want a peaceful {resolution} to the problem.|possession fault | This screen has a very high {resolution}.|stability possession",
      "possession stability",
    ),
    word(
      "fault faults",
      "a mistake that makes you responsible for something bad; something wrong in a machine or a person",
      "过错；缺点；故障",
      "It's not my {fault} that we're late!|soul possession | The plane was delayed because of an engine {fault}.|resolution possession | Everyone has {faults}: nobody is perfect.|souls resolutions",
      "soul possession",
    ),
    word(
      "possession possessions",
      "something you own; owning or having something",
      "财产；拥有",
      "The fire destroyed all their {possessions}.|faults resolutions | He was found in {possession} of a stolen phone.|comfort stability | Pack your personal {possessions} before you leave the hotel.|faults souls",
      "fault resolution",
    ),
    word(
      "behalf",
      "used after on to mean for someone, or in their place",
      "代表；为了",
      "I'm writing on {behalf} of my class to thank you.|fault comfort | The teacher accepted the prize on our {behalf}.|fault ease | On {behalf} of everyone here, welcome!|Fault Soul",
      "fault comfort",
    ),
    word(
      "bunch bunches",
      "a group of things of the same kind held or growing together, such as flowers or bananas",
      "束；串；一群",
      "He gave his mother a {bunch} of flowers.|soul fault | A {bunch} of grapes hung from the vine.|soul possession | My classmates are a friendly {bunch}.|soul fault",
      "soul fault",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Comfort* is feeling relaxed, or making someone less sad, and *ease* is no difficulty. The *soul* is the part of you that thinks and feels, and *stability* is staying steady.",
        "*comfort* 是舒适、安慰，*ease* 是容易、减轻。*soul* 是灵魂，*stability* 是稳定。",
      ),
      meaning: t(
        "A *resolution* is a firm decision or an answer, a *fault* is a mistake you're to blame for, and a *possession* is something you own. *On behalf of* means for someone, and a *bunch* is several things together.",
        "*resolution* 是决心、解决，*fault* 是过错，*possession* 是财产。*on behalf of* 是代表，*bunch* 是一束、一串。",
      ),
      spell: t(
        "*Behalf* has a silent l, *possession* has two double s, and *soul* sounds like *sole*.",
        "*behalf* 的 l 不发音，*possession* 有两组 ss，*soul* 和 *sole* 同音。",
      ),
    },
    notes: `
      comfort|a sofa;a friend after bad news;a letter|comfort is feeling relaxed, or making someone less sad; pain is feeling hurt|comfort 是舒适、安慰；pain 是痛苦|fault=a fault is a mistake, and nobody makes a sofa for one or calls a letter one=fault 是过错;stability=stability is not moving or changing, and a sofa isn't made for style or for that=stability 是稳定;possessed=to possess is to own, not to make someone less sad=possess 是拥有;suspended=*suspended her friend* means stopped her for a while, which isn't kind=suspend 是暂停;soul=*a great soul to me* is about a person, not a letter=soul 是灵魂|in comfort · comfort someone|*comfort* gives *comfortable*|*comfort* 派生 *comfortable*
      ease|passing a test;medicine and pain;new classmates|ease is no difficulty, or making something less bad; difficulty is being hard|ease 是容易、减轻；difficulty 是困难|fault=*with fault* isn't English, and *at fault* means to blame, not relaxed=fault 是过错;possession=*with possession* means owning, not without difficulty=possession 是拥有;comforted=you comfort a person, not a pain=comfort 是安慰;possessed=*possessed the pain* isn't English=possess 是拥有;stability=*at stability* isn't English=stability 是稳定|with ease · at ease|*ease* gives *easy*|*ease* 派生 *easy*
      soul|life after death;an empty street;singing|the soul is the part of you that thinks and feels; the body is the physical part|soul 是灵魂；body 是身体|fault=a fault is a mistake, and it doesn't live after death or walk in a street=fault 是过错;possession=a possession is a thing you own, not a part of you or a deep feeling=possession 是财产;bunch=*not a bunch* would mean not a group, but the sentence means not one person=bunch 是一群;behalf=*behalf* only follows *on* or *in*=behalf 只用于 on behalf of|heart and soul · not a soul|*soul* sounds like *sole*|*soul* 和 *sole* 同音
      stability|wide tyres;a good job;a country|stability is staying steady; change is becoming different|stability 是稳定；change 是变化|possession=a possession is a thing you own, not steadiness=possession 是财产;resolution=a resolution is a decision or an answer, and tyres don't give one=resolution 是决心;fault=a fault is a mistake, and nobody needs or is given one=fault 是过错;behalf=*behalf* is used only in *on behalf of*=behalf 只用于 on behalf of|political stability · stability and growth|*stability* comes from *stable*|*stability* 来自 *stable*
      resolution|New Year;two sides and a problem;a screen|a resolution is a firm decision or an answer; a problem is something to solve|resolution 是决心、解决；problem 是问题|possession=a possession is a thing you own, not a plan or an answer=possession 是财产;stability=stability is staying steady, not a plan for the year or how clear a screen is=stability 是稳定;fault=a fault is a mistake, not an answer to a problem=fault 是过错|New Year's resolution · high resolution|*resolution* comes from *resolve*|*resolution* 来自 *resolve*
      fault|being late;a delayed plane;nobody is perfect|a fault is a mistake you're to blame for, or a problem in something; a merit is a good quality|fault 是过错、缺点；merit 是优点|soul/souls=a soul is a person's spirit, and having one doesn't mean nobody is perfect=soul 是灵魂;possession=*not my possession* means I don't own it, not that I'm not to blame=possession 是财产;resolution/resolutions=a resolution is a decision or an answer, not something wrong=resolution 是决心|it's my fault · at fault|*fault* has au said like *or*: FOLT|*fault* 读 FOLT
      possession|a fire;a stolen phone;leaving a hotel|possession is having or owning; loss is no longer having|possession 是拥有；loss 是失去|faults=faults are mistakes, and a fire can't destroy them or you can't pack them=fault 是过错;resolutions=*destroyed all their resolutions* is about plans, not things=resolution 是决心;comfort=*in comfort of a stolen phone* isn't English=comfort 是舒适;stability=stability is staying steady, not owning a phone=stability 是稳定;souls=*pack your souls* isn't English=soul 是灵魂|personal possessions · in possession of|*possession* has two double s: po · ZESH · un|*possession* 有两组 ss
      behalf|writing for a class;a prize;welcoming everyone|on behalf of means for or in place of; instead of means in place of something else|on behalf of 是代表；instead of 是代替|fault/Fault=*on fault* isn't English, and *the fault of* means who is to blame=fault 是过错;comfort=*on comfort of my class* isn't English=comfort 是安慰;ease=*on our ease* isn't English, and *at ease* means relaxed=ease 是轻松;Soul=*on soul of everyone* isn't English=soul 是灵魂|on behalf of · on my behalf|*behalf* has a silent l: bee · HAHF|*behalf* 的 l 不发音
      bunch|flowers for a mother;grapes on a vine;classmates|a bunch is several things together; a piece is one part|bunch 是一束、一串；piece 是一块|soul=a soul is one person's spirit, not flowers or grapes or a group of classmates=soul 是灵魂;fault=*a fault of flowers* isn't English, and classmates aren't a mistake=fault 是过错;possession=*a possession of grapes* isn't how we say they grow together=possession 是财产|a bunch of flowers · a bunch of keys|*bunch* rhymes with *lunch*|*bunch* 和 *lunch* 押韵
    `,
  },
});

const move = vocabularyTopic({
  id: "b2-words-arising-mounting-and-releasing",
  title: t("Arising, Mounting and Releasing", "出现、骑上和释放"),
  summary: t(
    "Arise and pose; mount and occupy; release, reserve and suspend; flow; backward and bound; camels.",
    "出现和造成；骑上和占据；释放、预订和暂停；流动；向后的和必定的；骆驼。",
  ),
  intro: t(
    "Dad likes to **reserve** things early, so two **camels** were waiting for our ride in the desert. I **mounted** mine, but it stepped **backwards**! Problems **arise**, but the guide said we were **bound** to enjoy it. We **posed** for a photo, watched a river **flow**, and **released** a bird we had found. The ride was **suspended** for a sandstorm. These verbs help you talk about how things move and happen.",
    "爸爸喜欢提早 **reserve**（预订），所以两头 **camels**（骆驼）已在沙漠里等我们骑。我 **mounted**（骑上）去，它却往 **backwards**（后）退！问题总会 **arise**（出现），但向导说我们 **bound**（一定）会玩得开心。我们 **posed**（摆姿势）拍照，看河水 **flow**（流淌），还 **released**（放飞）了一只捡到的鸟。骑行因沙尘暴 **suspended**（暂停）。这些动词帮你谈论事物怎样移动和发生。",
  ),
  prerequisites: ["b2-words-change-verbs"],
  words: [
    word(
      "arise arises arose arisen arising",
      "to begin to happen or exist, usually a problem or a chance",
      "出现；发生",
      "Problems may {arise} if we don't plan carefully.|occupy reserve | A new chance {arose} when my aunt moved to Beijing.|posed occupied | Call me if any questions {arise}.|occupy suspend",
      "occupy suspend",
    ),
    word(
      "mount mounts mounted mounting",
      "to climb onto a horse or bike; to increase; to fix something on a wall",
      "骑上；增加；安装",
      "She {mounted} the camel and rode into the desert.|posed reserved | Pressure is {mounting} on the team to win.|posing reserving | The TV is {mounted} on the wall.|posed reserved",
      "pose reserve",
    ),
    word(
      "occupy occupies occupied occupying",
      "to fill a space or time; to live in or use a place; to take control of a place by force",
      "占据；占用；占领",
      "Is this seat {occupied}?|mounted released | Games {occupy} most of his free time.|reserve suspend | The army {occupied} the city for three years.|released mounted",
      "reserve suspend",
    ),
    word(
      "pose poses posed posing",
      "to cause a problem or danger; to ask a question; to sit or stand for a photo or painting",
      "造成；提出；摆姿势",
      "Plastic waste {poses} a danger to sea animals.|arises mounts | We {posed} for a photo in front of the Great Wall.|arose occupied | The teacher {posed} a difficult question.|arose suspended",
      "arise mount",
    ),
    word(
      "release releases released releasing",
      "to let someone or something go free; to make a film or record available to the public",
      "释放；发行",
      "The bird was {released} back into the wild.|reserved occupied | The band will {release} a new album next month.|reserve occupy | He was {released} from prison after five years.|suspended reserved",
      "reserve occupy",
    ),
    word(
      "reserve reserves reserving",
      "to book a seat, table or room; to keep something for later; a supply kept for later",
      "预订；保留；储备",
      "I'd like to {reserve} a table for four at seven.|occupy release | Please {reserve} the front seats for older people.|release suspend | China has large {reserves} of coal.|poses mounts",
      "release suspend",
    ),
    word(
      "suspend suspends suspended suspending",
      "to stop something for a while; to make someone leave school or work for a time as a punishment; to hang from above",
      "暂停；停学；悬挂",
      "The match was {suspended} because of heavy rain.|reserved occupied | He was {suspended} from school for fighting.|released reserved | A lamp was {suspended} from the ceiling.|released mounted",
      "reserve release",
    ),
    word(
      "flow flows flowed flowing",
      "to move along smoothly, like water; a steady movement",
      "流动；流量",
      "The Yangtze River {flows} into the East China Sea.|mounts poses | The new road keeps traffic {flowing}.|posing reserving | There was a steady {flow} of visitors all day.|pose mount",
      "mount pose",
    ),
    word(
      "backward backwards",
      "towards the back; behind others in progress",
      "向后；落后的",
      "Can you count {backwards} from ten?|bound mount | He took a step {backward} and fell into the pool.|bound flow | The village was {backward}, with no roads or electricity.|bound mounted",
      "bound flow",
    ),
    word(
      "bound",
      "certain to happen; going towards a place; forced to do something by a rule or law",
      "必定的；开往……的；受约束的",
      "It's {bound} to rain: look at those clouds.|backward reserved | This train is {bound} for Shanghai.|backward occupied | Doctors are {bound} by law to keep patients' secrets.|occupied released",
      "backward reserved",
    ),
    word(
      "camel camels",
      "a large desert animal with a long neck and one or two humps on its back",
      "骆驼",
      "A {camel} can walk for days without water.|penguin dolphin | We rode {camels} across the Gobi Desert.|penguins dolphins | The {camel} stores fat in its hump.|penguin dolphin",
      "penguin dolphin",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *arise* is to begin to happen, to *mount* is to climb onto or rise, and to *occupy* is to fill or control a place. To *pose* is to cause, ask, or stand for a photo, and to *release* is to let go.",
        "*arise* 是出现，*mount* 是骑上、增加，*occupy* 是占据。*pose* 是造成、摆姿势，*release* 是释放。",
      ),
      meaning: t(
        "To *reserve* is to book or keep for later, to *suspend* is to stop for a while or hang, and to *flow* is to move smoothly. *Backward* means towards the back, *bound* means certain or heading somewhere, and a *camel* is a desert animal.",
        "*reserve* 是预订，*suspend* 是暂停、悬挂，*flow* 是流动。*backward* 是向后的，*bound* 是必定的、开往，*camel* 是骆驼。",
      ),
      spell: t(
        "*Arise* goes *arose*, *arisen*; *occupy* has a double c; *release* is re · LEASE.",
        "*arise* 的变化是 *arose*、*arisen*；*occupy* 有两个 c；*release* 读 re · LEASE。",
      ),
    },
    notes: `
      arise|problems without a plan;a new chance;questions|to arise is to begin to happen; to disappear is to stop being there|arise 是出现；disappear 是消失|occupy/occupied=to occupy is to fill a space or time, and it needs an object=occupy 是占据;reserve=to reserve is to book, and problems don't book anything=reserve 是预订;posed=*posed* needs an object: a problem poses a danger=pose 是造成;suspend=to suspend is to stop something for a while, not to begin=suspend 是暂停|if the need arises · problems arise|*arise* goes *arose*, *arisen*, like *rise*|*arise* 的变化同 *rise*
      mount|riding into the desert;pressure on a team;a TV on the wall|to mount is to climb onto, rise or fix; to dismount is to get off|mount 是骑上、增加；dismount 是下来|posed=to pose is to sit for a photo or to ask, not to climb onto or fix=pose 是摆姿势;reserved=to reserve is to book, not to get on or fix to a wall=reserve 是预订;posing=*pressure is posing* has no object=pose 是造成;reserving=*pressure is reserving* isn't English=reserve 是保留|mount a horse · mounting pressure|*Mount* also names mountains: *Mount Tai*|*Mount* 也用于山名，如 *Mount Tai*
      occupy|a seat;free time;an army in a city|to occupy is to fill or control a place; to empty is to make empty|occupy 是占据；empty 是腾空|mounted=to mount is to climb onto or fix to a wall, not to fill or control=mount 是骑上;released=to release is to let go, the opposite of filling or taking control=release 是释放;reserve=*reserve most of his free time* is to keep it for later, but games fill it now=reserve 是保留;suspend=*suspend his free time* isn't English=suspend 是暂停|occupied seat · occupy a city|*occupy* has a double c|*occupy* 有两个 c
      pose|plastic waste;a photo at the Great Wall;a difficult question|to pose is to cause, ask, or stand for a photo; to answer is to reply|pose 是造成、提出；answer 是回答|arises/arose=to arise is to happen, and it doesn't take an object or stand for a photo=arise 是出现;mounts=*mounts a danger* isn't English=mount 是增加;occupied=*occupied for a photo* isn't English=occupy 是占据;suspended=to suspend is to stop for a while, not to ask=suspend 是暂停|pose a threat · pose for a photo|*pose* rhymes with *nose*|*pose* 和 *nose* 押韵
      release|a bird;a new album;prison|to release is to let go or make public; to catch is to take and hold|release 是释放、发行；catch 是抓住|reserved/reserve=to reserve is to book or keep for later, not to let go or sell to the public=reserve 是预订;occupied/occupy=to occupy is to fill a place, not to let go or put out an album=occupy 是占据;suspended=to suspend is to stop someone for a while, not to let them go free=suspend 是暂停|release a film · be released from|*release* is said re · LEASE|*release* 读 re · LEASE
      reserve|a table for four;front seats;coal|to reserve is to book or keep for later; to cancel is to say you no longer want it|reserve 是预订、保留；cancel 是取消|occupy=to occupy a table is to sit at it, but you book it before you arrive=occupy 是占用;released/release=to release is to let go, not to book or keep=release 是释放;suspend=*suspend the front seats* isn't English=suspend 是暂停;poses=poses are ways of standing for a photo, not supplies of coal=pose 是姿势;mounts=mounts are horses for riding, not coal=mount 是坐骑|reserve a table · in reserve|*reserve* gives *reservation*|*reserve* 派生 *reservation*
      suspend|heavy rain;fighting at school;a lamp|to suspend is to stop for a while, or to hang; to continue is to keep going|suspend 是暂停、悬挂；continue 是继续|reserved=*reserved* means booked, and you can't book a match or a boy from school=reserve 是预订;occupied=*the match was occupied* isn't English=occupy 是占据;released=*released from school* means let go home, not punished, and a released lamp would fall=release 是释放;mounted=*mounted from the ceiling* isn't English: you mount *on* something=mount 是安装|be suspended from · suspend a match|*suspend* gives *suspension*|*suspend* 派生 *suspension*
      flow|the Yangtze;traffic on a new road;visitors all day|to flow is to move smoothly; to stop is to stay still|flow 是流动；stop 是停止|mounts=*a river mounts into the sea* isn't English=mount 是增加;poses=a river doesn't pose, which needs an object=pose 是造成;posing=*keeps traffic posing* isn't English=pose 是摆姿势;reserving=to reserve is to book, and traffic doesn't book anything=reserve 是预订;pose=*a steady pose* is how you stand, not visitors coming=pose 是姿势;mount=*a steady mount of visitors* isn't English=mount 是坐骑|flow into · the flow of|*flow* rhymes with *slow*; *flew* is the past of *fly*|*flow* 和 *slow* 押韵；*flew* 是 *fly* 的过去式
      backward|counting from ten;a step into the pool;a village with no roads|backward means towards the back, or behind others; forward means towards the front|backward 是向后、落后的；forward 是向前|bound=*bound* means sure to, or going to a place, not towards the back=bound 是必定的、开往;mount=*count mount* isn't English=mount 是登上;flow=*a step flow* isn't English=flow 是流动;mounted=*the village was mounted* isn't English=mount 是安装|backward and forward · count backwards|*backwards* with -s is usual after verbs in British English|英式英语动词后常用 *backwards*
      bound|clouds and rain;a train to Shanghai;doctors and secrets|bound to means certain to; likely to means probably will|bound to 是一定会；likely to 是可能会|backward=backward means towards the back, not certain or heading somewhere=backward 是向后的;reserved=*reserved* means booked or kept for someone, not certain=reserve 是预订;occupied=an occupied train is full, but that doesn't say where it's going, and *occupied by law* isn't a duty=occupy 是占用;released=*released by law* means set free, the opposite of a duty=release 是释放|bound to · bound for|*bound* is also the past of *bind*|*bound* 也是 *bind* 的过去式
      camel|days without water;the Gobi Desert;a hump|a camel lives in the desert and has a hump; a horse has no hump|camel 是骆驼；horse 是马|penguin/penguins=penguins live on the ice, have no hump and can't be ridden=penguin 是企鹅;dolphin/dolphins=dolphins live in the sea, not the desert=dolphin 是海豚|ride a camel · a camel's hump|*camel* is CAM · ul, not *caramel*|*camel* 读 CAM · ul
    `,
  },
});

/** topics are the word topics this file adds to B2. */
export const topics: readonly TopicDef[] = [work, tech, school, comfort, move].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [work, tech, school, comfort, move].map((v) => v.batch);
