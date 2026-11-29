// The judged writing of native grades 1 and 2 (docs/chinese-curriculum.md §18.9): writing what one wants to say in
// grade 1, writing about a picture and writing what one imagines in grade 2. Each task has one model written for this
// subject. A task of writing about a picture shows its picture (./scenes.ts) and says in words what it shows. A Chinese character counts as a word
// in every length. A child of these grades says the text rather than writes it (src/child.ts), so the tasks are said
// aloud; the speech service writes down what was said, and the judge reads that.

import { type CriterionSpec, type Text, t } from "@ga/content";
import { criterionById, point, type WritingItem, writingGenerator } from "@ga/subject-chinese";

import type { GradeTopic } from "../grammar/index.ts";
import { earlySentenceId } from "./early-sentences.ts";
import { withScenes } from "./scenes.ts";

/** criterion finds a criterion by its id, failing when there is none. */
const criterion = (id: string): CriterionSpec => {
  const found = criterionById(id);
  if (!found) throw new Error(`unknown criterion ${id}`);
  return found;
};

/** worked writes the solution of a task: what to plan, the model as one good answer, and how to check one's own. */
const worked =
  (plan: Text, check: Text) =>
  (model: string): Text =>
    t(
      `**Step 1: plan what to say.** ${plan.en}\n\n**Step 2: write it in sentences.** One good answer:\n\n> ${model}\n\n**Check.** ${check.en}`,
      `**第一步：想好要写什么。**${plan["zh-CN"]}\n\n**第二步：用几句话写下来。**一篇好的答案：\n\n> ${model}\n\n**检验。** ${check["zh-CN"]}`,
    );

/** selfBank are the tasks of writing-1-want-to-say on oneself. */
const selfBank: readonly WritingItem[] = [
  {
    task: "写一写你自己：你叫什么名字，今年几岁，在哪里上学。",
    model: "我叫王小明，今年七岁了。我在红星小学上一年级，我很喜欢我的学校。",
  },
  {
    task: "写一写你每天早上做什么。",
    model: "我每天早上六点半起床，先洗脸刷牙，再吃早饭。吃完饭，妈妈送我去上学。",
  },
  {
    task: "写一写你会做的一件事。",
    model: "我会自己穿衣服，还会帮妈妈扫地。妈妈说我长大了，我心里很高兴。",
  },
  {
    task: "写一写你的家里有谁。",
    model: "我家有四口人：爸爸、妈妈、哥哥和我。爸爸妈妈很爱我们，哥哥常常和我一起玩。",
  },
  {
    task: "写一写你放学回家以后做什么。",
    model: "放学回家以后，我先写作业，再看一会儿书。吃过晚饭，我和爸爸下楼走一走。",
  },
  {
    task: "写一写你的好朋友。",
    model: "我的好朋友叫小红，她和我在一个班。我们一起上学，一起做游戏，从来不吵架。",
  },
  {
    task: "写一写你星期天做了什么。",
    model: "星期天，我和妈妈去公园玩。我们看了花，还看了小鸟在树上唱歌。我玩得很开心。",
  },
  {
    task: "写一写你长大了想做什么。",
    model: "我长大了想当一名老师。我要像我的老师一样，教小朋友读书写字。",
  },
  {
    task: "写一写你的生日是怎么过的。",
    model: "我的生日在十月。那天，妈妈给我买了一个大蛋糕，爸爸送给我一本书。我吹了蜡烛，许了一个愿，大家一起给我唱生日歌。",
  },
  {
    task: "写一写你的书包里有什么。",
    model: "我的书包是蓝色的。书包里有语文书、数学书，还有一个铅笔盒。铅笔盒里有三支铅笔和一块橡皮。",
  },
  {
    task: "写一写你晚上睡觉前做什么。",
    model: "晚上睡觉前，我先洗脸、刷牙、洗脚，再把明天要用的书放进书包。然后，我听妈妈讲一个故事，就睡着了。",
  },
  {
    task: "写一写你帮家里做过的一件事。",
    model: "昨天，我帮妈妈择菜。我把黄叶子摘下来，把好的放进盆里。妈妈说我是她的好帮手，我听了很开心。",
  },
  {
    task: "写一写你的老师。",
    model: "我的语文老师姓李，她的头发长长的，说话的声音很好听。她每天都教我们读书写字，我们都很喜欢她。",
  },
  {
    task: "写一写你最高兴的一件事。",
    model: "最高兴的一件事，是我学会了骑自行车。爸爸在后面扶着我，后来他悄悄松开了手，我自己骑了好远好远。",
  },
  {
    task: "写一写你的爷爷或者奶奶。",
    model: "我的奶奶今年六十五岁了。她的头发白白的，脸上总是笑眯眯的。她会包饺子，包的饺子可好吃了。",
  },
  {
    task: "写一写你怎样去上学。",
    model: "我家离学校不远，每天早上，爸爸骑电动车送我去上学。路上要过一个路口，我们都等绿灯亮了才走。",
  },
  {
    task: "写一写你下雨天在家做什么。",
    model: "下雨天不能出去玩，我就在家里画画。我画了一把大伞，伞下面有我和妈妈。画好了，我把它贴在墙上。",
  },
  {
    task: "写一写你学会的一首儿歌。",
    model: "我学会了一首儿歌，叫《小星星》。晚上，我站在窗前，看着天上的星星，一边拍手一边唱，妈妈也跟着我一起唱。",
  },
  {
    task: "写一写你身上最喜欢的东西。",
    model: "我最喜欢我的红鞋子。它是新买的，上面有两只小兔子。我穿着它走路，觉得自己跑得特别快。",
  },
  {
    task: "写一写你今天在学校学到了什么。",
    model: "今天在学校，老师教我们认识了五个新字，还教我们唱了一首新歌。回到家，我把新字写给妈妈看。",
  },
];

