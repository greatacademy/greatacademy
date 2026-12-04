// C1 words of computers and the net: devices and programs, and the words of life online
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const devices = vocabularyTopic({
  id: "c1-words-computers-and-the-net-1",
  title: t("Computers and the net, 1", "计算机与网络（一）"),
  summary: t(
    "Devices and programs: electronics, programming, functionality, a spreadsheet, a desktop and a toolbar; a touchscreen, a keystroke, a router and reboot.",
    "设备与程序：电子产品、编程、功能、电子表格、桌面和工具栏；触摸屏、按键、路由器和重启。",
  ),
  intro: t(
    "**Electronics** are devices such as phones and computers. **Programming** is writing the instructions that make them work, and a program's **functionality** is what it can do. A **spreadsheet** arranges numbers in rows and columns. Your **desktop** is the main screen of a computer, and a **toolbar** is a row of buttons along the top. On a **touchscreen** you tap instead of typing, but every **keystroke** on a keyboard counts too. A **router** connects your home to the internet, and when something goes wrong, you can **reboot** it.",
    "**electronics**（电子产品）指手机和电脑这样的设备。**programming**（编程）是编写让它们工作的指令，程序的 **functionality**（功能）是它能做什么。**spreadsheet**（电子表格）把数字排成行和列。**desktop**（桌面）是电脑的主屏幕，**toolbar**（工具栏）是顶部的一排按钮。在 **touchscreen**（触摸屏）上你用点按代替打字，而键盘上的每一次 **keystroke**（按键）也都算数。**router**（路由器）把家里连上互联网，出了问题时，你可以 **reboot**（重启）它。",
  ),
  prerequisites: ["c1-words-machines-2"],
  words: [
    word(
      "electronics",
      "devices that use tiny electric circuits, such as phones and computers; the study of them",
      "电子产品；电子学",
      "The shop sells {electronics} such as phones and laptops.|spreadsheets toolbars | Turn off all {electronics} an hour before bed.|spreadsheets toolbars | He studied {electronics} and now designs circuits.|spreadsheets programming",
      "electricity electrics",
    ),
    word(
      "programming",
      "writing the instructions that make a computer do something; the shows on TV or radio",
      "编程；节目编排",
      "{Programming} teaches you to break a problem into small steps.|Functionality Spreadsheet | She learned {programming} by making simple games.|functionality spreadsheet | The channel shows children's {programming} in the mornings.|functionality keystroke",
      "program planning",
    ),
    word(
      "functionality",
      "the things that a program or machine can do",
      "功能；功能性",
      "The new version adds {functionality}, such as sharing files.|electronics programming | The free app has limited {functionality}.|electronics programming | Test the {functionality} of each button before you finish.|electronics programming",
      "function feature",
    ),
    word(
      "spreadsheet spreadsheets",
      "a computer program or page that arranges numbers in rows and columns",
      "电子表格",
      "She kept the club's money in a {spreadsheet}.|toolbar router | The {spreadsheet} adds up each column automatically.|toolbar router | Type the scores into the {spreadsheet}.|toolbar router",
      "database document",
    ),
    word(
      "desktop desktops",
      "the main screen of a computer; a computer that stays on a desk",
      "桌面；台式电脑",
      "Save the file to your {desktop} so you can find it easily.|keystroke router | My {desktop} is covered in icons.|keystroke router | A {desktop} is more powerful than a tablet but can't be carried around.|keystroke router",
      "laptop screen",
    ),
    word(
      "toolbar toolbars",
      "a row of buttons on a computer screen for common actions",
      "工具栏",
      "Click the B on the {toolbar} to make the text bold.|router keystroke | The {toolbar} at the top has buttons for printing and saving.|router keystroke | You can hide the {toolbar} to get more space.|router keystroke",
      "menu taskbar",
    ),
    word(
      "touchscreen touchscreens",
      "a screen that works when you touch it with your finger",
      "触摸屏",
      "On a {touchscreen}, you tap and swipe instead of using a mouse.|router spreadsheet | The museum has a {touchscreen} map of the city.|router spreadsheet | Gloves don't work on most {touchscreens}.|routers spreadsheets",
      "keyboard monitor",
    ),
    word(
      "keystroke keystrokes",
      "one press of a key on a keyboard",
      "击键；按键",
      "With a shortcut, you can copy text in one {keystroke}.|router toolbar | The typist made thousands of {keystrokes} an hour.|routers toolbars | A single wrong {keystroke} deleted the whole paragraph.|router toolbar",
      "keyboard click",
    ),
    word(
      "router routers",
      "a box that connects computers to each other and to the internet",
      "路由器",
      "If the internet stops, try switching the {router} off and on again.|toolbar spreadsheet | The {router} sends the wireless signal around the house.|toolbar spreadsheet | Put the {router} in the middle of the house for the best signal.|toolbar spreadsheet",
      "modem route",
    ),
    word(
      "reboot reboots rebooted rebooting",
      "to switch a computer off and on again; to start something again in a new way",
      "重启；重新启动",
      "{Reboot} your computer after installing the update.|Program Desktop | The tablet froze, so I {rebooted} it.|programmed desktop | The company wants to {reboot} its old cartoon for a new audience.|program desktop",
      "restart reload",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Electronics* are the devices; *programming* makes them work; *functionality* is what they can do; a *spreadsheet* holds numbers in rows and columns.",
        "*electronics* 是设备；*programming* 让它们工作；*functionality* 是它们的功能；*spreadsheet* 把数字排成行列。",
      ),
      meaning: t(
        "The *desktop* is the main screen, a *toolbar* a row of buttons, a *touchscreen* works by touch, a *keystroke* is one key press, a *router* brings the internet, and to *reboot* is to restart.",
        "*desktop* 是主屏幕，*toolbar* 是一排按钮，*touchscreen* 用手触控，*keystroke* 是一次按键，*router* 连接互联网，*reboot* 是重启。",
      ),
      spell: t(
        "*Electronics* takes a plural verb for devices; *programming* doubles the m; *router* is ROW · ter in American English.",
        "指设备时 *electronics* 用复数动词；*programming* 双写 m；美式英语 *router* 读 ROW · ter。",
      ),
    },
    notes: `
      electronics|phones and laptops in a shop;before bed;designing circuits|electronics are devices with circuits; electricity is the power|electronics 是电子产品；electricity 是电|spreadsheets=a shop doesn't sell number pages like phones, and you don't turn off spreadsheets before bed=spreadsheet 是电子表格;toolbars=toolbars are rows of buttons on a screen, not devices=toolbar 是工具栏;programming=studying how to write code doesn't mean designing circuits=programming 是编程|consumer electronics · study electronics|*electron* gives *electronics*|*electron* 派生 *electronics*
      programming|breaking problems into steps;making games;children's TV|programming is writing code; planning is deciding what to do|programming 是编程；planning 是计划|Functionality/functionality=what a program can do isn't a skill you learn by making games=functionality 是功能;Spreadsheet/spreadsheet=*spreadsheet teaches you* isn't English without *a*=spreadsheet 是电子表格;keystroke=*children's keystroke* isn't TV shows=keystroke 是按键|computer programming · learn programming|*program* doubles the m: *programming*|*programming* 双写 m
      functionality|a new version that shares files;a free app;each button|functionality is all that something can do; a feature is one thing it does|functionality 是功能；feature 是特点|electronics=*adds electronics, such as sharing files* isn't English, and an app has no electronics=electronics 是电子产品;programming=*limited programming* or *the programming of each button* misses what they can do=programming 是编程|limited functionality · add functionality|*function* + *-ality*|*function* 加 *-ality*
      spreadsheet|a club's money;adding columns;typing scores|a spreadsheet has rows and columns; a document is mostly text|spreadsheet 是电子表格；document 是文档|toolbar=you can't keep money or type scores in a row of buttons=toolbar 是工具栏;router=a router sends signals, it doesn't add up columns=router 是路由器|in a spreadsheet · a spreadsheet program|*spread* + *sheet*|*spread* 加 *sheet*
      desktop|saving a file;icons;more powerful than a tablet|a desktop stays on a desk; a laptop can be carried|desktop 是台式电脑、桌面；laptop 是笔记本电脑|keystroke=you can't save a file to one key press or cover it in icons=keystroke 是按键;router=you don't save files to a router, and it isn't compared with a tablet for power=router 是路由器|a desktop computer · on the desktop|*desk* + *top*|*desk* 加 *top*
      toolbar|making text bold;printing and saving;more space|a toolbar is a row of buttons; a menu is a list you open|toolbar 是工具栏；menu 是菜单|router=a router has no B button for bold text=router 是路由器;keystroke=*the keystroke at the top* isn't a row of buttons=keystroke 是按键|on the toolbar · hide the toolbar|*tool* + *bar*|*tool* 加 *bar*
      touchscreen|tapping and swiping;a museum map;gloves|a touchscreen works by touch; a monitor is any screen|touchscreen 是触摸屏；monitor 是显示器|router/routers=you don't tap a router like a screen, and gloves don't matter to routers=router 是路由器;spreadsheet/spreadsheets=a page of numbers isn't a screen you touch=spreadsheet 是电子表格|a touchscreen phone · tap the touchscreen|*touch* + *screen*|*touch* 加 *screen*
      keystroke|copying in one;a typist;a wrong key that deleted|a keystroke is one key press; a click is one press of a mouse|keystroke 是按键；click 是鼠标点击|router/routers=*copy text in one router* isn't English, and a typist doesn't make routers=router 是路由器;toolbar/toolbars=a typist doesn't make toolbars an hour, and *one wrong toolbar* isn't English=toolbar 是工具栏|a single keystroke · save keystrokes|*key* + *stroke*|*key* 加 *stroke*
      router|switching off and on;a wireless signal;the middle of the house|a router shares the internet around; a modem connects to the provider|router 是路由器；modem 是调制解调器|toolbar=a row of buttons doesn't send a signal or stop the internet=toolbar 是工具栏;spreadsheet=a number page can't send a wireless signal=spreadsheet 是电子表格|reset the router · a wireless router|American ROW · ter, British ROO · ter|美式 ROW · ter，英式 ROO · ter
      reboot|after an update;a frozen tablet;an old cartoon|reboot is to switch off and on; reload is to open a page again|reboot 是重启；reload 是重新加载|Program/program/programmed=writing code for a computer isn't switching it off and on=program 是编程;Desktop/desktop=*desktop your computer* isn't English=desktop 是桌面|reboot a computer · a reboot of|*re-* + *boot*|*re-* 加 *boot*
    `,
  },
});

