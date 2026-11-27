// The words of units 7 to 12 of level 5 (docs/chinese-curriculum.md §8.4), in the format of level 3 (../level-3/word-data.ts).

import type { LevelWordBatch } from "../level-2/level.ts";

/** wordBatchesB are the 53 word batches of units 7 to 12 of level 5, in teaching order. */
export const wordBatchesB: readonly LevelWordBatch[] = [
  // The World
  {
    theme: ["Continents and Oceans", "大洲和大洋"],
    data: `
亚洲 | yà zhōu | Asia | 世界上最大的洲，中国就在这里 | 中国、日本和印度都在＿＿。 | 东南亚
欧洲 | ōu zhōu | Europe | 法国、意大利等国家所在的洲 | 法国和意大利都在＿＿。
非洲 | fēi zhōu | Africa | 世界第二大的洲，在欧洲的南边 | ＿＿是世界第二大洲，那里有很多野生动物。
北美洲 | běi měi zhōu | North America | 美国和加拿大所在的洲 | 加拿大和美国都在＿＿。
南美洲 | nán měi zhōu | South America | 巴西等国家所在的洲 | 巴西是＿＿最大的国家。
大洋洲 | dà yáng zhōu | Oceania | 澳大利亚和太平洋上很多岛国所在的洲 | 澳大利亚和太平洋上的很多岛国都在＿＿。
南极洲 | nán jí zhōu | Antarctica | 地球最南边的洲 | ＿＿是世界上最冷的地方，到处都是冰。
印度洋 | yìn dù yáng | the Indian Ocean | 亚洲、非洲和大洋洲之间的大洋 | ＿＿在亚洲、非洲和大洋洲之间。
北冰洋 | běi bīng yáng | the Arctic Ocean | 地球最顶端、终年封冻的大海 | ＿＿在地球的最北边，一年中大部分时间都被冰盖着。
东南亚 | dōng nán yà | Southeast Asia | 泰国、新加坡、菲律宾、印尼所在的地区 | 越南和马来西亚都在＿＿。 | 亚洲
`,
  },
  {
    theme: ["Countries", "国家"],
    data: `
德国 | dé guó | Germany | 欧洲中部的一个国家 | 在＿＿，大部分人说德语。
俄罗斯 | é luó sī | Russia | 世界上国土最大的国家 | ＿＿是世界上国土最大的国家。
韩国 | hán guó | South Korea | 朝鲜半岛南部的国家 | ＿＿在朝鲜半岛的南部。
澳大利亚 | ào dà lì yà | Australia | 大洋洲最大的国家 | ＿＿是大洋洲最大的国家，十二月正是那里的夏天。
巴西 | bā xī | Brazil | 南美洲最大的国家 | ＿＿是南美洲最大的国家，很多孩子从小就爱踢足球。
意大利 | yì dà lì | Italy | 欧洲南部的一个国家，首都是罗马 | 罗马是＿＿的首都。
西班牙 | xī bān yá | Spain | 欧洲西南部的一个国家 | ＿＿的首都是马德里。
加拿大 | jiā ná dà | Canada | 美国北边的国家 | ＿＿在美国的北边，冬天很冷。
墨西哥 | mò xī gē | Mexico | 美国南边的国家 | ＿＿在美国的南边，那里的人说西班牙语。
印度 | yìn dù | India | 中国西南边的一个人口很多的国家 | ＿＿在中国的西南边，是世界上人口最多的国家之一。
`,
  },
  {
    theme: ["Languages of the World", "世界的语言"],
    data: `
法语 | fǎ yǔ | French | 巴黎一带的人说的话 | 在法国和加拿大的一些地方，人们说＿＿。
德语 | dé yǔ | German | 柏林一带的人说的话 | 他要去德国读大学，所以在学＿＿。
俄语 | é yǔ | Russian | 莫斯科一带的人说的话 | 在俄罗斯，大家都说＿＿。
韩语 | hán yǔ | Korean | 韩国人说的语言 | 她喜欢看韩国电视剧，所以开始学＿＿。
日语 | rì yǔ | Japanese | 东京一带的人说的话 | 她想去东京留学，正在学＿＿。
西班牙语 | xī bān yá yǔ | Spanish | 马德里和南美洲很多地方的人说的话 | 墨西哥人说＿＿。
意大利语 | yì dà lì yǔ | Italian | 意大利人说的语言 | 在罗马，人们说＿＿。
方言 | fāng yán | dialect | 某个地方的人说的跟普通话不同的话 | 上海人在家常常说上海话，这是一种＿＿。
双语 | shuāng yǔ | bilingual | 用两种语言的 | 这所学校用中文和英文上课，是一所＿＿学校。
官方语言 | guān fāng / yǔ yán | official language | 一个国家或组织正式使用的话 | 联合国有六种＿＿，中文是其中之一。
`,
  },
  {
    theme: ["Living Abroad", "在国外生活"],
    data: `
移居 | yí jū | to move to live elsewhere | 搬到别的地方长期生活 | 他们一家十年前＿＿到了加拿大。
入境 | rù jìng | to enter a country | 从外国进入本国 | 飞机到了上海，他先办了＿＿手续，再去拿行李。 | 出境
出境 | chū jìng | to leave a country | 离开本国去外国 | 他在机场办好了＿＿手续，就上了去法国的飞机。 | 入境
定居 | dìng jū | to settle | 在一个地方长期住下来 | 他大学毕业后，在加拿大＿＿了下来。
华人 | huá rén | ethnic Chinese | 中国人和祖先是中国人的人 | 这个城市有很多＿＿，街上常常能听到中文。
海外 | hǎi wài | overseas | 国外 | 他在＿＿生活了二十年，最近才回国。 | 异国
外籍 | wài jí | of foreign nationality | 有外国国籍的 | 这所大学有很多＿＿老师。
异国 | yì guó | foreign land | 别的国家 | 一个人在＿＿生活，常常会想家。 | 海外
时差 | shí chā | time difference | 两个地方时间的差别 | 北京和东京有一个小时的＿＿。
当地人 | dāng dì rén | local people | 住在那个地方的人 | 在国外旅行时，可以向＿＿问路。
`,
  },
  {
    theme: ["Meeting Other Cultures", "文化交流"],
    data: `
差异 | chā yì | difference | 不同的地方 | 两个国家的饮食习惯有很大的＿＿。
刻板印象 | kè bǎn / yìn xiàng | stereotype | 对某一种人固定、简单的看法 | 认为某个国家的人都一样，这是一种＿＿。
好奇心 | hào qí xīn | curiosity | 想知道新东西的心情 | 孩子的＿＿很强，什么都想问一问。
包容 | bāo róng | tolerant | 心胸宽大，能接受不同的人和事 | 一个＿＿的社会，能接受不同的文化。 | 多元
多元 | duō yuán | diverse | 有很多不同的成分 | 这个城市的文化很＿＿，有来自世界各地的人。 | 包容
入乡随俗 | rù xiāng - suí sú | when in Rome, do as the Romans do | 到一个地方就按那里的习惯做 | 到了别的国家，要＿＿，尊重当地的习惯。
冲突 | chōng tū | conflict | 互相对立，合不来 | 两种文化之间有时会发生＿＿。
融入 | róng rù | to blend into | 进入并成为其中的一部分 | 他来中国两年了，已经＿＿了这里的生活。
见识 | jiàn shi | knowledge from experience | 见过和知道的东西 | 出国旅行可以增长＿＿。
跨文化 | kuà wén huà | cross-cultural | 不同文化之间的 | 在外国公司工作，需要＿＿交流的能力。
`,
  },
  {
    theme: ["Diplomacy", "外交"],
    data: `
外交 | wài jiāo | diplomacy | 国家和国家之间的往来 | 两国通过＿＿的办法解决了这个问题。 | 双边
大使 | dà shǐ | ambassador | 一个国家派到别国的最高代表 | 他在法国当了五年的中国＿＿。
大使馆 | dà shǐ guǎn | embassy | 一个国家在别国首都的代表机构 | 你要去哪个国家留学，就要先去那个国家的＿＿办签证。 | 领事馆
领事馆 | lǐng shì guǎn | consulate | 一个国家在别国的城市里保护本国公民的机构 | 美国在上海有一个＿＿，美国的大使馆在北京。 | 大使馆
建交 | jiàn jiāo | to establish diplomatic relations | 两个国家开始正式往来 | 中国和法国在一九六四年＿＿。
友谊 | yǒu yì | friendship | 朋友之间的感情 | 我们两国人民之间有很深的＿＿。
双边 | shuāng biān | bilateral | 两个方面的 | 两国领导人见了面，讨论了＿＿关系。 | 外交
邻国 | lín guó | neighbouring country | 挨着的国家 | 中国有十四个陆上＿＿。
往来 | wǎng lái | dealings | 互相来往 | 这两个城市之间的＿＿越来越多。
出访 | chū fǎng | to visit abroad | 到外国去访问 | 国家领导人下个月将＿＿欧洲三国。
`,
  },
  {
    theme: ["International Organizations", "国际组织"],
    data: `
联合国 | lián hé guó | the United Nations | 世界上大多数国家参加的国际组织 | ＿＿成立于一九四五年。
组织 | zǔ zhī | organization; to organize | 按一定的目的结合起来的集体；安排 | 学校＿＿学生去参观博物馆。
成员国 | chéng yuán guó | member state | 参加某个组织的国家 | 联合国现在有一百九十三个＿＿。
总部 | zǒng bù | headquarters | 组织或公司最重要的办公地方 | 这家公司的＿＿在北京，在上海也有办公室。
秘书长 | mì shū zhǎng | secretary-general | 组织里负责日常工作的最高领导 | 联合国的＿＿每五年选一次。
机构 | jī gòu | institution | 办事的单位 | 医院和学校都是为大家服务的＿＿。 | 组织
红十字会 | hóng shí zì huì | the Red Cross | 帮助受伤的人和受灾的人的国际组织 | ＿＿常常在发生灾难的地方帮助受伤的人。
欧盟 | ōu méng | the European Union | 英法德意等许多国家组成的联合组织 | ＿＿是由很多欧洲国家组成的组织。
联盟 | lián méng | alliance | 几个国家或团体为了共同的目的结合在一起 | 几家航空公司组成了一个＿＿，乘客可以换着坐这几家的飞机。 | 组织
义工 | yì gōng | volunteer worker | 不要钱帮忙做事的人 | 星期六他去医院当＿＿，帮病人拿东西，不要一分钱。
`,
  },
  {
    theme: ["Cooperation", "合作"],
    data: `
协议 | xié yì | agreement | 双方商量后定下来的条文 | 两家公司签了一份合作＿＿。 | 条约
协商 | xié shāng | to consult | 一起商量 | 这个问题，双方正在＿＿解决。
条约 | tiáo yuē | treaty | 国家之间签订的条文 | 两国签订了和平＿＿。 | 协议
一致 | yī zhì | in agreement | 没有不同，一样 | 大家的意见很＿＿，都同意这个计划。
共识 | gòng shí | consensus | 大家一致的看法 | 经过讨论，大家的看法慢慢接近，最后形成了＿＿。
共赢 | gòng yíng | win-win | 双方都得到好处 | 合作的目的是＿＿，不是一方赚钱，一方吃亏。 | 互利
互利 | hù lì | mutually beneficial | 互相都有好处 | 两国的贸易是＿＿的。 | 共赢
联手 | lián shǒu | to join forces | 一起做一件事 | 几个国家的科学家＿＿研究这种病。
互访 | hù fǎng | to exchange visits | 互相访问 | 两所学校的学生每年都会＿＿，到对方的学校学习。
伙伴关系 | huǒ bàn / guān xì | partnership | 合作的关系 | 两国建立了友好的＿＿，一起发展经济。
`,
  },
  {
    theme: ["Globalization", "全球化"],
    data: `
全球化 | quán qiú huà | globalization | 世界各国越来越紧地连在一起 | 在＿＿的今天，各国的经济联系越来越紧。 | 一体化 国际化
国际化 | guó jì huà | internationalization | 变得有国际的特点 | 这所大学越来越＿＿，有很多外国学生和老师。
地球村 | dì qiú cūn | global village | 像一个村子一样的世界 | 有了网络，世界变成了一个＿＿。
跨国 | kuà guó | transnational | 超越本土边界、涉及好几个邦的 | 他在一家＿＿公司工作，这家公司在二十个国家都有办公室。
进出口 | jìn chū kǒu | import and export | 进口和出口 | 这家公司做＿＿生意，常常跟外国打交道。
一体化 | yī tǐ huà | integration | 合成一个整体 | 经济＿＿让欧洲国家之间的联系更紧了。
本土 | běn tǔ | local; homegrown | 本国的，本地的 | 这家咖啡店是中国＿＿的品牌。
多样化 | duō yàng huà | diversification | 变得有很多不同的样子 | 现在人们的生活方式越来越＿＿了。 | 国际化
影响力 | yǐng xiǎng lì | influence | 能改变别人想法和做法的本事 | 这位歌手在年轻人中很有＿＿。
世界各地 | shì jiè / gè dì | all over the world | 世界上的每个地方 | 来自＿＿的学生在这里学习中文。
`,
  },
  // Business and Management
  {
    theme: ["Companies", "企业"],
    data: `
企业家 | qǐ yè jiā | entrepreneur | 开办和经营企业的人 | 他是一位有名的＿＿，开了三家大公司。
集团 | jí tuán | group (of companies) | 由很多公司组成的大企业 | 这家＿＿下面有二十多家公司。
私营 | sī yíng | privately run | 个人出钱开办和经营的 | 这家小饭店是＿＿的，是老板一个人出钱开的。 | 民营
国有 | guó yǒu | state-owned | 属于国家的 | 这家公司属于国家，是一家＿＿企业。
民营 | mín yíng | non-state-run | 不是国家开办的 | ＿＿企业不是国家办的，是一些人自己出钱办的。 | 私营
创办 | chuàng bàn | to found | 开始办（学校、公司等） | 这所大学是一百年前＿＿的。
中小企业 | zhōng xiǎo / qǐ yè | small and medium-sized enterprises | 规模不大的企业 | 很多＿＿只有几十个员工。
分公司 | fēn gōng sī | branch company | 总公司在别的地方开的公司 | 这家公司在上海和广州都有＿＿。
上市 | shàng shì | to go public; to come on the market | 股票开始在股市上买卖；新产品开始卖 | 这家公司的股票去年在股市＿＿了。
外企 | wài qǐ | foreign company | 外国人开办的企业 | 他在一家＿＿工作，常常要说英语。
`,
  },
  {
    theme: ["Leaders and Staff", "领导和员工"],
    data: `
董事长 | dǒng shì zhǎng | chairman of the board | 董事会里最高的领导 | 董事会开会的时候，由＿＿主持。 | 总经理
董事会 | dǒng shì huì | board of directors | 股东选出来决定公司大事的组织 | 这个计划要先由＿＿同意。 | 管理层
总经理 | zǒng jīng lǐ | general manager | 公司里管日常工作的最高的人 | 他是公司的＿＿，全公司的日常工作都由他来管。
管理层 | guǎn lǐ céng | management | 公司里负责管理的那些人 | 员工们向＿＿提出了自己的意见。 | 董事会
基层 | jī céng | grassroots level | 最下面的一层 | 他从＿＿做起，一步一步当上了经理。
下属 | xià shǔ | subordinate | 在自己下面工作的人 | 他对＿＿很好，大家都愿意跟他一起工作。
领导力 | lǐng dǎo lì | leadership | 带领别人的能力 | 当经理需要很强的＿＿。
授权 | shòu quán | to authorize | 把权力交给别人 | 经理＿＿他代表公司签合同。
分工 | fēn gōng | division of labour | 把工作分给不同的人 | 我们三个人＿＿合作，一个人写，一个人画，一个人做。
沟通 | gōu tōng | to communicate | 互相交流想法，让对方了解 | 有了问题，大家要多＿＿，不要放在心里。
`,
  },
  {
    theme: ["Strategy and Decisions", "战略和决策"],
    data: `
战略 | zhàn lüè | strategy | 全面、长期的计划 | 公司制定了未来十年的发展＿＿。 | 方案
决策 | jué cè | decision | 决定的办法或计划 | 这个重要的＿＿是总经理做的。
制度 | zhì dù | system of rules | 大家都要遵守的规定 | 公司有严格的请假＿＿。
落实 | luò shí | to put into effect | 让计划真的做到 | 计划已经定好了，现在要认真＿＿。
督促 | dū cù | to urge | 看着并催别人做事 | 经理常常＿＿大家准时完成工作。
协调 | xié tiáo | to coordinate | 让各方面合得好 | 两个部门有矛盾，经理正在＿＿。 | 配合
手段 | shǒu duàn | means | 做事用的办法 | 为了让更多人买，公司用了很多＿＿。
方案 | fāng àn | plan; proposal | 做事的具体计划 | 大家提出了三个＿＿，最后选了第二个。 | 战略
调整 | tiáo zhěng | to adjust | 改变一下，让它更合适 | 天气变了，我们要＿＿一下旅行计划。
配合 | pèi hé | to cooperate | 各方面一起做好一件事 | 这个工作需要大家互相＿＿才能做好。 | 协调
`,
  },
  {
    theme: ["Careers in a Company", "在公司工作"],
    data: `
人力资源 | rén lì / zī yuán | human resources | 公司里管招人和员工事务的部门 | 他在＿＿部工作，负责招聘新员工。
离职 | lí zhí | to leave one's job | 离开工作的单位 | 他上个月＿＿了，现在在找新工作。 | 跳槽 解雇
跳槽 | tiào cáo | to change jobs | 离开原来的单位去别的单位工作 | 他觉得工资太低，就＿＿去了另一家公司。 | 离职
薪资 | xīn zī | pay | 工资 | 这家公司的＿＿很高，假期也多。
业绩 | yè jì | performance | 工作上取得的成绩 | 他今年的＿＿很好，卖出了很多产品。 | 提成
考核 | kǎo hé | to assess | 检查工作做得怎么样 | 公司每年十二月都要＿＿员工的工作。
晋升 | jìn shēng | to be promoted | 升到更高的职位 | 他工作很努力，很快就＿＿为经理了。
提成 | tí chéng | commission | 按卖出的钱数拿到的一部分钱 | 他每卖出一辆车，就能拿到一些＿＿。 | 业绩
解雇 | jiě gù | to dismiss | 不再让他在单位工作 | 他上班常常迟到，被公司＿＿了。 | 裁员 离职
裁员 | cái yuán | to lay off staff | 减少员工的人数 | 公司今年生意不好，只好＿＿三百人。 | 解雇
`,
  },
  {
    theme: ["Meetings", "会议"],
    data: `
议程 | yì chéng | agenda | 会议上要讨论的事情和顺序 | 今天会议的＿＿有三项：总结、计划和其他事情。 | 议题
报告 | bào gào | report | 向上级说明情况的文字或讲话 | 他写了一份关于市场的＿＿，交给了经理。
提议 | tí yì | to propose | 提出意见让大家讨论 | 我＿＿明天下午再开一次会。
日程 | rì chéng | schedule | 每天要做的事的安排 | 经理这个星期的＿＿很满，没有时间见你。
主持 | zhǔ chí | to chair; to host | 负责掌握会议或节目的进行 | 今天的会由王经理＿＿。
弃权 | qì quán | to abstain | 放弃自己的权利，不参加选择 | 投票的时候，他不同意也不反对，选择了＿＿。
表决 | biǎo jué | to vote on | 用举手等办法作决定 | 这个方案要由大家举手＿＿。
议题 | yì tí | topic of discussion | 会议讨论的题目 | 这次会议的主要＿＿是怎么提高产品质量。 | 议程
出席 | chū xí | to attend | 参加会议或活动 | 有一百多位代表＿＿了这次大会。
发布会 | fā bù huì | launch event; press conference | 对外宣告消息或新产品的活动 | 公司开了一个新产品＿＿，很多记者都来了。
`,
  },
  {
    theme: ["Marketing", "营销"],
    data: `
营销 | yíng xiāo | marketing | 推广和卖产品 | 他在公司负责＿＿，想办法让更多的人买我们的产品。 | 推广 促销
推广 | tuī guǎng | to promote | 让更多人知道和使用 | 学校正在＿＿一种新的学习方法。 | 营销
促销 | cù xiāo | sales promotion | 用打折等办法让东西卖得更多 | 商店正在做＿＿活动，很多东西打五折。 | 推广
包装 | bāo zhuāng | packaging | 包东西用的纸、袋子等 | 这个礼物的＿＿很漂亮。
消费者 | xiāo fèi zhě | consumer | 买东西、用东西的人 | 产品的质量有问题，＿＿可以要求退货。
售后 | shòu hòu | after-sales | 卖出以后（的服务） | 这家店的＿＿服务很好，东西坏了可以免费修。
市场调查 | shì chǎng / diào chá | market research | 了解顾客需求的调查 | 推出新产品以前，公司做了＿＿。
问卷 | wèn juàn | questionnaire | 写着问题让人回答的纸 | 请大家填一下这份＿＿，告诉我们您的意见。
口碑 | kǒu bēi | word of mouth | 大家口头上的评价 | 这家饭馆的＿＿很好，吃过的人都说菜好吃。 | 信誉
信誉 | xìn yù | reputation for trustworthiness | 诚实可信的名声 | 做生意要讲＿＿，答应客人的事一定要做到。 | 口碑
`,
  },
  {
    theme: ["Production", "生产"],
    data: `
生产线 | shēng chǎn xiàn | production line | 工厂里一步一步做出产品的线 | 这条＿＿每天能生产一千台电脑。
原料 | yuán liào | raw material | 做东西用的最开始的材料 | 做面包的主要＿＿是面粉。
加工 | jiā gōng | to process | 把原料做成产品 | 这些水果＿＿以后，可以做成饮料。
成品 | chéng pǐn | finished product | 做好的产品 | 工厂把＿＿送到商店去卖。
流程 | liú chéng | process | 做事的步骤 | 新员工要先了解工作的＿＿。
合格 | hé gé | up to standard | 达到标准 | 这些产品的质量不＿＿，不能卖。
品质 | pǐn zhì | quality | 东西的好坏；人的品德 | 这家店的茶叶＿＿很好，价格也不贵。
研制 | yán zhì | to develop (a product) | 研究和制造 | 这家公司正在＿＿一种新药。
正品 | zhèng pǐn | genuine product | 真的、合格的产品 | 这家店卖的都是＿＿，没有假货。
商标 | shāng biāo | trademark | 商品上表示是哪家公司的标记 | 这双鞋上没有＿＿，可能是假的。
`,
  },
  {
    theme: ["Deals", "生意往来"],
    data: `
谈判 | tán pàn | to negotiate | 双方为了达成协议而商量 | 两家公司＿＿了三天，终于签了合同。
报价 | bào jià | to quote a price | 说出价钱 | 我们想买一百台电脑，请您给我们＿＿。
交货 | jiāo huò | to deliver goods | 把商品送到买方手里 | 工厂答应下个月十号以前＿＿。
违约 | wéi yuē | to break a contract | 不按合同做 | 如果你们不能准时交货，就是＿＿，要赔钱。
期限 | qī xiàn | time limit | 规定的时间 | 这个工作的＿＿是一个星期，你能做完吗？
让步 | ràng bù | to make concessions | 在争论中放弃一部分要求 | 为了达成协议，双方都做了一些＿＿。
诚信 | chéng xìn | integrity | 诚实，守信用 | 做生意最重要的是＿＿。
项目 | xiàng mù | project | 要完成的一件工作 | 这个＿＿要用两年时间才能完成。
截止 | jié zhǐ | to close (by a date) | 到某个时间停止 | 报名到这个星期五＿＿。
订货 | dìng huò | to order goods | 预先买货 | 商店向工厂＿＿，一次要了五百件。
`,
  },
  {
    theme: ["Success and Failure in Business", "生意的成败"],
    data: `
盈利 | yíng lì | to make a profit | 赚钱 | 这家公司开了三年，今年终于开始＿＿了。
倒闭 | dǎo bì | to go out of business | 公司、商店关门不再开 | 这家书店生意不好，上个月＿＿了。
扩大 | kuò dà | to expand | 让范围、规模变大 | 公司打算＿＿生产，再建一个工厂。
竞争对手 | jìng zhēng / duì shǒu | competitor | 跟自己竞争的人或公司 | 这两家手机公司是多年的＿＿。
份额 | fèn é | share | 在全部里面有的那一部分 | 这家公司的手机在中国市场的＿＿越来越大。
强项 | qiáng xiàng | strong point | 最擅长的方面 | 数学是他的＿＿，他每次考试都考得很好。
弱点 | ruò diǎn | weak point | 不够好的地方 | 小公司的＿＿是资金少。
机遇 | jī yù | opportunity | 好的机会 | 这是一个难得的＿＿，你一定要抓住。
挑战 | tiǎo zhàn | challenge | 难做的事，考验 | 第一次一个人管一个部门，对他来说是一个很大的＿＿。
效益 | xiào yì | returns | 做事得到的好处 | 公司的经济＿＿越来越好，员工的工资也提高了。
`,
  },
  // The Mind
  {
    theme: ["Psychology", "心理学"],
    data: `
心理 | xīn lǐ | mind; mental | 人的想法、感情等活动 | 比赛以前，运动员的＿＿压力很大。
心理学 | xīn lǐ xué | psychology | 研究人的想法和感情的科学 | 他在大学学的是＿＿，对人的想法很感兴趣。
心理学家 | xīn lǐ xué jiā | psychologist | 研究人的精神活动的专门人才 | 这位＿＿研究了很多年人的记忆。 | 心理医生
心理医生 | xīn lǐ / yī shēng | therapist | 帮人解决情绪、精神困扰的大夫 | 他最近心情一直不好，朋友建议他去看＿＿。 | 心理学家 咨询师
咨询师 | zī xún shī | counsellor | 给人出主意、帮人解决问题的专业人员 | 学校有一位心理＿＿，学生有烦恼可以去找她。 | 心理医生
心理健康 | xīn lǐ / jiàn kāng | mental health | 心里正常、愉快的状态 | 身体健康很重要，＿＿也同样重要。
心态 | xīn tài | mindset | 对事情的看法和情绪 | 考试的时候要有好的＿＿，不要太紧张。 | 情绪
心灵 | xīn líng | soul; heart | 人的内心 | 这首音乐让人的＿＿感到很平静。
情绪 | qíng xù | mood | 高兴、生气、难过等心情 | 他今天＿＿不好，你说话小心一点。 | 心态
情绪化 | qíng xù huà | moody | 容易被心情左右 | 他很＿＿，一会儿高兴，一会儿生气。
`,
  },
  {
    theme: ["Stress", "压力"],
    data: `
焦虑 | jiāo lǜ | anxious | 非常着急、担心 | 快考试了，他很＿＿，晚上睡不好。 | 不安 担忧 烦恼
放松 | fàng sōng | to relax | 让身体和心情不紧张 | 工作累了，听听音乐可以＿＿一下。 | 减压
减压 | jiǎn yā | to reduce stress | 让紧张、负担少一些 | 运动是一种很好的＿＿方法。 | 放松
疲劳 | pí láo | fatigued | 身体或精神很累 | 开车时间太长，人容易＿＿。 | 精疲力尽
精疲力尽 | jīng pí - lì jìn | exhausted | 精神和力气都用完了 | 爬了一天的山，大家都＿＿了。 | 疲劳
失眠 | shī mián | to have insomnia | 晚上睡不着 | 他最近压力很大，常常＿＿。 | 焦虑
烦恼 | fán nǎo | worries | 让人心里不舒服的事 | 每个人都有自己的＿＿。
担忧 | dān yōu | to be worried | 担心，发愁 | 妈妈对孩子的健康很＿＿。 | 焦虑 不安
不安 | bù ān | uneasy | 心里不平静 | 他做了错事，心里一直很＿＿。 | 焦虑 担忧
心理压力 | xīn lǐ / yā lì | mental pressure | 心里感到的压力 | 工作太多，他的＿＿越来越大。
`,
  },
  {
    theme: ["Personality", "性格"],
    data: `
内向 | nèi xiàng | introverted | 不爱说话，不爱跟人交往 | 他很＿＿，在人多的地方不太说话。 | 胆小
外向 | wài xiàng | extroverted | 喜欢说话，喜欢跟人交往 | 她性格＿＿，很快就跟新同学成了朋友。 | 开朗
开朗 | kāi lǎng | cheerful | 乐观、愉快 | 他是个＿＿的人，总是笑着面对困难。 | 外向
随和 | suí hé | easygoing | 好相处，不坚持自己的意见 | 他很＿＿，吃什么、去哪里都可以。
温和 | wēn hé | gentle | 说话做事不急不凶 | 她说话总是很＿＿，从来不大声。
固执 | gù zhí | stubborn | 坚持自己的意见，不肯改 | 爷爷很＿＿，谁的话也不听。
好强 | hào qiáng | eager to excel | 总想比别人强 | 她很＿＿，什么事都要做第一。
冲动 | chōng dòng | impulsive | 不好好想就去做 | 生气的时候不要＿＿，先冷静一下。
胆小 | dǎn xiǎo | timid | 害怕的东西多 | 他很＿＿，晚上不敢一个人出门。 | 内向
性情 | xìng qíng | temperament | 一个人的性格和脾气 | 两个人长得很像，＿＿却很不一样。
`,
  },
  {
    theme: ["The Self", "自我"],
    data: `
自卑 | zì bēi | low self-esteem | 觉得自己不如别人 | 他总觉得自己什么都做不好，有点＿＿。
自尊心 | zì zūn xīn | self-respect | 看重本身、不愿被人瞧不起的那份要强 | 别当着大家的面批评他，他的＿＿很强。
自我 | zì wǒ | self | 自己 | 认识＿＿是一件不容易的事。
安全感 | ān quán gǎn | sense of security | 觉得没有危险、可以放心 | 孩子在父母身边才有＿＿。
成就感 | chéng jiù gǎn | sense of achievement | 做成一件事以后的满足的感觉 | 自己做完了这道难题，他很有＿＿。
孤独感 | gū dú gǎn | loneliness | 觉得只有自己一个人的感觉 | 一个人在国外生活，他常常有一种＿＿。
自律 | zì lǜ | self-discipline | 自己管好自己 | 他很＿＿，每天六点起床跑步。
虚荣 | xū róng | vain | 想让别人看得起而追求表面上的光彩 | 她很＿＿，总喜欢买贵的东西给别人看。
宽容 | kuān róng | forgiving | 对别人的错不计较 | 对别人的小错要＿＿一点。
依赖 | yī lài | to depend on | 靠别人，不能自己做 | 孩子长大了，不能总是＿＿父母。
`,
  },
  {
    theme: ["Thinking", "思考"],
    data: `
思考 | sī kǎo | to think deeply | 认真地想 | 遇到问题，要先＿＿，再行动。
思维 | sī wéi | thinking | 想问题的方式 | 学数学能锻炼孩子的＿＿能力。
推理 | tuī lǐ | to reason | 从已经知道的事推出新的结论 | 这本小说里的警察很会＿＿，最后找到了小偷。
想象力 | xiǎng xiàng lì | imagination | 在头脑里构造出没见过的东西的本领 | 孩子们的＿＿很强，画的画都很有意思。 | 创造力
直觉 | zhí jué | intuition | 不经过思考就有的感觉 | 我的＿＿告诉我，他说的不是真话。
理性 | lǐ xìng | rational | 冷静地思考的 | 遇到问题要＿＿，不要只凭感觉。 | 客观
感性 | gǎn xìng | emotional (rather than rational) | 凭感觉做事的 | 她是一个很＿＿的人，看电影常常会哭。
客观 | kè guān | objective | 按事情本来的样子看 | 写新闻要＿＿，不能加上自己的感情。 | 理性
创造力 | chuàng zào lì | creativity | 想出新东西、做出新东西的能力 | 这个孩子很有＿＿，用旧纸做了一个机器人。 | 想象力
观察力 | guān chá lì | power of observation | 仔细看、发现问题的能力 | 画家的＿＿很强，能看到别人看不到的东西。
`,
  },
  {
    theme: ["Memory", "记忆"],
    data: `
遗忘 | yí wàng | to forget | 忘记，不再记得 | 这段历史不应该被＿＿。
健忘 | jiàn wàng | forgetful | 容易忘事 | 奶奶年纪大了，有点儿＿＿，常常找不到眼镜。
记性 | jì xing | memory (ability) | 记东西的能力 | 我的＿＿不好，昨天学的词今天就忘了。
记忆犹新 | jì yì - yóu xīn | fresh in one's memory | 过去的事还记得很清楚 | 那次旅行已经过去很多年了，我还＿＿。
失忆 | shī yì | to lose one's memory | 失去记忆 | 他在事故中伤了头，＿＿了，连自己的名字都想不起来。
回想 | huí xiǎng | to look back | 想过去的事 | ＿＿起小时候的事，他笑了。 | 想起
脑海 | nǎo hǎi | mind | 脑子里 | 那天的情景一直留在我的＿＿里。
想起 | xiǎng qǐ | to remember | 记起来 | 看到这张照片，我＿＿了我的老朋友。 | 回想
难忘 | nán wàng | unforgettable | 不能忘记的 | 那是一次＿＿的旅行。
往事 | wǎng shì | the past | 过去的事 | 爷爷常常跟我们讲他年轻时候的＿＿。
`,
  },
  {
    theme: ["Attention and Doubt", "注意和怀疑"],
    data: `
注意力 | zhù yì lì | attention | 把心放在一件事上的能力 | 上课的时候要集中＿＿。
集中 | jí zhōng | to concentrate | 把分散的东西放在一起 | 教室外面太吵了，我没办法＿＿精神。
分心 | fēn xīn | distracted | 注意力不集中 | 做作业的时候不要看手机，那样容易＿＿。 | 走神
走神 | zǒu shén | to be absent-minded | 注意力离开了正在做的事 | 他上课＿＿了，没听到老师的问题。 | 分心
入迷 | rù mí | enthralled | 被一件事深深地吸引 | 这本小说太好看了，他看得＿＿，连饭都忘了吃。
犹豫 | yóu yù | to hesitate | 拿不定主意 | 他＿＿了很久，最后还是决定去。
怀疑 | huái yí | to doubt | 不相信 | 我＿＿他说的不是真话。
顾虑 | gù lǜ | misgivings | 担心，不敢做 | 有什么＿＿，你就直接说出来吧。
多虑 | duō lǜ | to overthink | 想得太多，担心不必要的事 | 你＿＿了，他不是在说你。
联想 | lián xiǎng | to associate | 由一件事想到另一件事 | 看到大海，我就＿＿到了小时候的家。
`,
  },
  {
    theme: ["Will and Drive", "意志和动力"],
    data: `
意志 | yì zhì | will | 决定做一件事并坚持下去的心 | 他的＿＿很坚强，从来不怕困难。 | 毅力
毅力 | yì lì | perseverance | 坚持下去的力量 | 每天早上跑步要有＿＿。 | 意志
动力 | dòng lì | driving force | 推动人做事的力量 | 对音乐的爱是他每天练琴的＿＿。 | 动机
动机 | dòng jī | motive | 做一件事的原因 | 警察想知道他这么做的＿＿是什么。 | 动力
潜力 | qián lì | potential | 还没有发挥出来的能力 | 这个孩子很有＿＿，以后可能成为一名好运动员。 | 才华
才华 | cái huá | talent | 表现出来的才能 | 他很有音乐＿＿，三岁就会弹琴。 | 潜力
积极 | jī jí | positive; active | 肯做，向上的 | 他上课很＿＿，常常回答问题。
消极 | xiāo jí | negative | 不想做，往坏处想 | 不要有＿＿的想法，要相信自己。 | 被动
被动 | bèi dòng | passive | 等别人推才动 | 学习不能太＿＿，要自己找问题。 | 消极
自信心 | zì xìn xīn | self-confidence | 相信自己的心 | 比赛赢了以后，他的＿＿更强了。
`,
  },
  {
    theme: ["Dreams and Sleep", "梦和睡眠"],
    data: `
梦想 | mèng xiǎng | dream (aspiration) | 心里最希望实现的事 | 他的＿＿是当一名医生。
做梦 | zuò mèng | to dream | 睡觉时脑子里出现各种情景 | 我昨天晚上＿＿了，在梦里自己会飞。 | 梦见
梦见 | mèng jiàn | to see in a dream | 在梦里看到 | 昨天晚上我＿＿了小时候的好朋友。 | 做梦
美梦 | měi mèng | sweet dream | 好的梦 | 晚安，祝你做个＿＿！
白日梦 | bái rì mèng | daydream | 不能实现的想法 | 不努力就想考第一名，这是做＿＿。
梦话 | mèng huà | sleep talk | 睡觉时说的话 | 他睡觉的时候常常说＿＿。
入睡 | rù shuì | to fall asleep | 睡着 | 他压力太大，晚上很难＿＿。
惊醒 | jīng xǐng | to wake with a start | 突然醒过来 | 半夜的雷声把我＿＿了。
潜意识 | qián yì shí | the subconscious | 自己不知道的心理活动 | 很多心理学家认为，梦跟人的＿＿有关。 | 意识
意识 | yì shí | consciousness; to realize | 人对外面的感觉和认识；觉察到 | 他这才＿＿到自己说错了话。
`,
  },
  // Literature
  {
    theme: ["Literature", "文学"],
    data: `
文学 | wén xué | literature | 用语言写成的艺术，比如小说、诗歌 | 他从小就喜欢＿＿，读了很多小说和诗歌。
文学家 | wén xué jiā | man of letters | 在文学上有很大成就的人 | 鲁迅是中国有名的＿＿。 | 小说家
文学作品 | wén xué / zuò pǐn | literary work | 小说、诗歌、剧本等用语言塑造形象的艺术 | 很多中国的＿＿被翻译成了别的语言。 | 著作
散文 | sǎn wén | prose essay | 形式比较自由的文章 | 这篇＿＿写的是作者小时候的家。
小说家 | xiǎo shuō jiā | novelist | 写小说的作家 | 这位＿＿一生写了二十多部小说。 | 文学家
著作 | zhù zuò | written work | 写出来的书 | 这位历史学家的＿＿很多，最有名的是一本关于唐朝的书。 | 文学作品
长篇小说 | cháng piān / xiǎo shuō | novel | 很长的小说 | 红楼梦是一部＿＿，有一百二十回。
科幻小说 | kē huàn / xiǎo shuō | science fiction | 写未来科学技术的小说 | 他喜欢看＿＿，书里常常写到机器人和外星人。
历史小说 | lì shǐ / xiǎo shuō | historical novel | 写历史上的人和事的小说 | 他喜欢看＿＿，书里写的都是古代的事。
诺贝尔文学奖 | nuò bèi ěr / wén xué / jiǎng | the Nobel Prize in Literature | 世界上很有名的写作类大荣誉 | 二零一二年，一位中国作家得到了＿＿。
`,
  },
  {
    theme: ["Stories", "故事"],
    data: `
情节 | qíng jié | plot | 故事里发生的事和经过 | 这部小说的＿＿很复杂，我看了两遍才看懂。
人物 | rén wù | character | 故事里的人 | 这本小说里的＿＿很多，有老人，也有孩子。
主人公 | zhǔ rén gōng | protagonist | 故事里最主要的人物 | 这个故事的＿＿是一个十岁的小男孩。 | 人物
结局 | jié jú | ending | 故事最后的结果 | 这个故事的＿＿很好，两个人最后结婚了。
开头 | kāi tóu | beginning | 最开始的部分 | 好文章的＿＿常常能马上吸引读者。
高潮 | gāo cháo | climax | 故事里最紧张、最精彩的部分 | 电影到了＿＿，大家都不说话了，紧张地看着。
题材 | tí cái | subject matter | 作品所写的内容的种类 | 这位作家最喜欢写历史＿＿的小说。
线索 | xiàn suǒ | clue | 帮助找到答案的信息 | 警察终于找到了重要的＿＿。
人物形象 | rén wù / xíng xiàng | characterization | 作品里人物的样子和性格 | 这部小说的＿＿写得很生动，读者好像能看到他们。 | 人物
章节 | zhāng jié | chapter | 书里分成的一部分一部分 | 这本书分成十个＿＿，每个讲一个故事。
`,
  },
  {
    theme: ["Writing", "写作"],
    data: `
写作 | xiě zuò | writing | 写文章 | 多读书能提高＿＿水平。
文笔 | wén bǐ | writing style | 文章用词造句的风格 | 她的＿＿很好，写的文章读起来很美。
用词 | yòng cí | choice of words | 选择词语 | 写作文时，＿＿要准确。
修辞 | xiū cí | rhetoric | 让语言更好、更有力的方法 | 比喻是一种常用的＿＿方法。
比喻 | bǐ yù | metaphor | 用一种东西来说明另一种东西 | 说“时间就是金钱”，这是一个＿＿。
叙述 | xù shù | to narrate | 把事情的经过说出来或写出来 | 请你把事情的经过＿＿一遍。
拟人 | nǐ rén | personification | 把东西当作人来写 | 说“小鸟在唱歌”，这是＿＿的写法。
虚构 | xū gòu | to make up | 编出来的，不是真的 | 小说里的故事大多是＿＿的。
写景 | xiě jǐng | to describe scenery | 描写风景 | 这篇散文主要是＿＿，写了家乡的山和水。
叙事 | xù shì | narrative | 讲述事情 | 这是一首＿＿诗，讲了一个完整的故事。
`,
  },
  {
    theme: ["Publishing", "出版"],
    data: `
出版社 | chū bǎn shè | publisher | 出版书的单位 | 这本书是北京的一家＿＿出的。
出书 | chū shū | to publish a book | 把写的东西印成书 | 他写了很多年，终于＿＿了。
投稿 | tóu gǎo | to submit (writing) | 把文章寄给报纸、杂志等 | 他常常给报纸＿＿，已经发表了好几篇文章。
发表 | fā biǎo | to publish (an article) | 在报纸、杂志上登出来 | 他的第一篇小说＿＿在一本杂志上。
再版 | zài bǎn | to reprint | 书第二次或更多次出版 | 这本书很受欢迎，已经＿＿了五次。
笔名 | bǐ míng | pen name | 作家写作时用的名字 | 鲁迅是周树人的＿＿。
原著 | yuán zhù | original work | 改编以前的作品 | 这部电影是根据一部小说拍的，我觉得＿＿比电影更好看。
改编 | gǎi biān | to adapt | 把一种作品改成另一种形式 | 这个电视剧是由一部小说＿＿的。
封面 | fēng miàn | cover | 书最外面的一页 | 这本书的＿＿上画着一座山。
续集 | xù jí | sequel | 接着前面的作品写的作品 | 这部电影很受欢迎，明年还要拍＿＿。
`,
  },
  {
    theme: ["Poetry", "诗歌"],
    data: `
诗句 | shī jù | line of verse | 诗里的句子 | 这首诗只有四句，每个＿＿五个字。
诗集 | shī jí | poetry collection | 很多诗放在一起出的书 | 他出版了一本＿＿，里面有一百首诗。
唐诗 | táng shī | Tang poetry | 李白、杜甫那个朝代的韵文 | 李白和杜甫写的＿＿，到今天还有很多人读。
宋词 | sòng cí | Song ci poetry | 苏轼、李清照那个朝代按曲调填写的长短句 | ＿＿是宋朝最有名的文学形式。
朗读 | lǎng dú | to read aloud | 大声地读 | 老师请我在班上＿＿这首诗。
诗意 | shī yì | poetic quality | 像诗一样的美 | 下雪的西湖很有＿＿。
诗词 | shī cí | poetry | 韵文和长短句的合称 | 爷爷喜欢中国古代的＿＿，会背很多首。 | 唐诗
李白 | lǐ bái | Li Bai | 唐朝的大诗人，诗写得自由、浪漫 | ＿＿比杜甫大十一岁，两个人是好朋友。
杜甫 | dù fǔ | Du Fu | 唐朝的大诗人，诗里常写百姓的生活 | ＿＿的很多诗写的是战争年代普通百姓的苦日子。
现代诗 | xiàn dài shī | modern poetry | 现代人写的、不讲究古代格式的诗 | ＿＿不像古诗那样每句字数都一样。
`,
  },
  {
    theme: ["Drama", "戏剧"],
    data: `
台词 | tái cí | lines | 演员在戏里说的话 | 这个演员把＿＿都背下来了。 | 对白
对白 | duì bái | dialogue | 戏里人物之间的对话 | 这部电影的＿＿很有意思，大家都笑了。 | 台词
喜剧 | xǐ jù | comedy | 让人发笑、结局好的戏 | 这是一部＿＿，看的时候大家一直在笑。
剧作家 | jù zuò jiā | playwright | 写戏剧的作家 | 莎士比亚是英国有名的＿＿。 | 编剧
莎士比亚 | shā shì bǐ yà | Shakespeare | 英国有名的剧作家和诗人 | ＿＿是英国人，四百多年前写了很多戏剧。
独白 | dú bái | monologue | 戏里一个人自己说的话 | 演员一个人站在台上，说了一大段＿＿。
编剧 | biān jù | screenwriter | 写剧本的人 | 这部电视剧的＿＿以前是一位小说家。 | 剧作家
演技 | yǎn jì | acting skills | 表演的技术 | 这位演员的＿＿很好，演什么像什么。
舞台剧 | wǔ tái jù | stage play | 在舞台上演的戏 | 这个故事先拍成了电影，后来又改成了＿＿，在剧院里演。
相声 | xiàng sheng | crosstalk | 一种用说笑话让人发笑的表演 | 两个人在台上说＿＿，下面的观众笑个不停。
`,
  },
  {
    theme: ["Stories for Children", "儿童故事"],
    data: `
童话 | tóng huà | fairy tale | 给儿童写的想象的故事 | 在这个＿＿里，动物都会说话，还有一位漂亮的公主。 | 寓言 民间故事 故事书 绘本
寓言 | yù yán | fable | 用一个小故事讲一个道理的文学作品 | ＿＿是很短的故事，用一个小故事讲一个道理。 | 童话
寓意 | yù yì | moral | 故事里包含的道理 | 这个故事的＿＿是：做事要坚持。
童年 | tóng nián | childhood | 小时候 | 他的＿＿是在农村过的。
幽默 | yōu mò | humorous | 说话有意思，让人发笑 | 他说话很＿＿，大家都喜欢听他讲故事。
民间故事 | mín jiān / gù shi | folk tale | 在老百姓中间口头传下来的故事 | 这个＿＿在老百姓中间传了几百年，没有人知道作者是谁。
儿童文学 | ér tóng / wén xué | children's literature | 写给孩子看的文学作品 | 她专门写＿＿，她的书很受孩子们欢迎。
故事书 | gù shi shū | storybook | 写着故事的书 | 弟弟有很多＿＿，每天睡觉前都要看。 | 绘本
绘本 | huì běn | picture book | 主要用图画讲故事的书 | 这本＿＿字很少，每页都是画。 | 故事书
插图 | chā tú | illustration | 书里的图画 | 这本小说里有很多漂亮的＿＿。
`,
  },
  {
    theme: ["Chinese Classics", "中国古典文学"],
    data: `
红楼梦 | hóng lóu mèng | Dream of the Red Chamber | 曹雪芹写的长篇小说 | ＿＿的作者是曹雪芹。
西游记 | xī yóu jì | Journey to the West | 写唐朝的人去印度取经的长篇小说 | ＿＿写的是唐朝的人去印度取经的故事。
三国演义 | sān guó / yǎn yì | Romance of the Three Kingdoms | 写魏蜀吴争天下的长篇小说 | ＿＿写的是一千八百年前中国三个国家之间的故事。
曹雪芹 | cáo xuě qín | Cao Xueqin | 清朝的作家 | 红楼梦的作者是＿＿。
鲁迅 | lǔ xùn | Lu Xun | 中国现代有名的作家 | ＿＿是中国现代文学最重要的作家之一，写了很多短篇小说。
孔子 | kǒng zǐ | Confucius | 中国古代有名的思想家和教育家 | ＿＿是两千五百多年前的大教育家。
论语 | lún yǔ | the Analects | 记录孔子和学生说的话的书 | ＿＿记下了孔子和他的学生说过的话。
四大名著 | sì dà / míng zhù | the Four Great Classical Novels | 中国最有名的四部古代长篇小说 | 西游记是中国的＿＿之一。
名句 | míng jù | famous line | 有名的句子 | 这首诗里有很多＿＿，到今天还有很多人会背。
文言文 | wén yán wén | classical Chinese | 古代用的书面语 | 很多古书是用＿＿写的，现在的人读起来有点难。
`,
  },
  {
    theme: ["Reading and Responding", "阅读和感想"],
    data: `
读后感 | dú hòu gǎn | book report | 看完一部作品写下的体会 | 看完这本书，老师让我们写一篇＿＿。 | 书评 读书笔记
书评 | shū píng | book review | 评论书的文章 | 报纸上有一篇＿＿，说这本小说写得很好。 | 读后感
引用 | yǐn yòng | to quote | 用别人说过或写过的话 | 他在文章里＿＿了孔子的一句话。
读书笔记 | dú shū / bǐ jì | reading notes | 看完一部作品时摘抄的内容和体会 | 他读书的时候喜欢写＿＿。
自传 | zì zhuàn | autobiography | 写自己一生的书 | 这位老人写了一本＿＿，讲他自己的一生。 | 传记
传记 | zhuàn jì | biography | 写一个人一生的书 | 我读过一本孔子的＿＿，知道了他的一生。 | 自传
游记 | yóu jì | travel writing | 写旅行经历的文章 | 他把这次旅行写成了一篇＿＿。
杂文 | zá wén | short critical essay | 短小的评论社会的文章 | 鲁迅写了很多＿＿，批评当时社会的问题。
体会 | tǐ huì | understanding gained | 亲身感受到的东西 | 读了这本书，你有什么＿＿？ | 读后感
作品集 | zuò pǐn jí | collected works | 一个人的作品放在一起出的书 | 这本＿＿里有他一生写的所有短篇小说。
`,
  },
  // Food and Cooking
  {
    theme: ["Cooking", "烹饪"],
    data: `
烹饪 | pēng rèn | cooking | 做饭做菜 | 他在学校学的是＿＿，现在是一家饭馆的厨师。
做菜 | zuò cài | to cook dishes | 把菜做熟 | 妈妈＿＿很好吃，我最喜欢她做的鱼。 | 下厨
下厨 | xià chú | to go into the kitchen to cook | 到厨房做饭 | 今天是妈妈的生日，爸爸亲自＿＿，做了一桌菜。 | 做菜
厨艺 | chú yì | cooking skills | 做菜的本领 | 他的＿＿很好，做的菜跟饭馆的一样好吃。
配方 | pèi fāng | recipe; formula | 做东西用的材料和多少 | 这种饼干的＿＿是奶奶传下来的。
火候 | huǒ hou | heat control | 做菜时火的大小和时间 | 做这道菜，＿＿很重要，火太大菜就不好吃了。
刀工 | dāo gōng | knife skills | 用刀切菜的技术 | 这位厨师的＿＿很好，土豆丝切得又细又长。
调味 | tiáo wèi | to season | 加调料让味道更好 | 做汤的时候，最后再加盐＿＿。
食材 | shí cái | ingredients | 做饭做菜用的材料 | 这家饭馆的＿＿都很新鲜，每天早上从市场买来。
家常菜 | jiā cháng cài | home-style dish | 普通人们平日做的饭食 | 土豆丝是一道很普通的＿＿，很多人都会做。
`,
  },
  {
    theme: ["Ways of Cooking", "做法"],
    data: `
炒 | chǎo | to stir-fry | 在锅里用油很快地翻着做熟 | ＿＿菜的时候，要用大火，还要不停地翻。
煮 | zhǔ | to boil | 放在水里烧 | 把鸡蛋放在水里＿＿十分钟。
蒸 | zhēng | to steam | 用热水的气把东西做熟 | 包子要放在锅里＿＿，不能直接放在水里。
炸 | zhá | to deep-fry | 放在很多热油里做熟 | 把鸡肉放进很多热油里＿＿，外面会变得又黄又香。
烤 | kǎo | to roast; to bake | 放在火旁边让它变熟 | 他们在公园里点了一堆火，把肉放在火上＿＿。
切 | qiē | to cut | 用刀把东西分开 | 做菜以前，先把土豆＿＿成丝。
炒菜 | chǎo cài | to cook (stir-fry) | 用锅做菜 | 厨房里，妈妈正在＿＿，厨房里都是香味。
煮熟 | zhǔ shú | to cook through | 在水里烧到可以吃 | 肉一定要＿＿了再吃。
加热 | jiā rè | to heat up | 让东西变热 | 牛奶凉了，再＿＿一下吧。
生吃 | shēng chī | to eat raw | 不做熟就吃 | 这种菜可以＿＿，不用做熟。
`,
  },
  {
    theme: ["Seasonings", "调料"],
    data: `
调料 | tiáo liào | seasoning | 做菜时加的盐、酱油等 | 厨房里有很多＿＿，有盐、糖、醋，还有酱油。
盐 | yán | salt | 咸味的白色调料 | 这个菜太咸了，你放了多少＿＿？
酱油 | jiàng yóu | soy sauce | 用豆子做的黑色调料 | 做红烧肉要放一点＿＿，颜色才好看。
醋 | cù | vinegar | 酸味的调料 | 这个菜有点酸，因为放了＿＿。
辣椒 | là jiāo | chili pepper | 吃起来很冲、能做调料的红色或绿色蔬菜 | 四川人做菜喜欢放＿＿，很多菜都很辣。 | 辣酱
辣酱 | là jiàng | chili sauce | 用辣椒做的酱 | 他吃面条喜欢放一点＿＿，觉得这样更香。 | 辣椒
味精 | wèi jīng | MSG | 让菜更鲜的白色调料 | 很多人做菜不放＿＿，觉得不健康。
白糖 | bái táng | white sugar | 白色的糖 | 做蛋糕需要面粉、鸡蛋和＿＿。
果酱 | guǒ jiàng | jam | 用水果做的甜的酱 | 用苹果做的＿＿，可以放在面包上吃。
香料 | xiāng liào | spice | 有香味的调料 | 印度菜里放了很多＿＿，味道很特别。 | 辣椒
`,
  },
  {
    theme: ["Tastes", "味道"],
    data: `
咸 | xián | salty | 盐放多了的味道 | 汤里盐放得太多了，太＿＿了。
淡 | dàn | bland | 味道不重，盐少 | 这个汤没放盐，有点＿＿。 | 清淡
清淡 | qīng dàn | light (food) | 不油、不咸、不辣 | 他生病了，医生让他吃得＿＿一点。 | 淡
可口 | kě kǒu | tasty | 味道好 | 妈妈做的饭菜又香又＿＿。 | 鲜美
香味 | xiāng wèi | fragrance | 好闻的味道 | 还没进门，就闻到了饭菜的＿＿。
口感 | kǒu gǎn | texture | 吃东西时嘴里的感觉 | 这个蛋糕的＿＿很软，好吃极了。
色香味 | sè xiāng wèi | colour, aroma and taste | 颜色、香气和味道 | 好的中国菜讲究＿＿都好。
鲜美 | xiān měi | delicious and fresh | 新鲜、味道好 | 这鱼汤非常＿＿。 | 可口
酸辣 | suān là | hot and sour | 又酸又辣 | 这碗＿＿汤喝起来又酸又辣，很开胃。
甜品 | tián pǐn | dessert | 甜的点心 | 吃完饭以后，服务员送来了＿＿。
`,
  },
  {
    theme: ["Ingredients", "食材"],
    data: `
蔬菜 | shū cài | vegetables | 可以做菜吃的植物 | 多吃＿＿和水果对身体好。
土豆 | tǔ dòu | potato | 一种长在土里的圆的蔬菜 | ＿＿长在土里，可以做成很多种菜。
白菜 | bái cài | Chinese cabbage | 一种叶子很大的蔬菜 | 冬天，北方人家里常常放着很多＿＿。 | 土豆
大米 | dà mǐ | rice (uncooked) | 去了皮的稻子 | 南方人爱吃米饭，米饭是用＿＿做的。
面粉 | miàn fěn | flour | 小麦磨成的白色细末 | 包饺子要先用＿＿和水做面。
花生 | huā shēng | peanut | 一种长在土里、可以做油的果实 | ＿＿可以生吃，也可以用来做油。
海鲜 | hǎi xiān | seafood | 海里的鱼、虾等 | 这个城市在海边，＿＿又多又便宜。
肉类 | ròu lèi | meat | 各种肉 | 他不吃＿＿，只吃蔬菜。
黄豆 | huáng dòu | soybean | 黄色的豆子 | 酱油是用＿＿做的。
绿豆 | lǜ dòu | mung bean | 绿色的小豆子 | 夏天喝＿＿汤可以让人觉得凉快。
`,
  },
  {
    theme: ["Kitchenware", "厨具"],
    data: `
锅 | guō | pot; wok | 做饭做菜用的圆的器具 | 水开了，把面条放进＿＿里。
火锅 | huǒ guō | hotpot | 一边煮一边吃的锅和菜 | 冬天，大家喜欢一起吃＿＿，一边煮一边吃。
电饭锅 | diàn fàn guō | rice cooker | 插插头煮米粒的炊具 | 用＿＿做米饭又快又方便。
餐具 | cān jù | tableware | 吃饭用的碗、筷子等 | 吃完饭，请把＿＿放到厨房里。 | 工具 厨具
工具 | gōng jù | tool | 做事用的东西 | 筷子是中国人吃饭的＿＿。 | 餐具
茶具 | chá jù | tea set | 喝茶用的杯子、壶等 | 爷爷有很漂亮的＿＿，来了客人就拿出来喝茶。
厨具 | chú jù | kitchenware | 厨房里用的东西 | 他们搬了新家，买了很多新的＿＿，有锅也有刀。
一次性 | yī cì xìng | disposable | 只能用一次的 | 为了保护环境，这家饭馆不用＿＿筷子。
桌布 | zhuō bù | tablecloth | 放在桌子上的布 | 桌子上放了一块白色的＿＿。
洗碗机 | xǐ wǎn jī | dishwasher | 自动清理餐具的装置 | 有了＿＿，吃完饭就不用自己洗碗了。
`,
  },
  {
    theme: ["Meals", "一日三餐"],
    data: `
早餐 | zǎo cān | breakfast | 早上吃的饭 | 他每天七点吃＿＿，然后去上学。
午餐 | wǔ cān | lunch | 中午吃的饭 | 学校的＿＿是十二点。
晚餐 | wǎn cān | dinner | 晚上吃的饭 | 下班以后，一家人一起吃＿＿。
加餐 | jiā cān | extra snack meal | 正常吃饭以外再吃一点东西 | 孩子下午四点要＿＿，吃点水果和饼干。
快餐 | kuài cān | fast food | 很快就能做好的饭 | 他工作太忙，中午常常吃＿＿。 | 工作餐
西餐 | xī cān | Western food | 西方的饭菜 | 吃＿＿的时候，人们用刀，不用筷子。
中餐 | zhōng cān | Chinese food | 中国的饭菜 | 很多外国人喜欢吃＿＿，也会用筷子。
自助餐 | zì zhù cān | buffet | 自己拿、想吃什么就拿什么的饭 | 这家饭店的＿＿一个人一百块，想吃什么就拿什么。
工作餐 | gōng zuò cān | staff meal | 单位给工作人员准备的饭 | 公司中午给员工提供＿＿。 | 午餐
用餐 | yòng cān | to dine | 吃饭 | 请大家八点到饭厅＿＿。
`,
  },
  {
    theme: ["Eating Out", "在外面吃饭"],
    data: `
餐厅 | cān tīng | restaurant; dining hall | 吃饭的地方 | 学校的＿＿在图书馆的东边。
订餐 | dìng cān | to order a meal | 预先要饭菜 | 今天不想做饭，我们在网上＿＿吧。
打包 | dǎ bāo | to pack up leftovers | 把没吃完的饭菜装起来带走 | 菜没吃完，请服务员帮我们＿＿。
菜系 | cài xì | cuisine | 一个地方做菜的风格 | 中国有八大＿＿，川菜是其中之一。
川菜 | chuān cài | Sichuan cuisine | 四川的菜 | ＿＿的很多菜都很辣，是中国八大菜系之一。 | 鲁菜
鲁菜 | lǔ cài | Shandong cuisine | 山东的菜 | 山东人做的＿＿是中国八大菜系之一。 | 川菜
特色菜 | tè sè cài | specialty dish | 一个地方或饭馆特有的菜 | 每个地方都有自己的＿＿。 | 招牌菜
招牌菜 | zhāo pái cài | signature dish | 饭馆最有名的菜 | 这道鱼是这家饭馆的＿＿，来的客人都要点。 | 特色菜 拿手菜
拿手菜 | ná shǒu cài | one's best dish | 自己做得最好的菜 | 红烧鱼是爸爸的＿＿，每次请客他都做。 | 招牌菜
品尝 | pǐn cháng | to taste | 仔细地辨别滋味 | 请大家＿＿一下我做的蛋糕。
`,
  },
  {
    theme: ["Healthy Eating", "健康饮食"],
    data: `
蛋白质 | dàn bái zhì | protein | 身体需要的一种营养 | 鸡蛋和牛奶里有很多＿＿。
热量 | rè liàng | calories | 食物给身体的能量 | 这种饼干的＿＿很高，不能多吃。
均衡 | jūn héng | balanced | 各方面都差不多 | 饮食要＿＿，什么都要吃一点。
素食 | sù shí | vegetarian food | 不带肉的饭菜 | 他从来不吃肉，只吃＿＿。
挑食 | tiāo shí | to be a picky eater | 只吃自己喜欢吃的 | 孩子＿＿，只吃肉不吃菜。
光盘 | guāng pán | to clean one's plate | 把盘子里的饭菜吃完 | 吃饭的时候要＿＿，不要浪费粮食。
食品安全 | shí pǐn / ān quán | food safety | 吃的东西对人没有害处 | ＿＿关系到每个人的健康。
保质期 | bǎo zhì qī | shelf life | 食品能保证质量的时间 | 这瓶牛奶的＿＿是七天。
过期 | guò qī | expired | 超过了规定的时间 | 这瓶牛奶已经＿＿了，不能喝了。
节食 | jié shí | to diet | 少吃东西 | 为了健康，医生让他＿＿，少吃油和糖。
`,
  },
  // Values and Ideas
  {
    theme: ["Values and Beliefs", "价值观和信仰"],
    data: `
价值观 | jià zhí guān | values | 对什么重要、什么好的看法 | 每个人的＿＿不一样，有人觉得钱最重要，有人觉得家人最重要。 | 人生观
世界观 | shì jiè guān | worldview | 对整个世界的看法 | 读书和旅行会改变一个人看世界的方式，也就是改变他的＿＿。
人生观 | rén shēng guān | outlook on life | 对人生的看法 | 那次生病以后，他对人生的看法变了，他的＿＿也变了。 | 价值观
传统观念 | chuán tǒng / guān niàn | traditional idea | 过去传下来的想法 | 在中国人的＿＿里，过年的时候一家人要在一起吃饭。
信念 | xìn niàn | conviction | 坚定地相信的想法 | 他有一个＿＿：只要努力，就一定能成功。
信仰 | xìn yǎng | faith | 非常相信并尊重的东西 | 我们要尊重别人的宗教＿＿。
原则 | yuán zé | principle | 说话做事要遵守的标准 | 他做事很有＿＿，从来不说假话。
宗教 | zōng jiào | religion | 相信神的信仰和活动 | 世界上有很多种＿＿，人们应该互相尊重。
理念 | lǐ niàn | philosophy; guiding idea | 做事时相信的道理 | 这家公司的＿＿是：顾客第一。
常识 | cháng shí | common sense | 一般人都知道的知识 | 水在零度会结冰，这是＿＿。
`,
  },
  {
    theme: ["Right and Wrong", "是非"],
    data: `
是非 | shì fēi | right and wrong | 对的和错的 | 小孩子要学会分清＿＿。 | 善恶
善恶 | shàn è | good and evil | 好的和坏的行为 | 这个故事讲的是＿＿有报。 | 是非
正当 | zhèng dàng | legitimate | 合理合法的 | 这是他的＿＿要求，公司应该同意。 | 合理
合理 | hé lǐ | reasonable | 合乎道理 | 这个价格很＿＿，不贵也不便宜。 | 正当
不公 | bù gōng | unfair | 对一些人好，对另一些人不好 | 他觉得这个决定对他很＿＿。
公正 | gōng zhèng | impartial | 公平，不偏向哪一方 | 裁判一定要＿＿，不能帮任何一方。
正直 | zhèng zhí | upright | 诚实，不做坏事 | 他是一个＿＿的人，看到不对的事就会说出来。 | 善良
良心 | liáng xīn | conscience | 心里分辨对错的能力 | 骗老人的钱，真是没有＿＿。
善良 | shàn liáng | kind-hearted | 心地好 | 她很＿＿，常常帮助有困难的人。 | 正直
底线 | dǐ xiàn | bottom line | 最低的要求，不能越过的界线 | 诚实是做人的＿＿。
`,
  },
  {
    theme: ["Honesty", "诚信"],
    data: `
欺骗 | qī piàn | to deceive | 用假话骗人 | 他＿＿了大家，把假的东西说成真的。 | 说谎
说谎 | shuō huǎng | to lie | 说假话 | 小孩子不应该＿＿。 | 欺骗
谎言 | huǎng yán | lie | 假话 | 他的＿＿很快就被大家知道了。
守信 | shǒu xìn | to keep one's word | 说到做到 | 他很＿＿，答应别人的事一定会做到。
信用 | xìn yòng | creditworthiness | 让人相信的程度 | 他借钱总是准时还，＿＿很好。
承诺 | chéng nuò | promise | 答应别人要做的事 | 公司做出＿＿，三天以内给顾客送到。
虚伪 | xū wěi | hypocritical | 不真心 | 他当面说好话，背后说坏话，太＿＿了。
守时 | shǒu shí | punctual | 准时到 | 他很＿＿，从来没有迟到过。
实事求是 | shí shì - qiú shì | to seek truth from facts | 照事情本来的样子说和做 | 做调查要＿＿，不能自己编数字。
以诚待人 | yǐ chéng - dài rén | to treat others sincerely | 用真心对待别人 | ＿＿的人，别人也会真心对他。
`,
  },
  {
    theme: ["Simple Living", "简朴的生活"],
    data: `
省吃俭用 | shěng chī - jiǎn yòng | to live frugally | 过日子很节约，舍不得多花钱 | 父母＿＿，把钱都花在孩子的教育上。 | 节俭
节俭 | jié jiǎn | thrifty | 用钱很省 | 奶奶过日子很＿＿，一件衣服穿了十年。 | 省吃俭用 朴素
朴素 | pǔ sù | plain | 不讲究打扮 | 她穿得很＿＿，从来不买贵的衣服。 | 简朴 节俭
简朴 | jiǎn pǔ | simple and frugal | 简单，不讲究 | 他住的房子很＿＿，只有一张床和一张桌子。 | 朴素
贪心 | tān xīn | greedy | 什么都想要，不满足 | 不要太＿＿，拿一个就够了。
知足 | zhī zú | content | 对已经有的感到满足 | 他很＿＿，觉得现在的生活已经很好了。
名利 | míng lì | fame and wealth | 名声和钱 | 他不追求＿＿，只想安安静静地画画。
珍惜 | zhēn xī | to treasure | 看得很重，不浪费 | 我们要＿＿时间，好好学习。
大方 | dà fang | generous | 不小气 | 他很＿＿，常常请朋友吃饭。
小气 | xiǎo qi | stingy | 不舍得给别人东西 | 他太＿＿了，一块糖也不给别人。
`,
  },
  {
    theme: ["Kindness", "善意"],
    data: `
感恩 | gǎn ēn | grateful | 记住别人的好，心里感谢 | 我们要学会＿＿，记住父母为我们做的一切。
同情心 | tóng qíng xīn | compassion | 对别人的不幸感到难过的心 | 他很有＿＿，看到别人有困难就想帮忙。
关爱 | guān ài | care | 关心爱护 | 老人需要家人的＿＿。
体贴 | tǐ tiē | considerate | 细心地关心别人 | 他对妻子很＿＿，每天给她做早饭。
回报 | huí bào | to repay | 用行动报答 | 他想好好学习，＿＿父母。
助人为乐 | zhù rén - wéi lè | to find joy in helping others | 把帮别家的忙当作开心的事 | 他总是＿＿，大家都很喜欢他。
舍己为人 | shě jǐ - wèi rén | to put others before oneself | 宁肯自身吃亏，也去帮别家 | 他把最后一张票让给了别人，这种＿＿的精神值得学习。
友爱 | yǒu ài | friendly affection | 友好亲爱 | 同学之间要团结＿＿。
谅解 | liàng jiě | to understand and forgive | 明白对方的难处，不再怪罪 | 我迟到是因为路上堵车，希望你能＿＿。
谦虚 | qiān xū | modest | 不骄傲 | 他取得了好成绩，可是很＿＿，说还要继续努力。
`,
  },
  {
    theme: ["Thought", "思想"],
    data: `
哲学 | zhé xué | philosophy | 研究世界和人生根本问题的学问 | 他在大学学的是＿＿，常常思考人为什么活着。
哲理 | zhé lǐ | philosophical insight | 关于人生和世界的深刻道理 | 这个小故事里有深刻的＿＿。
思想 | sī xiǎng | thought | 想法，看法 | 孔子的＿＿对中国影响很大。 | 哲学
思想家 | sī xiǎng jiā | thinker | 有重要思想的人 | 孔子是中国古代伟大的＿＿和教育家。
立场 | lì chǎng | standpoint | 看问题时所处的位置和态度 | 站在对方的＿＿想一想，你就能明白他为什么生气了。
真理 | zhēn lǐ | truth | 正确的道理 | 科学家一生都在追求＿＿。
格言 | gé yán | maxim | 能教育人的简短的话 | “活到老，学到老”是一句＿＿。
见解 | jiàn jiě | insight; view | 对事情的看法 | 他对这个问题有自己的＿＿。 | 立场 思想
理智 | lǐ zhì | reason | 能冷静地思考 | 生气的时候也要保持＿＿。
进步 | jìn bù | progress | 向前发展，变得更好 | 这学期他的中文＿＿很大。
`,
  },
  {
    theme: ["A Life Well Lived", "人生"],
    data: `
人生 | rén shēng | life | 人的一生 | ＿＿只有一次，要好好地过。
追求 | zhuī qiú | to pursue | 努力去得到 | 他一生都在＿＿自己的梦想。
奋斗 | fèn dòu | to strive | 为了目标努力去做 | 经过十年的＿＿，他终于有了自己的公司。
高尚 | gāo shàng | noble | 品德很好 | 帮助别人是一种＿＿的行为。
荣誉 | róng yù | honour | 光荣的名誉 | 这次比赛的胜利是全校的＿＿。
名声 | míng shēng | reputation | 在大家中间的评价 | 他在这个城市里＿＿很好，大家都相信他。
羞耻 | xiū chǐ | shame | 觉得自己做错了而不好意思 | 抄别人的作业是一件让人感到＿＿的事。
使命 | shǐ mìng | mission | 重大的责任 | 保护病人的健康是医生的＿＿。
尊严 | zūn yán | dignity | 不能被别人看不起的身份 | 每个人都有＿＿，不应该被人看不起。
担当 | dān dāng | to take on responsibility | 承担责任 | 出了问题，他总是主动＿＿，不怪别人。
`,
  },
  {
    theme: ["The Individual and the Group", "个人和集体"],
    data: `
个人 | gè rén | individual | 单个的人 | 这是我＿＿的看法，不代表公司。
集体 | jí tǐ | collective | 很多人组成的整体 | 我们班是一个团结的＿＿。
个人主义 | gè rén / zhǔ yì | individualism | 把个人放在最重要位置的想法 | 只想着自己、不管别人，这是＿＿。
集体主义 | jí tǐ / zhǔ yì | collectivism | 把集体利益放在最重要位置的想法 | ＿＿认为，集体的利益比个人的利益更重要。
无私 | wú sī | selfless | 不为自己 | 母亲的爱是最＿＿的。
奉献 | fèng xiàn | to devote | 把力量、时间交给事业或别人 | 这位老师把一生都＿＿给了教育。
社会责任 | shè huì / zé rèn | social responsibility | 对公众应该承担的义务 | 企业不只是要赚钱，也要承担＿＿。
一视同仁 | yī shì - tóng rén | to treat all alike | 对谁都一样对待 | 老师对所有学生都＿＿。
以人为本 | yǐ rén - wéi běn | people-centred | 把人放在最重要的位置 | 城市的建设要＿＿，多为市民着想。
自强 | zì qiáng | to strive to better oneself | 自己努力向上 | 他从小没有父母，但很＿＿，自己考上了大学。
`,
  },
];