/** likeBank are the tasks of writing-1-want-to-say on something one likes. */
const likeBank: readonly WritingItem[] = [
  {
    task: "写一写你喜欢的一种动物。",
    model: "我喜欢小白兔。它的毛白白的，耳朵长长的，眼睛红红的。它最爱吃青菜和萝卜，跑起来一跳一跳的，真可爱。",
  },
  {
    task: "写一写你喜欢的一种水果。",
    model: "我最喜欢吃西瓜。西瓜外面是绿色的，里面是红色的，还有黑黑的子。夏天吃一口西瓜，又甜又凉，真好吃！",
  },
  {
    task: "写一写你喜欢的一个玩具。",
    model: "我有一个小熊，是奶奶送给我的。它的身子是黄色的，摸起来软软的。我每天晚上都抱着它睡觉。",
  },
  {
    task: "写一写你喜欢的一个季节。",
    model: "我喜欢春天。春天来了，小草绿了，花儿开了，小鸟在树上唱歌。我和小朋友们在草地上做游戏，玩得真开心。",
  },
  {
    task: "写一写你喜欢的一种花。",
    model: "我喜欢向日葵。它的花大大的，黄黄的，像一个小太阳。它总是对着太阳笑，我看了也想笑。",
  },
  {
    task: "写一写你喜欢的一种书。",
    model: "我喜欢看故事书。每天睡觉前，妈妈给我读一个故事。书里有会说话的小动物，还有好看的画，我一看就是半天。",
  },
  {
    task: "写一写你喜欢的一项运动。",
    model: "我喜欢跑步。每天下午放学，我都和同学在操场上跑两圈。跑完以后，我出了一身汗，可是心里很高兴。",
  },
  {
    task: "写一写你喜欢吃的一种饭菜。",
    model: "我喜欢吃妈妈做的西红柿炒鸡蛋。红红的西红柿，黄黄的鸡蛋，看着就好吃。我每次都能吃两碗米饭。",
  },
  {
    task: "写一写你喜欢的一种颜色。",
    model: "我最喜欢绿色。小草是绿色的，树叶是绿色的，青蛙也是绿色的。我的铅笔盒是绿色的，我的水杯也是绿色的。看到绿色，我就觉得很舒服。",
  },
  {
    task: "写一写你喜欢的一种小鸟。",
    model: "我喜欢小麻雀。它的身子小小的，羽毛是灰褐色的。它在地上一跳一跳地找吃的，叽叽喳喳地叫个不停。我一走过去，它就飞到树上去了。",
  },
  {
    task: "写一写你喜欢的一个节日。",
    model: "我最喜欢过春节。春节的时候，家家户户贴春联，挂红灯笼。我穿上新衣服，跟着爸爸妈妈去给爷爷奶奶拜年，还能收到红包，真高兴。",
  },
  {
    task: "写一写你喜欢的一种天气。",
    model: "我喜欢下雪天。雪花从天上飘下来，白白的，轻轻的。地上、房子上、树上都白了。我和小伙伴在雪地里堆雪人、打雪仗，玩得手都红了。",
  },
  {
    task: "写一写你喜欢的一种小虫子。",
    model: "我喜欢小蜜蜂。它穿着黄黑相间的衣服，嗡嗡嗡地飞来飞去。它每天都在花丛里采蜜，从早忙到晚。我觉得小蜜蜂真勤劳。",
  },
  {
    task: "写一写你喜欢的一个游戏。",
    model:
      "我最喜欢玩老鹰捉小鸡。一个人当老鹰，一个人当鸡妈妈，别的小朋友当小鸡。老鹰来抓小鸡，鸡妈妈张开手保护小鸡，大家又跑又叫，可好玩了。",
  },
  {
    task: "写一写你喜欢的一种蔬菜。",
    model: "我喜欢吃黄瓜。黄瓜长长的，绿绿的，身上有小刺。洗干净以后，咬一口，脆脆的，凉凉的。妈妈还会用黄瓜做凉菜，我一下子就能吃一盘。",
  },
  {
    task: "写一写你喜欢的一个地方。",
    model: "我喜欢我家楼下的小公园。公园里有花，有草，还有滑梯和秋千。每天傍晚，我都和妈妈去那里玩。我坐在秋千上，荡得高高的，像在飞一样。",
  },
  {
    task: "写一写你喜欢的一首歌。",
    model: "我喜欢《找朋友》这首歌。唱的时候，我们一边唱，一边找一个小朋友，敬个礼，握握手。唱完了，大家都成了好朋友，教室里全是笑声。",
  },
  {
    task: "写一写你喜欢的一种小鱼。",
    model: "我家养了两条金鱼。它们的身子红红的，尾巴像一把小扇子。我喂它们吃东西的时候，它们就张开小嘴游过来，吃得可香了。",
  },
  {
    task: "写一写你喜欢的一件衣服。",
    model: "我喜欢我的黄色雨衣。它上面有一个帽子，帽子上还有两只小耳朵。下雨的时候，我穿着它去上学，就像一只小黄鸭，同学们都说好看。",
  },
  {
    task: "写一写你喜欢的一种树。",
    model: "我喜欢学校门口的大柳树。春天，它长出了细细的绿叶子，长长的柳枝垂下来，风一吹，就摆来摆去，好像在跟我们打招呼。",
  },
];

