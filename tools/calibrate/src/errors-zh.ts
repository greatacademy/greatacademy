// The sentences of the test of speech-to-text in Chinese: sentences with the errors learners of Chinese make, each with
// its correct form. Every error changes, adds, drops or moves a character that is said, so that a route that keeps it
// writes other characters; errors only in writing, such as 的 for 得, are left out, since they sound the same.

import type { ErrorSentence } from "./errors.ts";

/** measures are wrong and right measure words before a noun. */
const measures: readonly [string, string][] = [
  ["一个书", "一本书"],
  ["两个狗", "两只狗"],
  ["三个车", "三辆车"],
  ["一个纸", "一张纸"],
  ["四个衣服", "四件衣服"],
  ["一个裤子", "一条裤子"],
  ["两个鱼", "两条鱼"],
  ["五个票", "五张票"],
];
const measureStarts = ["我买了", "桌子上有", "他给了我", "我想要", "那里有", "妈妈借了"];

/** twos are 二 where 两 belongs, before a measure word. */
const twos: readonly [string, string][] = [
  ["二个人", "两个人"],
  ["二本书", "两本书"],
  ["二张桌子", "两张桌子"],
  ["二杯茶", "两杯茶"],
  ["二只猫", "两只猫"],
];
const twoStarts = ["我们家有", "我要", "我看见了", "教室里有"];

/** places are a place said after the verb, where it belongs before it. */
const places: readonly [string, string][] = [
  ["学习在图书馆", "在图书馆学习"],
  ["吃饭在食堂", "在食堂吃饭"],
  ["打球在公园", "在公园打球"],
  ["工作在医院", "在医院工作"],
  ["看书在家里", "在家里看书"],
];
const placeSubjects = ["我", "他", "我妈妈", "我的朋友", "我们"];

/** times are a time said at the end, where it belongs before the verb. */
const times: readonly [string, string][] = [
  ["我去了公园昨天", "我昨天去了公园"],
  ["他来学校明天", "他明天来学校"],
  ["我们见面下午三点", "我们下午三点见面"],
  ["我起床早上七点", "我早上七点起床"],
  ["她回家晚上", "她晚上回家"],
  ["我看电影周末", "我周末看电影"],
];

/** adjectives are 是 before an adjective, where 很 belongs. */
const adjectives: readonly [string, string][] = [
  ["是高", "很高"],
  ["是忙", "很忙"],
  ["是漂亮", "很漂亮"],
  ["是累", "很累"],
  ["是好", "很好"],
];
const adjectiveSubjects = ["他", "今天的天气", "这个房间", "我的老师", "那个城市", "这件衣服"];

/** comparisons are 很 or 非常 inside a comparison with 比. */
const comparisons: readonly [string, string][] = [
  ["他比我很高", "他比我高"],
  ["今天比昨天很冷", "今天比昨天冷"],
  ["这本书比那本非常好", "这本书比那本好"],
  ["我的房间比你的很大", "我的房间比你的大"],
  ["地铁比公共汽车很快", "地铁比公共汽车快"],
  ["妹妹比我很小", "妹妹比我小"],
];

/** negations are 不 where 没 belongs, for what did not happen. */
const negations: readonly [string, string][] = [
  ["昨天不去学校", "昨天没去学校"],
  ["上个星期不来上课", "上个星期没来上课"],
  ["还不吃早饭", "还没吃早饭"],
  ["昨天不给我打电话", "昨天没给我打电话"],
  ["上午不看见老师", "上午没看见老师"],
  ["不去过上海", "没去过上海"],
];
const negationSubjects = ["我", "他", "我们"];

/** completions are a finished action said without 了, or with 了 where it does not belong. */
const completions: readonly [string, string][] = [
  ["昨天买三本书", "昨天买了三本书"],
  ["刚才喝一杯咖啡", "刚才喝了一杯咖啡"],
  ["上午参观博物馆", "上午参观了博物馆"],
  ["已经做完作业", "已经做完作业了"],
  ["以前常常了去游泳", "以前常常去游泳"],
  ["每天了跑步", "每天跑步"],
];
const completionSubjects = ["我", "她", "我们"];