const online = vocabularyTopic({
  id: "c1-words-computers-and-the-net-2",
  title: t("Computers and the net, 2", "计算机与网络（二）"),
  summary: t(
    "Life online: cyberspace, a hyperlink, a login, unsubscribe, a paywall and antivirus; digitize, paperless, unplug and recharge.",
    "网络生活：网络空间、超链接、登录、退订、付费墙和杀毒软件；数字化、无纸化、拔掉插头和充电。",
  ),
  intro: t(
    "**Cyberspace** is the world of the internet. You click a **hyperlink** to jump to another page, and you need a **login** to enter your account. If you get too many emails from a shop, you can **unsubscribe**. A news site with a **paywall** lets you read only if you pay, and **antivirus** software protects your computer. Libraries **digitize** old books so anyone can read them online, and many offices are going **paperless**. Sometimes it's good to **unplug** for a day, and to **recharge** your own energy as well as your phone.",
    "**cyberspace**（网络空间）是互联网的世界。点击 **hyperlink**（超链接）可以跳到另一个页面，进入账户需要 **login**（登录信息）。如果某家店给你发太多邮件，你可以 **unsubscribe**（退订）。设有 **paywall**（付费墙）的新闻网站要付费才能阅读，**antivirus**（杀毒）软件保护你的电脑。图书馆把旧书 **digitize**（数字化），让人人都能在网上阅读，许多办公室正在走向 **paperless**（无纸化）。有时候 **unplug**（断网）一天是好事，既给手机也给自己 **recharge**（充电）。",
  ),
  prerequisites: ["c1-words-computers-and-the-net-1"],
  words: [
    word(
      "cyberspace",
      "the world of computer networks and the internet, thought of as a place",
      "网络空间；赛博空间",
      "Messages travel through {cyberspace} in seconds.|paywall antivirus | Be as polite in {cyberspace} as you are face to face.|paywall antivirus | A rumor can spread across {cyberspace} overnight.|paywall antivirus",
      "internet website",
    ),
    word(
      "hyperlink hyperlinks",
      "a word or picture on a web page that takes you to another page when you click it",
      "超链接",
      "Click the {hyperlink} to read the full story.|paywall login | The blue, underlined words are {hyperlinks}.|paywalls logins | Add a {hyperlink} to your homework so the teacher can check the source.|paywall login",
      "link hyperactive",
    ),
    word(
      "login logins",
      "the name and password you use to enter an account; the act of entering it",
      "登录；登录信息",
      "Never share your {login} with anyone.|hyperlink paywall | Your {login} details were sent to your email.|hyperlink paywall | The site asks for a {login} before you can comment.|paywall hyperlink",
      "password account",
    ),
    word(
      "unsubscribe unsubscribes unsubscribed unsubscribing",
      "to stop getting emails, a magazine or a service that you signed up for",
      "退订；取消订阅",
      "Click here to {unsubscribe} from our emails.|unplug digitize | I {unsubscribed} from the channel because it posted too often.|unplugged digitized | You can {unsubscribe} at any time.|unplug recharge",
      "cancel subscribe",
    ),
    word(
      "paywall paywalls",
      "a part of a website that you can only read if you pay",
      "付费墙",
      "Most of the newspaper's articles are behind a {paywall}.|hyperlink login | The {paywall} lets you read three stories a month for free.|hyperlink login | Some research is hidden behind {paywalls}, so students can't read it.|hyperlinks logins",
      "subscription firewall",
    ),
    word(
      "antivirus",
      "software that finds and removes harmful programs from a computer",
      "杀毒软件；防病毒的",
      "Install {antivirus} software to protect your laptop.|paperless rechargeable | The {antivirus} program found a harmful file and deleted it.|paperless rechargeable | Keep your {antivirus} up to date.|paperless cyberspace",
      "firewall vaccine",
    ),
    word(
      "digitize digitizes digitized digitizing",
      "to turn pictures, texts or sound into a form a computer can use",
      "数字化",
      "The library is {digitizing} its old maps so anyone can see them online.|unplugging recharging | We {digitized} Grandma's old photos.|unplugged recharged | Many schools have {digitized} their records.|unplugged recharged",
      "digital scan",
    ),
    word(
      "paperless",
      "using computers instead of paper",
      "无纸化的",
      "Our office went {paperless} last year: everything is on screen.|antivirus rechargeable | Choose {paperless} bills to save trees.|antivirus rechargeable | A {paperless} classroom uses tablets instead of exercise books.|cyberspace rechargeable",
      "digital paperback",
    ),
    word(
      "unplug unplugs unplugged unplugging",
      "to take a plug out of a socket; to stop using phones and computers for a while",
      "拔掉插头；断开网络",
      "{Unplug} the charger when your phone is full.|Unsubscribe Digitize | We {unplugged} for a weekend and went camping without phones.|digitized unsubscribed | Always {unplug} a machine before you clean it.|digitize unsubscribe",
      "switch disconnect",
    ),
    word(
      "recharge recharges recharged recharging rechargeable",
      "to fill a battery with electricity again; to rest and get your energy back",
      "充电；恢复精力",
      "{Recharge} your phone before the trip.|Unsubscribe Digitize | A long walk helps me {recharge} after a busy week.|unsubscribe digitize | These batteries are {rechargeable}, so you don't throw them away.|paperless antivirus",
      "charge refill",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Cyberspace* is the online world; a *hyperlink* takes you to a page, a *login* opens an account, and you *unsubscribe* from emails you don't want.",
        "*cyberspace* 是网络世界；*hyperlink* 带你去另一页，*login* 打开账户，不想要的邮件可以 *unsubscribe*。",
      ),
      meaning: t(
        "A *paywall* asks you to pay, *antivirus* protects, to *digitize* is to make digital, *paperless* uses no paper, and you *unplug* and *recharge*.",
        "*paywall* 要你付费，*antivirus* 起保护作用，*digitize* 是数字化，*paperless* 是不用纸，还有 *unplug* 和 *recharge*。",
      ),
      spell: t(
        "*Login* is a noun; the verb is two words, *log in*; *digitize* is *digitise* in British English.",
        "*login* 是名词；动词是两个词 *log in*；*digitize* 英式拼作 *digitise*。",
      ),
    },
    notes: `
      cyberspace|messages in seconds;being polite;a rumor overnight|cyberspace is the online world as a place; the internet is the network|cyberspace 是网络空间；internet 是互联网|paywall=messages don't travel through a payment barrier, and you aren't polite in one=paywall 是付费墙;antivirus=messages don't travel through protective software, and rumors don't spread across it=antivirus 是杀毒软件|in cyberspace · across cyberspace|*cyber-* is about computers|*cyber-* 与计算机有关
      hyperlink|the full story;blue underlined words;a source for homework|a hyperlink is one clickable link; hyperactive means too active|hyperlink 是超链接；hyperactive 是多动的|paywall/paywalls=clicking a payment barrier doesn't open the story, and blue words aren't paywalls=paywall 是付费墙;login/logins=a login is a name and password, not underlined words or a source=login 是登录信息|click a hyperlink · add a hyperlink|*hyper-* means beyond|*hyper-* 意为超越
      login|never share;sent to email;before commenting|login is a noun; *log in* is the verb|login 是名词；log in 是动词|hyperlink=sharing a link is often fine, but this is the private name and password=hyperlink 是超链接;paywall=*your paywall details* isn't English, and a site doesn't ask for a paywall=paywall 是付费墙|login details · a login page|the verb is two words: *log in*|动词是两个词 *log in*
      unsubscribe|our emails;a channel that posted too often;any time|unsubscribe is to stop getting something; cancel is to stop an order|unsubscribe 是退订；cancel 是取消|unplug/unplugged=*unplug from our emails* isn't English=unplug 是拔掉插头;digitize/digitized=making something digital isn't stopping a service you signed up for=digitize 是数字化;recharge=you don't recharge from a service at any time=recharge 是充电|unsubscribe from · click to unsubscribe|*un-* + *subscribe*|*un-* 加 *subscribe*
      paywall|newspaper articles;three free stories;hidden research|a paywall makes you pay to read; a firewall blocks harmful traffic|paywall 是付费墙；firewall 是防火墙|hyperlink/hyperlinks=articles aren't kept behind a clickable link, and a link doesn't count your free stories=hyperlink 是超链接;login/logins=*behind a login* means you must sign in, not pay=login 是登录信息|behind a paywall · a news paywall|*pay* + *wall*|*pay* 加 *wall*
      antivirus|protecting a laptop;deleting a harmful file;up to date|antivirus finds harmful programs; a firewall blocks attacks|antivirus 是杀毒软件；firewall 是防火墙|paperless=*paperless software* doesn't protect a laptop=paperless 是无纸化的;rechargeable=*rechargeable software* isn't English=rechargeable 是可充电的;cyberspace=you can't keep cyberspace up to date=cyberspace 是网络空间|antivirus software · update your antivirus|*anti-* + *virus*|*anti-* 加 *virus*
      digitize|old maps online;Grandma's photos;school records|digitize is to make digital; scan is one way to do it|digitize 是数字化；scan 是扫描|unplugging/unplugged=a library doesn't put maps online by unplugging them=unplug 是拔掉插头;recharging/recharged=maps, photos and records don't take electricity=recharge 是充电|digitize photos · digitized records|British *digitise*|英式拼作 *digitise*
      paperless|an office on screen;bills that save trees;tablets in class|paperless uses no paper; paperback is a soft-covered book|paperless 是无纸化的；paperback 是平装书|antivirus=an office doesn't *go antivirus*, and *antivirus bills* isn't English=antivirus 是杀毒软件;rechargeable=bills and offices aren't rechargeable=rechargeable 是可充电的;cyberspace=*a cyberspace classroom* isn't English=cyberspace 是网络空间|go paperless · paperless billing|*paper* + *-less*|*paper* 加 *-less*
      unplug|a full phone;a weekend camping;cleaning a machine|unplug is to take out the plug; disconnect is to break any connection|unplug 是拔掉插头；disconnect 是断开|Unsubscribe/unsubscribed/unsubscribe=you don't unsubscribe a charger or a machine=unsubscribe 是退订;Digitize/digitized/digitize=you don't make a charger digital=digitize 是数字化|unplug the charger · unplug for a while|*un-* + *plug*|*un-* 加 *plug*
      recharge|a phone before a trip;a long walk;batteries you keep|recharge is to fill with power again; charge is to fill with power|recharge 是充电；charge 是充电、收费|Unsubscribe/unsubscribe=you don't stop a phone's emails before a trip, and walking doesn't unsubscribe you=unsubscribe 是退订;Digitize/digitize=you don't make a phone digital before a trip=digitize 是数字化;paperless=batteries aren't paperless=paperless 是无纸化的;antivirus=antivirus is software, and batteries take power=antivirus 是杀毒软件|recharge a battery · rechargeable batteries|*re-* + *charge*|*re-* 加 *charge*
    `,
  },
});

/** topics are the word topics of computers and the net. */
export const topics: readonly TopicDef[] = [devices, online].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [devices, online].map((v) => v.batch);