/** pictureBank are the tasks of writing-2-picture: each says in words what its picture shows. */
export const pictureBank: readonly WritingItem[] = [
  {
    task: "图上画的是：放学时下着大雨，学校门口，小明没有带伞，站在门口；小红撑着一把红伞走过来，后来两个人撑着一把伞回家。",
    model:
      "放学了，天下起了大雨。小明没有带伞，站在学校门口，急得不知道怎么办。这时，小红撑着一把红伞走过来，说：“我们一起走吧！”两个人撑着一把伞，高高兴兴地往家走去。",
  },
  {
    task: "图上画的是：晴天，公园的草地上，一个男孩在放风筝，一只小狗跟在他后面跑，天上飘着白云。",
    model:
      "星期天，天气真好，蓝蓝的天上飘着几朵白云。小军在公园的草地上放风筝，风筝飞得又高又远。他的小狗也跟在后面跑来跑去，好像也想飞上天去。小军开心地笑了。",
  },
  {
    task: "图上画的是：上课时，教室里，一个男孩的铅笔掉在地上，同桌的女孩弯下腰帮他捡起来，男孩在说谢谢。",
    model:
      "上课的时候，小明的铅笔掉在了地上。同桌小丽看见了，马上弯下腰，帮他把铅笔捡了起来。小明小声地说：“谢谢你！”小丽笑着说：“不用谢。”",
  },
  {
    task: "图上画的是：晚上，家里，爸爸在厨房洗碗，妈妈在扫地，一个女孩拿着毛巾在擦桌子。",
    model:
      "吃过晚饭，我们一家人一起打扫。爸爸在厨房里洗碗，妈妈拿着扫把扫地，我拿着毛巾，把桌子擦得干干净净。家里很快变得整整齐齐，我们都很高兴。",
  },
  {
    task: "图上画的是：早上，路口亮着红灯，一位老奶奶提着菜篮，一个男孩扶着她，等绿灯过马路。",
    model:
      "早上，我在路口看见一位老奶奶，她提着一篮菜，要过马路。红灯亮着，我走过去扶着她。等绿灯亮了，我们才一起慢慢地走过马路。老奶奶笑着说：“谢谢你，好孩子！”",
  },
  {
    task: "图上画的是：春天，山坡上，三个孩子在种小树，一个在挖坑，一个扶着树苗，一个提着水桶浇水。",
    model:
      "春天到了，小明、小红和小方来到山坡上种树。小明拿着铁锹挖坑，小红扶着小树苗，小方提来一桶水，给小树浇水。小树种好了，他们说：“小树，快快长大吧！”",
  },
  {
    task: "图上画的是：冬天，院子里的雪地上，两个孩子在堆雪人，雪人戴着红帽子，鼻子是一根胡萝卜。",
    model:
      "冬天，下了一场大雪。小江和妹妹跑到院子里堆雪人。他们先滚了一个大雪球做身子，又滚了一个小雪球做头。妹妹给雪人戴上红帽子，小江给它插上一根胡萝卜当鼻子。雪人好像在对他们笑呢。",
  },
  {
    task: "图上画的是：星期六，动物园里，一家人在看大熊猫，大熊猫抱着竹子在吃，孩子在给它拍照。",
    model:
      "星期六，爸爸妈妈带我去动物园。我们来到大熊猫馆，看见一只大熊猫坐在地上，抱着一根竹子吃得正香。它黑黑的眼圈，圆圆的身子，真可爱。我拿出相机，给它拍了好几张照片。",
  },
  {
    task: "图上画的是：下午，图书馆里，几个孩子安静地坐着看书，一个男孩站起来，把看完的书放回书架。",
    model:
      "下午，我们来到图书馆。大家坐在桌子旁边，安安静静地看书，谁也不说话。小明看完了一本书，轻轻地站起来，把书放回了书架上，又拿了一本新的。",
  },
  {
    task: "图上画的是：运动会上，操场的跑道上，一个女孩跑步时摔倒了，两个同学跑过去扶她起来，旁边的同学在加油。",
    model:
      "学校开运动会了。小丽在跑步的时候，一不小心摔倒了。同学小红和小方看见了，马上跑过去把她扶起来。小丽站起来，忍着疼，又往前跑，大家都为她加油。",
  },
  {
    task: "图上画的是：早上，树上有一个鸟窝，鸟妈妈叼着虫子喂三只小鸟，一个男孩在树下抬头看。",
    model:
      "早上，我在树下玩，听见树上“叽叽喳喳”地叫。我抬头一看，原来树上有一个鸟窝。鸟妈妈叼着一条小虫飞回来，三只小鸟张大了嘴，抢着要吃。我看着它们，心里想：鸟妈妈真辛苦啊！",
  },
  {
    task: "图上画的是：夏天，海边的沙滩上，一个女孩在用沙子堆城堡，弟弟提着小桶在捡贝壳，远处的海上有几只小船。",
    model:
      "夏天，爸爸妈妈带我和弟弟去海边。我坐在沙滩上，用沙子堆了一座大城堡。弟弟提着小桶，在沙滩上捡了好多贝壳。远远的海上，有几只小船在慢慢地走。我们玩得都不想回家了。",
  },
  {
    task: "图上画的是：中午，学校食堂里，一个男孩吃完饭，把碗里的米饭吃得干干净净，又把餐盘送回放餐盘的地方。",
    model:
      "中午，同学们在食堂里吃饭。小东吃得很认真，把碗里的米饭一粒一粒都吃完了，碗里干干净净的。吃完饭，他端起餐盘，把它送回了放餐盘的地方。阿姨看见了，笑着夸他是个好孩子。",
  },
  {
    task: "图上画的是：秋天，果园里，树上结满了红红的苹果，爷爷站在梯子上摘苹果，一个女孩在下面拿着篮子接。",
    model:
      "秋天到了，果园里的苹果熟了，一个个红红的，像小灯笼挂在树上。爷爷站在梯子上，伸手摘下一个大苹果。小芳在下面拿着篮子，一边接一边说：“爷爷，慢一点！”不一会儿，篮子就装满了。",
  },
  {
    task: "图上画的是：晚上，家里的客厅，奶奶坐在椅子上，一个男孩在给奶奶捶背，桌上放着一杯热茶。",
    model:
      "晚上，奶奶干了一天的活，坐在椅子上休息。小军给奶奶倒了一杯热茶，放在桌子上，又站在奶奶身后，用小拳头轻轻地给奶奶捶背。奶奶笑着说：“我的乖孙子，真懂事！”",
  },
  {
    task: "图上画的是：下雪后的早上，小路上，几个孩子拿着扫帚和铁锹在扫雪，路边有一位叔叔在帮忙。",
    model:
      "下了一夜的大雪，早上起来，小路上全是白白的雪，走路很滑。几个小朋友拿着扫帚和铁锹，来到路上扫雪。路边的叔叔看见了，也拿起铁锹来帮忙。不一会儿，小路就扫干净了，大家走起来再也不怕滑倒了。",
  },
  {
    task: "图上画的是：公园的湖边，一个小女孩的气球飞到了树上，一个大哥哥踮起脚，用一根长竹竿帮她把气球取下来。",
    model:
      "星期天，小丽在公园的湖边玩。一阵风吹来，她手里的红气球飞走了，挂在了树枝上。小丽急得快哭了。这时，一个大哥哥走过来，拿起一根长竹竿，踮起脚，把气球轻轻地拨了下来。小丽高兴地说：“谢谢大哥哥！”",
  },
  {
    task: "图上画的是：教室里，下课了，一个男孩踩在椅子上擦黑板，另一个男孩在下面扶着椅子。",
    model:
      "下课了，今天是小林和小强值日。黑板上写满了字，小林个子矮，就踩在椅子上擦黑板。小强怕他摔下来，在下面紧紧地扶着椅子。不一会儿，黑板就擦得干干净净的。两个人看着黑板，都笑了。",
  },
  {
    task: "图上画的是：小河边，一只小鸭子掉进了水沟里出不来，两个孩子趴在沟边，用一个网兜把小鸭子捞了上来，鸭妈妈在旁边叫。",
    model:
      "小河边有一条水沟，一只小鸭子不小心掉了进去，怎么也爬不上来。鸭妈妈在旁边“嘎嘎”地叫，急得团团转。小明和小华看见了，赶快趴在沟边，用一个网兜把小鸭子捞了上来。小鸭子回到了妈妈的身边，鸭妈妈好像在说谢谢。",
  },
  {
    task: "图上画的是：中秋节的晚上，院子里，一家人坐在桌子旁边吃月饼，天上挂着一个又大又圆的月亮。",
    model:
      "中秋节的晚上，天上挂着一个又大又圆的月亮。我们一家人坐在院子里，桌子上放着月饼和水果。爷爷给我们讲嫦娥的故事，我一边吃月饼，一边看月亮。月亮又圆又亮，好像也在听故事呢。",
  },
];