/** others are single errors of other kinds that learners make. */
const others: readonly [string, string][] = [
  ["我很喜欢吃饭中国", "我很喜欢吃中国饭"],
  ["我有一个姐姐和一个哥哥也", "我也有一个姐姐和一个哥哥"],
  ["我会说汉语一点儿", "我会说一点儿汉语"],
  ["我想去中国再", "我还想再去中国"],
  ["他是一个学生好", "他是一个好学生"],
  ["你吗是老师", "你是老师吗"],
  ["我们一起去吧看电影", "我们一起去看电影吧"],
  ["请你给我说", "请你跟我说"],
  ["我对中国文化很有意思", "我对中国文化很有兴趣"],
  ["我帮忙你", "我帮你"],
  ["他见面他的朋友", "他跟他的朋友见面"],
  ["我毕业大学了", "我大学毕业了"],
  ["我学汉语两年", "我学了两年汉语"],
  ["他跑得快很", "他跑得很快"],
  ["你几岁了今年", "你今年几岁了"],
  ["我等你半个小时了在门口", "我在门口等了你半个小时"],
  ["我把书没有带来", "我没有把书带来"],
  ["你应该问问老师去", "你应该去问问老师"],
  ["我认识他三年前", "我三年前就认识他了"],
  ["他昨天生病了，所以他不来", "他昨天生病了，所以他没来"],
  ["我一点儿累", "我有点儿累"],
  ["她唱歌很好听得", "她唱歌唱得很好听"],
  ["我要一杯水，还要一个茶", "我要一杯水，还要一杯茶"],
  ["老师说我们明天考试有", "老师说我们明天有考试"],
  ["我从来不吃过辣的东西", "我从来没吃过辣的东西"],
  ["这是我第一次来了中国", "这是我第一次来中国"],
  ["我家离学校很近的", "我家离学校很近"],
  ["你可以帮我拿一下这个包吗吧", "你可以帮我拿一下这个包吗"],
  ["我们班有三十学生", "我们班有三十个学生"],
  ["我想买一些水果和一些的面包", "我想买一些水果和一些面包"],
  ["我妹妹今年是十岁", "我妹妹今年十岁"],
  ["我明天要去看我的奶奶家", "我明天要去我的奶奶家"],
  ["他学习汉语为了去中国工作", "他学习汉语是为了去中国工作"],
  ["我们一起吃午饭好吗呢", "我们一起吃午饭好吗"],
  ["我的手机不见，你看到了吗", "我的手机不见了，你看到了吗"],
  ["今天很多人在图书馆里有", "今天图书馆里有很多人"],
  ["我会游泳，可是游得不好很", "我会游泳，可是游得不太好"],
  ["我们下课以后去打篮球一起", "我们下课以后一起去打篮球"],
  ["这个菜太辣，我不能吃完它了", "这个菜太辣了，我吃不完"],
  ["你什么时候回来家", "你什么时候回家"],
];

/** zhErrorSentences are the sentences said, with the sentences they should have been, numbered in turn. */
export function zhErrorSentences(): readonly ErrorSentence[] {
  const out: [string, string][] = [];
  for (const s of measureStarts) for (const [bad, good] of measures) out.push([`${s}${bad}。`, `${s}${good}。`]);
  for (const s of twoStarts) for (const [bad, good] of twos) out.push([`${s}${bad}。`, `${s}${good}。`]);
  for (const s of placeSubjects) for (const [bad, good] of places) out.push([`${s}${bad}。`, `${s}${good}。`]);
  for (const [bad, good] of times) out.push([`${bad}。`, `${good}。`]);
  for (const s of adjectiveSubjects) for (const [bad, good] of adjectives) out.push([`${s}${bad}。`, `${s}${good}。`]);
  for (const s of negationSubjects) for (const [bad, good] of negations) out.push([`${s}${bad}。`, `${s}${good}。`]);
  for (const s of completionSubjects) for (const [bad, good] of completions) out.push([`${s}${bad}。`, `${s}${good}。`]);
  for (const [bad, good] of [...comparisons, ...others]) out.push([`${bad}。`, `${good}。`]);
  return out.map(([said, correct], i) => ({ id: `zh-${String(i + 1).padStart(3, "0")}`, said, correct }));
}