/** imaginationBank are the tasks of writing-2-imagination. */
const imaginationBank: readonly WritingItem[] = [
  {
    task: "想象一下：如果你有一双会飞的翅膀，你会飞到哪里去？",
    model:
      "如果我有一双会飞的翅膀，我要先飞到白云上面，在软软的云上睡一觉。醒来以后，我飞到大海上，看鱼儿在水里游来游去。天黑了，我再飞回家，把看到的都告诉妈妈。",
  },
  {
    task: "想象一支神奇的笔：它是什么样子的，能做什么？",
    model:
      "我想有一支神奇的笔。它是蓝色的，样子像一条小鱼。它会自己写字，我说什么，它就写什么。我写错了字，它还会“嘀嘀”地叫，提醒我改过来。有了它，我写作业又快又好。",
  },
  {
    task: "想象一下：如果小树会说话，它会对你说什么？",
    model:
      "如果小树会说话，它一定会对我说：“小朋友，谢谢你每天给我浇水！”它还会说：“请不要在我身上画画，我会疼的。”我会天天来看它，跟它说说学校里的事。",
  },
  {
    task: "想象你变成了一只小蚂蚁：你看到了什么，发生了什么事？",
    model:
      "有一天，我变成了一只小蚂蚁。小草在我身边，像一棵棵大树。一滴水落下来，像一个大水球，差点把我冲走。后来，我和别的蚂蚁一起，把一块饼干搬回了家，大家都很开心。",
  },
  {
    task: "想象一座建在云上的房子：它是什么样子的，住在里面会怎么样？",
    model:
      "我想在云上建一座房子。房子是白色的，软软的，像棉花糖一样。房子里有一个大窗户，从窗户往下看，能看见高山和大河。下雨的时候，我坐在门口，看雨从脚下落下去。",
  },
  {
    task: "想象一只会说话的小狗：它是什么样子的，和你说了些什么？",
    model:
      "我想有一只会说话的小狗。它的毛黄黄的，耳朵尖尖的，尾巴一摇一摇的。早上，它跑到我的床边说：“小主人，快起床，我们去公园玩吧！”到了公园，我们一起跑啊跳啊，玩得可开心了。",
  },
  {
    task: "想象一辆会变的汽车：它是什么样子的，能变成什么？",
    model:
      "我想有一辆会变的汽车。它平时是红色的，在路上跑得很快。遇到大河，它就变成一条船，在水上开。路上车太多了，它就长出翅膀，飞到天上去。坐在里面的人都很高兴。",
  },
  {
    task: "想象你到月亮上去玩：你看到了什么，做了什么？",
    model:
      "有一天晚上，我坐着一艘小飞船飞到了月亮上。月亮上没有花草，到处都是白白的石头。我轻轻一跳，就跳得好高好高。我回头一看，地球像一个蓝色的大球，挂在天上。",
  },
  {
    task: "想象你有一个会帮忙的小机器人：它是什么样子的，会帮你做什么？",
    model:
      "我有一个小机器人，它有圆圆的头，大大的眼睛。早上，它叫我起床，帮我拿好书包。妈妈做饭的时候，它帮妈妈洗菜。晚上，它给我讲故事，陪我睡觉。我真喜欢它。",
  },
  {
    task: "想象一棵神奇的树：它是什么样子的，会结出什么？",
    model:
      "我想种一棵神奇的树。它的叶子是彩色的，有红的、黄的，还有绿的。它结出来的不是果子，是书本、皮球和铅笔。哪个小朋友没有书，就可以来树下摘一本。",
  },
  {
    task: "想象一下：如果雨点是彩色的，会怎么样？",
    model:
      "如果雨点是彩色的，那一定很好看。红色的雨点落在花上，花更红了。绿色的雨点落在草地上，小草更绿了。下完雨，地上像铺了一块大花布，小朋友们都跑出来看。",
  },
  {
    task: "想象你变成一条小鱼，在海底玩：你看到了什么，发生了什么事？",
    model:
      "我变成了一条小鱼，游到了海底。海底有好多五颜六色的珊瑚，像一片花园。一只大海龟游过来，背着我在海里转了一圈。后来，我们还和小虾玩捉迷藏，玩得真开心。",
  },
  {
    task: "想象一下：如果你变成了一朵白云，你会去哪里，做什么？",
    model:
      "如果我变成了一朵白云，我要在天上慢慢地飘。我飘到小山上面，给小山戴一顶白帽子。我飘到干旱的田里，下一场雨，让小苗喝个饱。累了，我就躺在蓝蓝的天上，看下面的小朋友们放风筝。",
  },
  {
    task: "想象一双神奇的鞋子：它是什么样子的，穿上它会怎么样？",
    model:
      "我想有一双神奇的鞋子。它是红色的，上面有两个小轮子。穿上它，我想去哪里，它就带我去哪里。上学的时候，我一下子就到了学校。奶奶住得远，我穿上它，一会儿就能去看奶奶了。",
  },
  {
    task: "想象一下：如果小花会唱歌，花园里会是什么样子？",
    model:
      "如果小花会唱歌，花园里一定热闹极了。红花唱着高高的歌，黄花唱着低低的歌，小草在旁边打着拍子。蝴蝶和蜜蜂都飞来听，听得不想走了。我也坐在花园里，跟着它们一起唱。",
  },
  {
    task: "想象你住在一个大南瓜里：它是什么样子的，你在里面做什么？",
    model:
      "我住在一个大南瓜里。南瓜黄黄的，圆圆的，有一扇小门和两个小窗户。里面香香的，墙是软软的。白天，我在里面看书、画画；晚上，我躺在南瓜里睡觉，做了一个甜甜的梦。",
  },
  {
    task: "想象一下：如果你会和小动物说话，你最想和谁说什么？",
    model:
      "如果我会和小动物说话，我最想和小猫说话。我要问它：“你为什么喜欢晒太阳？”我还要问它：“晚上你出去玩，看到了什么？”我想它一定会告诉我很多有意思的事。",
  },
  {
    task: "想象一把神奇的雨伞：它是什么样子的，能做什么？",
    model:
      "我有一把神奇的雨伞。它是彩色的，像一道彩虹。下雨的时候，它能变得很大很大，让好多小朋友一起在下面躲雨。天热的时候，它能吹出凉凉的风。我还能拿着它，飞到天上去。",
  },
  {
    task: "想象你有一个会变大变小的口袋：你会把什么放进去？",
    model:
      "我有一个会变大变小的口袋。我把一整座公园放进去，想玩的时候就拿出来。我把冬天的雪放进去，夏天拿出来堆雪人。我还要把妈妈的笑脸放进去，什么时候想妈妈了，就拿出来看一看。",
  },
  {
    task: "想象一下：如果星星掉到了你家的院子里，会怎么样？",
    model:
      "一天晚上，一颗小星星掉到了我家的院子里。它亮亮的，小小的，在草地上一闪一闪。我把它捧起来，它对我说：“我想回家。”我就和它一起爬上了高高的大树，把它送回了天上。从那以后，它每天晚上都对着我眨眼睛。",
  },
];

/** earlyJudgedTopics are the judged writing topics of grades 1 and 2, in order. */
export const earlyJudgedTopics: readonly GradeTopic[] = [
  {
    grade: 1,
    topic: {
      id: "writing-1-want-to-say",
      title: t("Writing What I Want to Say", "写自己想说的话"),
      summary: t(
        "Write in Chinese what you want to say: a sentence or two about yourself, and a few sentences about something you like.",
        "用中文写自己想说的话：写一两句关于自己的话，再用几句话写自己喜欢的东西。",
      ),
      intro: t(
        "Writing starts with what you want to say. Think it through first, then say it one sentence at a time, pausing after each. “我叫王小明，今年七岁了。” is a sentence about yourself; “我喜欢小白兔。它的耳朵长长的，跑起来一跳一跳的。” tells about something you like, and says what it is like.\n\nWhat you say is written down and read by a judge who checks it against two questions, shown with your result. The first knowledge point writes about yourself, the second about something you like.",
        "写话，就是把自己想说的话说清楚。先在心里想一想，再一句一句地说出来，说完一句停一停。“我叫王小明，今年七岁了。”是写自己的一句话；“我喜欢小白兔。它的耳朵长长的，跑起来一跳一跳的。”写了自己喜欢的东西，还说出了它是什么样子。\n\n说完以后，你说的话会被记下来，按两个问题来看你说得怎么样，结果会告诉你。第一个知识点写自己，第二个写自己喜欢的东西。",
      ),
      prerequisites: [earlySentenceId(1, 4)],
      xp: 18,
      strand: "writing",
      encompasses: [],
      criteria: ["zh1-say-self", "zh1-say-ends", "zh1-say-like"].map(criterion),
      knowledgePoints: [
        point(
          "writing-1-want-to-say-self",
          t("A Sentence about Myself", "写一写自己"),
          t(
            "A sentence about yourself says one true thing about you: your name, your age, your family, what you do. Start with 我, say the thing, and stop when it is said.\n\nFor “写一写你每天早上做什么”: “我每天早上六点半起床，先洗脸刷牙，再吃早饭。”\n\n> **Watch out.** Say one thing, then pause. “我叫小明我七岁我上一年级” runs three sentences together; say “我叫小明。” then “我七岁了。”",
            "写自己的一句话，要说出自己的一件真实的事：名字、年纪、家里人、每天做什么。用“我”开头，把事情说出来，说完就停一停。\n\n比如“写一写你每天早上做什么”：“我每天早上六点半起床，先洗脸刷牙，再吃早饭。”\n\n> **注意。** 说完一件事，停一停再说下一句。“我叫小明我七岁我上一年级”把三句话连在了一起，要说成“我叫小明。”“我七岁了。”",
          ),
          writingGenerator(
            t(
              "Say a sentence or two in Chinese about yourself, as the task asks. Pause after each sentence.",
              "按要求，说一两句关于自己的话。说完一句，停一停。",
            ),
            selfBank,
            ["zh1-say-self", "zh1-say-ends"],
            { minWords: 20, maxChars: 300 },
            worked(
              t(
                "Say to yourself the true thing the task asks about you, one thing at a time.",
                "在心里说一说题目问的那件关于自己的事，一件一件地说。",
              ),
              t(
                "Listen back to what you said: each sentence says something true about you that the task asks, and stops when it is said.",
                "把说的话再听一遍：每句都说了题目要的关于自己的事，说完一件事就停了。",
              ),
            ),
          ),
        ),
        point(
          "writing-1-want-to-say-like",
          t("Something I Like", "写自己喜欢的东西"),
          t(
            "To write about something you like, first name it, then say at least two things about it: what it looks like, what it does, why you like it.\n\n“我喜欢小白兔。它的毛白白的，耳朵长长的。它跑起来一跳一跳的，真可爱。” names the rabbit and says how it looks and moves.\n\n> **Watch out.** “我喜欢小白兔，我很喜欢它，我真的喜欢它” says only that you like it. Tell the reader what it is like.",
            "写自己喜欢的东西，先说出它是什么，再至少说两点：它是什么样子的，它会做什么，你为什么喜欢它。\n\n比如“我喜欢小白兔。它的毛白白的，耳朵长长的。它跑起来一跳一跳的，真可爱。”说出了小白兔，还写了它的样子和它怎么跑。\n\n> **注意。** “我喜欢小白兔，我很喜欢它，我真的喜欢它”只说了喜欢。要告诉读者它是什么样子的。",
          ),
          writingGenerator(
            t(
              "Say a few sentences in Chinese about the thing the task asks for: name it, and say at least two things about it.",
              "按要求，说几句话：说出你喜欢的是什么，再至少说两点关于它的话。",
            ),
            likeBank,
            ["zh1-say-like", "zh1-say-ends"],
            { minWords: 30, maxChars: 400 },
            worked(
              t(
                "Name the thing you like, then think of two things to say about it: how it looks, what it does, or why you like it.",
                "先想好喜欢的是什么，再想两点要说的：它的样子，它会做什么，或者你为什么喜欢它。",
              ),
              t(
                "Listen back: it names the thing, says at least two things about it, and each sentence says one whole thing.",
                "再听一遍：说出了喜欢的是什么，至少说了两点，每句话都说完了一件事。",
              ),
            ),
          ),
        ),
      ],
    },
  },
  {
    grade: 2,
    topic: {
      id: "writing-2-picture",
      title: t("Writing About a Picture", "看图写话"),
      summary: t(
        "Write in Chinese about a picture: who is in it and what they are doing, in a few sentences in order.",
        "用中文看图写话：写清楚图上有谁、在做什么，用几句话按顺序写下来。",
      ),
      intro: t(
        "To write about a picture, look first: when and where is it, who is in it, what are they doing? Then say it in sentences, in an order that makes sense. A picture of two children sharing an umbrella at the school gate in the rain becomes: “放学了，天下起了大雨。小明没有带伞，站在学校门口。小红撑着一把红伞走过来，两个人一起走回家。”\n\nEach task shows its picture and also says in words what it shows. The first knowledge point writes who is in the picture and what they do, the second puts a few sentences in order.",
        "看图写话，先看清楚：什么时候，在哪里，图上有谁，他们在做什么。再用几句话按顺序写出来。比如一幅画上，下雨天两个孩子在学校门口合撑一把伞，可以写成：“放学了，天下起了大雨。小明没有带伞，站在学校门口。小红撑着一把红伞走过来，两个人一起走回家。”\n\n每道题给出一幅图，也用文字说出图上画的是什么。第一个知识点写图上有谁、在做什么，第二个把几句话按顺序写好。",
      ),
      prerequisites: [earlySentenceId(2, 2), "writing-1-want-to-say"],
      xp: 18,
      strand: "writing",
      encompasses: [],
      criteria: ["zh2-picture-who", "zh2-picture-what", "zh2-picture-order"].map(criterion),
      knowledgePoints: [
        point(
          "writing-2-picture-who",
          t("Who Is in It and What They Do", "图上有谁，在做什么"),
          t(
            "Look at the picture in turn: when and where it is, who is in it, and what each one is doing. Write a sentence for each.\n\nIn the picture of the park: “星期天，小军在公园的草地上放风筝。他的小狗跟在后面跑。”\n\n> **Watch out.** Write what the picture shows. If the boy is flying a kite, do not write that he is playing football.",
            "按顺序看图：什么时候，在哪里，图上有谁，每个人在做什么。每样写一句。\n\n比如公园那幅图：“星期天，小军在公园的草地上放风筝。他的小狗跟在后面跑。”\n\n> **注意。** 要写图上画了的。图上的男孩在放风筝，就不能写成在踢球。",
          ),
          writingGenerator(
            t(
              "Look at the picture and say a few sentences in Chinese: when and where it is, who is in it and what they are doing.",
              "看图，说几句话：说清楚什么时候、在哪里、图上有谁、在做什么。",
            ),
            withScenes(pictureBank),
            ["zh2-picture-who", "zh2-picture-what"],
            { minWords: 40, maxChars: 500 },
            worked(
              t(
                "Look at the picture: when and where it is, who is in it, and what each one is doing.",
                "看清楚图：什么时候，在哪里，有谁，每个人在做什么。",
              ),
              t(
                "Look at the picture again with your sentences: each one you wrote about is in it, doing what you say.",
                "对着图再读一遍写的话：写到的人和动物图上都有，做的事也和图上一样。",
              ),
            ),
          ),
        ),
        point(
          "writing-2-picture-order",
          t("A Few Sentences in Order", "按顺序写几句话"),
          t(
            "Put the sentences in an order: first when and where, then what happens, last how it ends or what someone says or feels. Words such as 这时, 后来 and 最后 help join them.\n\n“吃过晚饭，我们一家人一起打扫。爸爸洗碗，妈妈扫地，我擦桌子。家里很快变得整整齐齐。”\n\n> **Watch out.** Sentences that only list what is in the picture, “有爸爸。有妈妈。有桌子。”, are not yet a piece. Join them into one thing that happens.",
            "几句话要有顺序：先写什么时候、在哪里，再写发生了什么，最后写结果，或者谁说了什么、心里怎么想。“这时”“后来”“最后”这些词能把句子连起来。\n\n比如：“吃过晚饭，我们一家人一起打扫。爸爸洗碗，妈妈扫地，我擦桌子。家里很快变得整整齐齐。”\n\n> **注意。** 只把图上的东西一样一样列出来，比如“有爸爸。有妈妈。有桌子。”，还不是一段话。要把它们连成一件事来写。",
          ),
          writingGenerator(
            t(
              "Look at the picture and say a few sentences in Chinese, in order: when and where, what happens, and how it ends.",
              "看图，按顺序说几句话：什么时候、在哪里，发生了什么，结果怎么样。",
            ),
            withScenes(pictureBank),
            ["zh2-picture-order", "zh2-picture-what"],
            { minWords: 50, maxChars: 500 },
            worked(
              t(
                "Plan the order: when and where first, then what happens, last how it ends.",
                "先想好顺序：先写什么时候、在哪里，再写发生了什么，最后写结果。",
              ),
              t(
                "Read the sentences one after another: each follows from the one before, and together they tell one thing that happens.",
                "把句子连起来读一遍：每一句都接着前一句，合起来讲的是一件事。",
              ),
            ),
          ),
        ),
      ],
    },
  },
  {
    grade: 2,
    topic: {
      id: "writing-2-imagination",
      title: t("Writing What I Imagine", "写想象中的事物"),
      summary: t(
        "Write in Chinese about something imagined: what it is like, and what happens with it.",
        "用中文写想象中的事物：它是什么样子的，发生了什么事。",
      ),
      intro: t(
        "To write what you imagine, picture it clearly first, then tell it as if it were there. A magic pen: “它是蓝色的，样子像一条小鱼。它会自己写字，我说什么，它就写什么。” says what the pen looks like and what it can do.\n\nThe first knowledge point says what the imagined thing is like, the second tells what happens with it.",
        "写想象中的事物，先在心里把它想清楚，再像它真的在眼前一样写出来。比如一支神奇的笔：“它是蓝色的，样子像一条小鱼。它会自己写字，我说什么，它就写什么。”写出了笔的样子，也写出了它会做什么。\n\n第一个知识点写想象的事物是什么样子的，第二个写和它一起发生的事。",
      ),
      prerequisites: [earlySentenceId(2, 4), "writing-2-picture"],
      xp: 18,
      strand: "writing",
      encompasses: [],
      criteria: ["zh2-imagine-like", "zh2-imagine-happens", "zh2-imagine-stays"].map(criterion),
      knowledgePoints: [
        point(
          "writing-2-imagination-like",
          t("What It Is Like", "它是什么样子的"),
          t(
            "Say what the imagined thing is like with at least two details: its colour or shape, its sound, what it can do.\n\nA house on a cloud: “房子是白色的，软软的，像棉花糖一样。从窗户往下看，能看见高山和大河。”\n\n> **Watch out.** Keep to the thing the task asks for. A piece about a house on a cloud that turns to what you ate today has wandered off.",
            "写想象的事物是什么样子的，至少写两点：它的颜色、形状，它的声音，它会做什么。\n\n比如云上的房子：“房子是白色的，软软的，像棉花糖一样。从窗户往下看，能看见高山和大河。”\n\n> **注意。** 要一直写题目说的那样东西。写云上的房子，写着写着变成了今天吃了什么，就跑题了。",
          ),
          writingGenerator(
            t(
              "Say a few sentences in Chinese about the imagined thing of the task: say what it is like, with at least two details.",
              "说几句话，说一说题目里想象的事物：说出它是什么样子的，至少说两点。",
            ),
            imaginationBank,
            ["zh2-imagine-like", "zh2-imagine-stays"],
            { minWords: 40, maxChars: 500 },
            worked(
              t(
                "Picture the thing and choose two or three details: how it looks, how it sounds, what it can do.",
                "在心里想一想这样东西，选两三点来写：它的样子，它的声音，它会做什么。",
              ),
              t(
                "Read it again: there are at least two details, and every sentence is about the thing the task asks for.",
                "再读一遍：至少写了两点，每句话都在写题目说的那样东西。",
              ),
            ),
          ),
        ),
        point(
          "writing-2-imagination-happens",
          t("What Happens", "发生了什么事"),
          t(
            "Tell what happens with the imagined thing, one event after another: first, then, last.\n\nAs a little ant: “一滴水落下来，差点把我冲走。后来，我和别的蚂蚁一起，把一块饼干搬回了家。”\n\n> **Watch out.** Describing only what it looks like is not yet telling what happens. Let something happen, and then something after it.",
            "写和想象的事物一起发生的事，一件接一件地写：先怎样，后来怎样，最后怎样。\n\n比如变成小蚂蚁：“一滴水落下来，差点把我冲走。后来，我和别的蚂蚁一起，把一块饼干搬回了家。”\n\n> **注意。** 只写它的样子，还没有写发生了什么。要写出一件事，再写接着发生的事。",
          ),
          writingGenerator(
            t(
              "Say a few sentences in Chinese about the imagined thing of the task: tell what happens, one event after another.",
              "说几句话，说一说题目里想象的事物：说出发生了什么事，一件接一件地说。",
            ),
            imaginationBank,
            ["zh2-imagine-happens", "zh2-imagine-stays"],
            { minWords: 50, maxChars: 500 },
            worked(
              t("Plan what happens: what comes first, what follows, and how it ends.", "想好发生了什么：先发生什么，接着怎样，最后怎样。"),
              t(
                "Read it again: something happens and something follows it, and every sentence is about the imagined thing.",
                "再读一遍：写出了一件事和接着发生的事，每句话都在写想象的那样东西。",
              ),
            ),
          ),
        ),
      ],
    },
  },
];
