// The texts of the grade 9 reading topics of classical prose and classical poems (docs/chinese-curriculum.md §18.9).
// The passages and poems are classical and in the public domain; the notes and questions are written for this subject.
// The format is that of parsePieces in topic-kit.ts: a question's wrong options carry the reason they are wrong.

/** CLASSICAL_9 are the classical passages of reading-9-classical: their key sentences, and how each makes its point. */
export const CLASSICAL_9 = `
# 齐人有好猎者（《吕氏春秋》）
齐人有好猎者，旷日持久而不得兽，入则愧其家室，出则愧其知友州里。惟其所以不得之故，则狗恶也。欲得良狗，则家贫无以。于是还疾耕，疾耕则家富，家富则有以求良狗，狗良则数得兽矣，田猎之获常过人矣。非独猎也，百事也尽然。
注：旷日持久，花了很长时间。知友，朋友。州里，乡里。惟，思考。恶，不好。疾，努力。数，多次。
?1 “惟其所以不得之故，则狗恶也”的意思是什么？ | What does this sentence mean?
≈ 他想了想打不到野兽的原因，是狗不好 | 惟其所以不得之故，则狗恶也 | 欲得良狗
% “惟”是思考；“所以不得之故”是打不到野兽的原因；“恶”和后文的“良”相对，是不好。他想明白了问题出在狗身上，接下来才想“得良狗”。 | 惟 is “think over”; 所以不得之故, “the reason he caught nothing”; 恶, set against 良 later, is “poor”. He sees the fault is in the dog, so next he wants a good one.
- 他只是一心想要打猎，所以家里养的那条狗也变得很凶恶 ~modern
- 他不愿说出打不到野兽的原因 ~sense
?1 “欲得良狗，则家贫无以”中的“无以”是什么意思？ | What does 无以 mean here?
≈ 没有用来（买狗）的钱 | 欲得良狗，则家贫无以 | 家富则有以求良狗
% “无以”和后文的“有以”正好相对：家富了，就“有以求良狗”，有拿来求好狗的财力；家贫的时候，就是没有拿来买狗的东西。 | 无以 answers 有以 later: once rich, he 有以求良狗, has the means to seek a good dog; while poor he has nothing to buy one with.
- 没有办法去打猎，只能待在家里 ~sense
- 不想要好狗 ~opposite
?1 “于是还疾耕”的意思是什么？ | What does 于是还疾耕 mean?
≈ 于是回去努力耕田 | 于是还疾耕 | 疾耕则家富
% “还”是回去，“疾”是努力、用力，不是今天的“疾病”。他明白家贫买不起狗，就回家下力气种地，后文“疾耕则家富”接着说种地的结果。 | 还 is “go back”, 疾 “hard”, not today's illness. Seeing he is too poor for a dog, he goes home to farm hard, and 疾耕则家富 gives the result.
- 于是带着病去耕田 ~modern
- 于是还是去打猎 ~sense
?2 本文是怎样一步一步说明道理的？ | How does the passage reason step by step?
≈ 用“则”把耕田、家富、得良狗、多得兽一环扣一环地连起来，说明要从根本上解决问题 | 疾耕则家富，家富则有以求良狗，狗良则数得兽矣 | 非独猎也，百事也尽然
% 文章先找到打不到兽的原因是狗不好，又找到买不起好狗的原因是家贫，于是从耕田做起。“疾耕则家富，家富则……，狗良则……”一句接一句，前一句的结果是后一句的条件，像链条一样，把根本原因和最后的结果连在一起。 | It traces the poor dog to poverty and starts from the field. 疾耕则家富，家富则……，狗良则……: each result is the next condition, a chain that joins the root cause to the final result.
- 把好猎人和坏猎人放在一起作对比，看谁打到的野兽多，说明好猎人一定要有好狗、多花钱、多练习 ~unsaid
- 引用古人的话来证明 ~nocite
?2 “非独猎也，百事也尽然”在文中有什么作用？ | What does the last sentence do?
≈ 由打猎推到所有的事，点明全文的道理 | 非独猎也，百事也尽然 | 田猎之获常过人矣
- 说明齐人只会打猎，别的事情什么都不会做 ~opposite
- 补充打猎的方法 ~role
?2 这则故事告诉我们什么道理？ | What does the story teach?
≈ 做事要找到根本，从根本上下功夫，事情才能做好 | 惟其所以不得之故 | 于是还疾耕 | 百事也尽然
- 打猎一定要有一条好狗，没有好狗就打不到野兽，所以要先去买狗 ~detail
- 家里穷就不要去打猎 ~misread

# 卫人嫁其子（《韩非子》）
卫人嫁其子而教之曰：“必私积聚。为人妇而出，常也；其成居，幸也。”其子因私积聚，其姑以为多私而出之。其子所以反者，倍其所以嫁。其父不自罪于教子非也，而自知其益富。
注：子，这里指女儿。私积聚，私下积攒财物。出，被休回娘家。成居，长久地在夫家过下去。姑，丈夫的母亲。反，同“返”，回娘家。倍，加倍。
?1 “为人妇而出，常也；其成居，幸也”的意思是什么？ | What does the father's saying mean?
≈ 做了别人的媳妇被休回家，是常有的事；能一直过下去，是侥幸 | 为人妇而出，常也；其成居，幸也 | 必私积聚
% “出”和“成居”相对：一个是被赶回娘家，一个是长久地在夫家过下去。父亲说前者是“常”，后者是“幸”，意思是被休是常事，过得长久反倒是运气。正因为这样想，他才教女儿“必私积聚”，给自己留后路。 | 出 and 成居 are set against each other: sent home, or staying for good. The father calls the first common, the second luck: being sent away is usual, lasting is chance. That is why he tells her to hoard in secret, against the day.
- 做了别人的媳妇要经常出门，能一直住在婆家，就是很幸福的事情了，要好好珍惜 ~modern
- 被休回家是不幸的，能过下去是平常的事 ~opposite
?1 “其姑以为多私而出之”中的“出之”是什么意思？ | What does 出之 mean here?
≈ 把她休回娘家 | 其姑以为多私而出之 | 其子所以反者
% 婆婆认为她私下藏的东西太多，接着说的是她“反”，回了娘家。可见“出之”不是让她出门走走，而是把她赶出夫家。这正应了父亲说的“为人妇而出”。 | The mother-in-law thinks she hoards too much, and next she 反, goes back home. So 出之 is not letting her out for a walk but driving her from the house, just as her father had said might happen.
- 让她出门买东西 ~modern
- 把她的东西拿出来 ~sense
?1 “其子所以反者，倍其所以嫁”的意思是什么？ | What does this sentence mean?
≈ 女儿带回娘家的财物，比出嫁时带去的多了一倍 | 其子所以反者，倍其所以嫁 | 其父不自罪于教子非也，而自知其益富
% “所以反者”是带着回娘家的东西，“所以嫁者”是出嫁时带去的东西，“倍”是加倍。女儿在夫家私藏了财物，回来时带的比去时多一倍，所以后面说父亲觉得自己“益富”。 | 所以反者 is what she brings back, 所以嫁 what she took when married, 倍 “double”. Having hoarded, she returns with twice what she took, so the father thinks himself richer.
- 女儿回娘家的原因，是嫁得太远，常常想家，所以回来了 ~sense
- 女儿回家时带的东西比出嫁时少 ~opposite
?2 这则故事讽刺了什么样的人？ | Whom does the tale mock?
≈ 只看眼前的利益、不知道反省自己错误的人 | 其父不自罪于教子非也，而自知其益富 | 必私积聚
- 不会做家务、不孝顺婆婆、整天只想着回娘家的媳妇 ~unsaid
- 对媳妇太严厉的婆婆 ~narrow
?2 最后一句“其父不自罪于教子非也，而自知其益富”有什么作用？ | What does the last sentence do?
≈ 把父亲该认的错和他得意的事对照着写，讽刺他不知错，点明寓意 | 其父不自罪于教子非也，而自知其益富
% 女儿被休，原因正是父亲教她私藏财物，这是他该认的错；他却只看到女儿带回的东西多了，觉得自己更富了。一个“不自罪”，一个“自知”，前后对照，讽刺的意思就出来了。 | She was sent home because of his advice, which is the fault he should own; he sees only that she brought back more, and thinks himself richer. Not blaming himself, knowing only his gain: the contrast makes the mockery.
- 称赞父亲会持家，教女儿攒私房钱，所以家里越来越富，日子过得越来越好 ~misread
- 交代女儿出嫁的时间 ~role
?2 这则故事是用什么方式说明道理的？ | How does the tale make its point?
≈ 讲一个荒唐的故事，不直接说道理，让读者从父亲的得意中自己看出他的错 | 必私积聚 | 其姑以为多私而出之 | 而自知其益富
- 引用古代圣人说过的话来说明道理，直接告诉读者做父亲的应该怎样教育自己的子女 ~nocite
- 列举了许多出嫁的女子 ~unsaid

# 管宁割席（《世说新语》）
管宁、华歆共园中锄菜，见地有片金，管挥锄与瓦石不异，华捉而掷去之。又尝同席读书，有乘轩冕过门者，宁读如故，歆废书出看。宁割席分坐，曰：“子非吾友也。”
注：捉，拿起。轩冕，古代大夫的车子和礼帽，这里指做大官的人。废书，放下书。席，坐席。
?1 “管挥锄与瓦石不异”的意思是什么？ | What does this sentence mean?
≈ 管宁照样挥着锄头，把金子看得和瓦片石头没有两样 | 管挥锄与瓦石不异 | 见地有片金
- 管宁挥着锄头，把地里的瓦片和石头都锄掉了，一块也不留 ~sense
- 管宁看到金子，和华歆一样高兴 ~opposite
?1 “歆废书出看”中的“废”是什么意思？ | What does 废 mean here?
≈ 放下 | 歆废书出看 | 宁读如故
% 管宁“读如故”，照样读书；华歆却跑出去看大官的车子，那么他手里的书就被搁下了。“废”在这里是放下、停止，不是今天“废物”的意思。 | Guan reads on; Hua runs out to look at the carriage, so his book is put down. 废 here is “lay aside”, not today's “waste”.
- 废旧 ~modern
- 撕坏 ~sense
?1 “子非吾友也”的意思是什么？ | What does 子非吾友也 mean?
≈ 你不是我的朋友了 | 宁割席分坐，曰：“子非吾友也。”
% “子”是古代对对方的尊称，你；“非”是不是。管宁割开坐席，和华歆分开坐，再说这句话，表示和他断交。 | 子 is a respectful “you”; 非 “is not”. Having cut the mat to sit apart, Guan says this to break off the friendship.
- 孩子不是我的朋友 ~modern
- 你是我最好的朋友 ~opposite
?2 文章写了哪两件事，用的是什么写法？ | What two things are told, and how?
≈ 锄菜见金和同席读书两件事，每件都把管宁和华歆的表现对比着写 | 管挥锄与瓦石不异，华捉而掷去之 | 宁读如故，歆废书出看
- 只写了管宁一个人在家里认真读书的一件事，没有写华歆，也没有用对比的写法 ~part
- 用比喻写出两人的样子 ~nolikening
?2 “华捉而掷去之”写出了华歆怎样的心理？ | What does 华捉而掷去之 show of Hua's mind?
≈ 他心里看重金子，拿起来又扔掉，是怕别人笑话 | 华捉而掷去之 | 管挥锄与瓦石不异
% 管宁看都不看，照样锄地；华歆先“捉”，说明他动了心，后“掷去之”，又扔掉了。这一拿一扔，写出他心里想要、表面上又要装作不在乎的样子。 | Guan does not look; Hua first picks it up, so he is tempted, then throws it away. Picking and throwing show a man who wants it but must seem not to.
- 他根本不喜欢金子，觉得金子没有用，所以随手就扔掉了 ~overread
- 他把金子送给了管宁 ~unsaid
?2 管宁为什么要和华歆割席分坐？ | Why does Guan cut the mat?
≈ 华歆贪慕钱财和名利，读书不专心，和管宁志向不同 | 华捉而掷去之 | 歆废书出看 | 宁割席分坐
- 两人坐的席子太小了，坐不下两个人，只好割开分着坐 ~sense
- 华歆抢了管宁的书 ~unsaid

# 师旷论学（《说苑》）
晋平公问于师旷曰：“吾年七十，欲学，恐已暮矣。”师旷曰：“何不炳烛乎？”平公曰：“安有为人臣而戏其君乎？”师旷曰：“盲臣安敢戏其君乎？臣闻之，少而好学，如日出之阳；壮而好学，如日中之光；老而好学，如炳烛之明。炳烛之明，孰与昧行乎？”平公曰：“善哉！”
注：师旷，晋国的乐师，眼睛失明，所以自称“盲臣”。暮，晚。炳烛，点上蜡烛。戏，戏弄。昧行，在黑暗中走路。
?1 “吾年七十，欲学，恐已暮矣”的意思是什么？ | What does the duke's first sentence mean?
≈ 我七十岁了，想学习，恐怕已经太晚了 | 吾年七十，欲学，恐已暮矣 | 何不炳烛乎
% “暮”本来是傍晚，这里说的是人的年纪，七十岁就像一天到了傍晚，是晚了。师旷接着说“何不炳烛”，正是顺着“天晚了”的意思来回答。 | 暮 is evening, here said of age: at seventy the day of a life is late. Shi Kuang's answer, why not light a candle, picks up the same image of nightfall.
- 我七十岁了，到了傍晚太阳下山才想去学习 ~literal
- 我七十岁了，害怕学习 ~sense
?1 “安有为人臣而戏其君乎”的意思是什么？ | What does the duke's reply mean?
≈ 哪有做臣子的戏弄他的国君的呢 | 安有为人臣而戏其君乎 | 盲臣安敢戏其君乎
% “安”是哪里、怎么，“安有……乎”是反问，意思是哪有这样的事。平公以为师旷在拿他开玩笑：我说年纪大了，你却叫我点蜡烛。 | 安 is “where, how”, and 安有……乎 a rhetorical “how can there be”. The duke thinks he is being mocked: I speak of age, and you tell me to light a candle.
- 哪里有做臣子的人能和国君一起游戏呢 ~sense
- 臣子一定要戏弄国君 ~opposite
?1 “炳烛之明，孰与昧行乎”的意思是什么？ | What does the last question mean?
≈ 点着蜡烛的光亮，和在黑暗中走路比，哪一个好呢 | 炳烛之明，孰与昧行乎 | 老而好学，如炳烛之明
% “孰与”是“和……比，哪一个……”，用来比较；“昧行”是在黑暗中走路。烛光虽然比不上太阳，可总比摸黑走路强，答案不言自明。 | 孰与 is “compared with …, which”; 昧行 is walking in the dark. Candlelight is less than the sun, but better than groping: the answer is plain.
- 点着蜡烛走路的人是谁，为什么要在黑暗中走路呢 ~sense
- 蜡烛的光比太阳还亮 ~opposite
?2 师旷用什么方法说服晋平公？ | How does Shi Kuang persuade the duke?
≈ 用比喻，把少年、壮年、老年学习比作日出、日中的阳光和烛光 | 少而好学，如日出之阳 | 壮而好学，如日中之光 | 老而好学，如炳烛之明
- 举了许多老人到了晚年还坚持学习、最后学有所成的例子，证明老了也可以学 ~unsaid
- 引用国君说过的话 ~nocite
?2 师旷的三个比喻是怎样排列的，有什么作用？ | How are the three likenesses ordered, and to what end?
≈ 按少、壮、老的顺序排比，一步步说到老年，说明老年学习虽不如年轻时，仍然有益 | 少而好学，如日出之阳；壮而好学，如日中之光；老而好学，如炳烛之明 | 孰与昧行乎
% 三句句式相同，从“少”到“壮”到“老”，光也从朝阳、正午的阳光变成烛光，一句比一句弱。可师旷最后一问，把烛光和“昧行”相比：再弱的光也比没有光强。道理说到了平公的心上。 | Three like sentences go from youth to prime to age, and the light from morning sun to noon to candle, each weaker. But the last question sets the candle against darkness: the weakest light beats none. That reaches the duke.
- 说明年轻时不学习也没有关系，等到老了再开始学也完全来得及，效果和少年、壮年时一样好 ~misread
- 说明太阳比蜡烛更亮 ~detail
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 学习不分早晚，什么年纪开始学都有益处 | 老而好学，如炳烛之明 | 孰与昧行乎 | 善哉
- 晚上读书一定要点上蜡烛，不然看不清字 ~face
- 年纪大了就不必再学习 ~reversed

# 郢书燕说（《韩非子》）
郢人有遗燕相国书者，夜书，火不明，因谓持烛者曰：“举烛。”而误书“举烛”。举烛，非书意也。燕相受书而说之，曰：“举烛者，尚明也；尚明也者，举贤而任之。”燕相白王，王大说，国以治。治则治矣，非书之意也。今世学者多似此类。
注：郢，楚国的都城。遗，给，送。燕相国，燕国的宰相。书，前一个是信，后一个是写。说，前一个是解释，后一个同“悦”。尚明，崇尚光明。白，禀告。
?1 “因谓持烛者曰”中的“因”是什么意思？ | What does 因 mean here?
≈ 于是，就 | 夜书，火不明，因谓持烛者曰 | 举烛
% 前面说夜里写信，灯火不亮，后面是他对拿蜡烛的人说“举烛”。“因”把两件事连起来：火不明，于是叫人把蜡烛举高。讲成“因为”，原因和结果就颠倒了。 | Writing at night by a dim light, he tells the candle-bearer to hold it up. 因 joins the two: the light was dim, so he spoke. Read as “because”, cause and effect are reversed.
- 因为，表示原因 ~modern
- 原因 ~sense
?1 “举烛，非书意也”的意思是什么？ | What does 举烛，非书意也 mean?
≈ “举烛”这两个字，不是信里本来要说的意思 | 而误书“举烛”。举烛，非书意也 | 因谓持烛者曰：“举烛。”
- 举起蜡烛不是为了写信，而是为了照亮屋子里的东西 ~sense
- 信里的意思就是叫人举烛 ~opposite
?1 “治则治矣，非书之意也”的意思是什么？ | What does this sentence mean?
≈ 国家治理好倒是治理好了，可这并不是信的本意 | 治则治矣，非书之意也 | 王大说，国以治
% “治则治矣”是先承认一件事，治理是治理好了；“非书之意也”再转过来，说这不是信的原意。先让一步，再说出真正要说的话，语气里带着讽刺。 | 治则治矣 first grants it: governed, yes; 非书之意也 then turns: but not what the letter meant. Granting, then turning, the sentence is wry.
- 国家没有治理好，因为燕国人误解了信的意思，所以出了乱子 ~opposite
- 治理国家一定要按照信里说的去做 ~sense
?2 燕相国是怎样解释“举烛”的？ | How does the minister read 举烛?
= 举烛就是崇尚光明，崇尚光明就是选拔贤人、任用他们 | 举烛者，尚明也；尚明也者，举贤而任之
- 举烛就是夜里写信的时候一定要点上灯，把灯举高，才能看清楚 ~face
- 举烛就是写信要小心 ~unsaid
?2 文章最后一句“今世学者多似此类”有什么作用？ | What does the last sentence do?
≈ 由故事推到当时的读书人，讽刺他们牵强附会地解释古书 | 今世学者多似此类 | 非书之意也
% 故事里燕相把误写的两个字讲出一大番道理，结果歪打正着。最后一句把话转到“今世学者”身上，说他们读书也像这样，不管原意，只凭自己的意思去解释。这是借故事说理，故事是为最后一句服务的。 | In the tale a slip of the pen is read into a doctrine that happens to work. The last line turns to scholars of the day, who read books the same way, ignoring the sense for their own. The tale serves the last line.
- 称赞燕相国善于治理国家，能从一封信里想出好办法，使国家治理得很好 ~misread
- 说明写信时一定要点灯 ~detail
?2 这则故事讽刺了什么？ | What does the tale mock?
≈ 不顾原意，牵强附会地解释文字的做法 | 举烛，非书意也 | 举贤而任之 | 今世学者多似此类
- 写信时不小心写错了字的那个郢人，讽刺他粗心 ~narrow
- 燕王不会治理国家 ~opposite

# 齐桓公好服紫（《韩非子》）
齐桓公好服紫，一国尽服紫。当是时也，五素不得一紫。桓公患之，谓管仲曰：“寡人好服紫，紫贵甚，一国百姓好服紫不已，寡人奈何？”管仲曰：“君欲止之，何不试勿衣紫也？谓左右曰：‘吾甚恶紫之臭。’”于是左右适有衣紫而进者，公必曰：“少却，吾恶紫臭。”于是日，郎中莫衣紫；其明日，国中莫衣紫；三日，境内莫衣紫也。
注：服，穿。素，白色的生绢。患，担心。衣，穿。恶，讨厌。臭，气味。少却，稍稍退后。郎中，宫中的侍从官。
?1 “五素不得一紫”的意思是什么？ | What does 五素不得一紫 mean?
≈ 五匹白绢也换不到一匹紫绢，说明紫绢非常贵 | 五素不得一紫 | 紫贵甚
% 前面说全国都穿紫衣，后面桓公又说“紫贵甚”，紫色的绸子特别贵。夹在中间的这一句，就是在说贵到什么程度：拿五匹白绢去换，也换不来一匹紫绢。 | Before it, the whole state wears purple; after it, the duke says purple is very dear. The sentence between says how dear: five rolls of white will not buy one of purple.
- 五个人里面没有一个人穿紫色的衣服，大家都穿白衣 ~opposite
- 五种颜色里没有紫色 ~sense
?1 “何不试勿衣紫也”中的“衣”是什么意思？ | What does 衣 mean here?
≈ 穿 | 何不试勿衣紫也 | 左右适有衣紫而进者
% “勿衣紫”里，“衣”后面跟着“紫”，前面有“勿”，是一个动作：不要穿紫衣。后文“有衣紫而进者”也是穿着紫衣进来的人。名词“衣服”放在这里讲不通，这里是名词用作动词。 | In 勿衣紫, 衣 stands between “do not” and “purple”: an action, do not wear purple. Later, 有衣紫而进者 is one who comes in wearing purple. The noun “clothes” makes no sense here; the noun is used as a verb.
- 衣服 ~modern
- 洗 ~sense
?1 “于是日，郎中莫衣紫”中的“莫”是什么意思？ | What does 莫 mean here?
≈ 没有人 | 于是日，郎中莫衣紫 | 三日，境内莫衣紫也
% 桓公一说讨厌紫色的气味，身边的人就不敢再穿。这一句说的是当天的结果：宫中的侍从官里，没有一个人再穿紫衣。“莫”在这里是“没有谁”，讲成“不要”，就成了命令，和后面一天天扩大的结果对不上。 | Once the duke says he hates the smell of purple, those around him stop wearing it. This is the first day's result: of the court officers, none wore purple. 莫 is “no one”; read as “do not”, it would be an order, which does not fit the results spreading day by day.
- 不要 ~sense
- 很多人 ~opposite
?2 管仲是怎样帮桓公解决问题的？ | How does Guan Zhong solve the duke's problem?
≈ 让桓公自己先不穿紫衣，还表示讨厌紫色，用国君的榜样带动全国 | 何不试勿衣紫也 | 吾甚恶紫之臭
- 下令禁止全国的百姓穿紫色的衣服，谁再穿就要受到惩罚，还要罚他交出紫绢 ~unsaid
- 降低紫绢的价钱 ~unsaid
?2 文章最后写“于是日……其明日……三日……”，有什么作用？ | What do the three days at the end do?
≈ 一天比一天范围大，从宫中到国中再到境内，写出国君的影响传得又快又广 | 于是日，郎中莫衣紫 | 其明日，国中莫衣紫 | 三日，境内莫衣紫也
- 说明桓公每天都要换一件新衣服，第一天、第二天、第三天穿的都不一样，一天比一天好看 ~sense
- 说明紫绢一天比一天贵 ~opposite
?2 这则故事说明了什么道理？ | What does the story teach?
≈ 上行下效，在上位的人一举一动都会影响下面的人 | 齐桓公好服紫，一国尽服紫 | 三日，境内莫衣紫也
% 开头，桓公喜欢紫衣，全国都穿紫衣；结尾，桓公说讨厌紫色，三天之内全国都不穿了。一好一恶，结果正好相反，可见老百姓跟着国君走。要改变风气，先要改变自己。 | At the start the duke loves purple and the whole state wears it; at the end he says he hates it, and in three days no one does. Liking, then disliking, and the result reverses: the people follow their ruler. To change a custom, change yourself first.
- 紫色的衣服气味很难闻，所以大家闻了以后都不愿意再穿 ~face
- 穿衣服要选便宜的颜色 ~misread

# 乐羊子妻（《后汉书》）
河南乐羊子之妻者，不知何氏之女也。羊子尝行路，得遗金一饼，还以与妻。妻曰：“妾闻志士不饮盗泉之水，廉者不受嗟来之食，况拾遗求利，以污其行乎！”羊子大惭，乃捐金于野，而远寻师学。
注：遗金，别人丢失的金子。一饼，一块。妾，古代妇女的谦称。盗泉，泉水名，有志气的人嫌它名字不好，渴了也不喝。嗟来之食，带着侮辱的施舍。行，品行。捐，丢弃。
?1 “还以与妻”的意思是什么？ | What does 还以与妻 mean?
≈ 回家把金子交给了妻子 | 还以与妻 | 得遗金一饼
% “还”是回家，“以”后面省去了“之”，指拾到的那块金子，“与”是给。连起来是乐羊子回家把金子给了妻子，所以下面才有妻子说的话。 | 还 is “return home”; after 以 the word for the gold is left out; 与 is “give”. He goes home and gives his wife the gold, which is why she speaks next.
- 回去以后把金子还给了丢金子的人 ~sense
- 和妻子一起还金子 ~sense
?1 “况拾遗求利，以污其行乎”的意思是什么？ | What does this sentence mean?
≈ 何况捡别人丢失的东西谋取私利，来玷污自己的品行呢 | 况拾遗求利，以污其行乎 | 妾闻志士不饮盗泉之水
% “况……乎”是“何况……呢”，前面两件事说的是连名字不好的泉水、带侮辱的饭都不肯要，拾别人的金子就更不该了。“遗”是别人丢的东西，“行”是品行。 | 况……乎 is “how much more”: men of spirit refuse even a badly named spring and food given with scorn, still less should one keep gold someone lost. 遗 is what is lost, 行 conduct.
- 何况走路的时候不小心，把自己身上的衣服都弄脏了呢 ~literal
- 拾到金子能让自己的品行更好 ~opposite
?1 “羊子大惭”中的“惭”是什么意思？ | What does 惭 mean here?
≈ 惭愧 | 羊子大惭 | 乃捐金于野
% 妻子说完拾金求利会玷污品行，乐羊子马上把金子扔到野外，又离家去求学。他听了话就改，可见是觉得自己做得不对，心里惭愧。 | When his wife has said that keeping found gold stains one's conduct, he throws it into the fields and leaves to study. He changes at once, so he feels he was wrong: ashamed.
- 生气 ~sense
- 高兴 ~opposite
?2 乐羊子妻是怎样劝说丈夫的？ | How does the wife persuade her husband?
≈ 引用“志士不饮盗泉之水，廉者不受嗟来之食”的说法，再由此推到拾金，以小见大 | 妾闻志士不饮盗泉之水，廉者不受嗟来之食 | 况拾遗求利
- 讲了一个人丢了金子以后非常着急、到处寻找的故事，让丈夫想一想丢金子的人的心情，把金子还回去 ~unsaid
- 骂丈夫贪心 ~opposite
?2 妻子说话用了“况……乎”，有什么效果？ | What does 况……乎 do in her words?
≈ 用更进一层的反问，说明拾金比前两件事更不应该，语气有力 | 况拾遗求利，以污其行乎 | 廉者不受嗟来之食
- 表示妻子自己也不清楚该怎么办，只好用问话的方式问一问丈夫的意见 ~misread
- 表示妻子在向丈夫请教 ~sense
?2 这个故事表现了乐羊子妻怎样的品质？ | What does the story show of the wife?
≈ 品行高洁，不贪不义之财，而且善于讲道理劝人 | 况拾遗求利，以污其行乎 | 羊子大惭，乃捐金于野
- 不喜欢金子的颜色，觉得金子不好看，也没有用 ~unsaid
- 不愿意丈夫去求学 ~opposite

# 五十步笑百步（《孟子》）
梁惠王曰：“寡人之于国也，尽心焉耳矣。邻国之民不加少，寡人之民不加多，何也？”孟子对曰：“王好战，请以战喻。填然鼓之，兵刃既接，弃甲曳兵而走。或百步而后止，或五十步而后止。以五十步笑百步，则何如？”曰：“不可，直不百步耳，是亦走也。”曰：“王如知此，则无望民之多于邻国也。”
注：梁惠王，战国时魏国的国君。加，更。填然，形容鼓声。鼓，击鼓进军。兵刃既接，双方的兵器已经碰上。甲，铠甲。曳，拖着。兵，兵器。走，逃跑。直，只是。
?1 “弃甲曳兵而走”中的“走”是什么意思？ | What does 走 mean here?
≈ 逃跑 | 弃甲曳兵而走 | 或百步而后止
% 打仗时扔下铠甲、拖着兵器，是败下阵来；后面又说跑了一百步、五十步才停下。可见“走”是飞快地逃跑，不是今天慢慢地“走路”。 | Throwing off armour and trailing weapons in battle is to be routed; then some stop after a hundred paces, some after fifty. So 走 is “run away”, not today's walking.
- 走路 ~modern
- 离开 ~sense
?1 “直不百步耳，是亦走也”的意思是什么？ | What does the king's answer mean?
≈ 只不过没有跑到一百步罢了，这也是逃跑啊 | 直不百步耳，是亦走也 | 以五十步笑百步
% “直”是只是，“耳”是罢了，“是”指跑五十步这件事，“亦”是也。梁惠王说，跑五十步的只是比别人少跑了些，可同样是逃跑，所以没有资格笑别人。 | 直 is “only”, 耳 “that is all”, 是 the running of fifty paces, 亦 “also”. Fifty paces is only fewer, but it is running away all the same, so it may not mock the hundred.
- 一直跑不到一百步，跑累了就停下来不跑了 ~modern
- 跑五十步的人比跑一百步的人勇敢 ~opposite
?1 “寡人之于国也，尽心焉耳矣”的意思是什么？ | What does the king's first sentence mean?
≈ 我对于国家，真是尽心尽力了 | 寡人之于国也，尽心焉耳矣 | 邻国之民不加少，寡人之民不加多
- 我只是一直把国家的事放在心里 ~sense
- 我对国家的事不太用心 ~opposite
?2 孟子是怎样回答梁惠王的问题的？ | How does Mencius answer the king?
≈ 不直接回答，先打一个打仗逃跑的比方，让梁惠王自己说出“是亦走也”，再点明道理 | 王好战，请以战喻 | 不可，直不百步耳，是亦走也 | 王如知此，则无望民之多于邻国也
% 梁惠王问的是百姓为什么不多。孟子先说“请以战喻”，讲五十步笑百步的事，问他怎么看；梁惠王说“是亦走也”，等于自己说出了答案。孟子顺势一点：你和邻国的差别，就像五十步和一百步。 | The king asks why his people do not grow. Mencius offers a likeness from war and asks his view; the king says it is running all the same, giving the answer himself. Mencius then points it out: you differ from your neighbours as fifty paces from a hundred.
- 列举了许多邻国国君做过的坏事，说明梁惠王比他们好得多，再告诉他为什么百姓没有增多 ~unsaid
- 直接批评梁惠王不会治国 ~opposite
?2 孟子为什么选打仗来作比喻？ | Why does Mencius choose war for his likeness?
≈ 梁惠王喜欢打仗，用他熟悉的事来比，他容易接受 | 王好战，请以战喻 | 以五十步笑百步，则何如
- 孟子自己喜欢打仗，常常带兵出去打仗，最熟悉打仗的事 ~who
- 当时正在打仗 ~unsaid
?2 “五十步笑百步”比喻什么？ | What does fifty paces mocking a hundred stand for?
≈ 自己和别人有同样的缺点，只是程度轻一些，却去嘲笑别人 | 以五十步笑百步 | 是亦走也
- 跑得慢的人比跑得快的人好，跑五十步的人可以笑话跑一百步的人 ~misread
- 打仗时要跑得远一些 ~face

# 荆人遗弓（《吕氏春秋》）
荆人有遗弓者，而不肯索，曰：“荆人遗之，荆人得之，又何索焉？”孔子闻之曰：“去其‘荆’而可矣。”老聃闻之曰：“去其‘人’而可矣。”故老聃则至公矣。
注：荆，楚国。遗，丢失。索，寻找。老聃，就是老子。至公，最为公正无私。
?1 “荆人遗之，荆人得之，又何索焉”的意思是什么？ | What does the man's answer mean?
≈ 楚国人丢了它，楚国人捡到它，又何必去找呢 | 荆人遗之，荆人得之，又何索焉 | 而不肯索
% “遗”是丢失，“索”是寻找，“又何……焉”是反问，意思是何必。丢弓的人觉得，弓反正还在楚国人手里，用不着去找。这就是他“不肯索”的理由。 | 遗 is “lose”, 索 “seek”, 又何……焉 a rhetorical “why should”. The bow will still be in a man of Chu's hands, so why look? That is why he will not search.
- 楚国人丢了弓，楚国人就一定要把它找回来，不能给别人 ~opposite
- 楚国人送了一张弓给别人 ~modern
?1 孔子说“去其‘荆’而可矣”，意思是什么？ | What does Confucius's remark mean?
≈ 去掉“荆”字就好了，就是说人丢了，人捡到，不必分是哪国人 | 去其‘荆’而可矣 | 荆人遗之，荆人得之
% 丢弓人的话是“荆人遗之，荆人得之”。去掉“荆”字，就成了“人遗之，人得之”：弓不管落到哪国人手里都一样。孔子的心比丢弓人更宽，不分国界。 | The man said a man of Chu lost it, a man of Chu finds it. Without 荆 it reads a man lost it, a man finds it: whoever's hand it falls into, it is the same. Confucius's heart is wider, beyond borders.
- 去掉楚国就好了，就是说天下不要再有楚国这个国家，大家都是一国人 ~literal
- 去找楚国人就行了 ~sense
?1 “故老聃则至公矣”中的“至公”是什么意思？ | What does 至公 mean here?
≈ 最公正无私 | 故老聃则至公矣 | 去其‘人’而可矣
% 三个人一个比一个想得宽：丢弓人想的是楚国，孔子想的是天下的人，老聃连“人”也去掉，弓丢了、被得到，都只是天地间的事。文章最后用“至公”评价他，“至”是最，“公”是公正无私。 | Each sees wider than the last: the man thinks of Chu, Confucius of all men, Lao Dan drops even “man”, so losing and finding are just things of the world. The last line calls him 至公: 至 “most”, 公 “impartial”.
- 到了公家 ~modern
- 最喜欢公开说话 ~sense
?2 这段文字是按什么方式安排三个人的话的？ | How are the three speeches arranged?
≈ 层层递进，从楚国人到天下人再到不分人和物，境界一个比一个高 | 荆人遗之，荆人得之 | 去其‘荆’而可矣 | 去其‘人’而可矣
- 三个人说的都是同一个意思，只是说法不一样，没有高低之分，也没有先后顺序 ~sense
- 按时间先后讲三个人丢弓 ~unsaid
?2 文中三个人谁的境界最高？依据是什么？ | Whose view is the highest, and on what grounds?
= 老聃，文章最后评价他“至公” | 故老聃则至公矣
- 丢弓的楚国人，他丢了弓也不去找 ~onepart
- 孔子，他最有名 ~unsaid
?2 这段文字用的是什么说理方法？ | How does the passage make its point?
≈ 借三个人对同一件事的不同说法作比较，层层推出“至公”的道理 | 孔子闻之曰 | 老聃闻之曰 | 故老聃则至公矣
- 引用古书上圣人说过的话来证明“至公”的道理，先引用孔子，再引用老聃 ~nocite
- 用比喻把弓比作国家 ~nolikening

# 晋文公攻原（《韩非子》）
晋文公攻原，裹十日粮，遂与大夫期十日。至原十日而原不下，击金而退，罢兵而去。士有从原中出者，曰：“原三日即下矣。”群臣左右谏曰：“夫原之食竭力尽矣，君姑待之。”公曰：“吾与士期十日，不去，是亡吾信也。得原失信，吾不为也。”遂罢兵而去。原人闻曰：“有君如彼其信也，可无归乎？”乃降公。卫人闻曰：“有君如彼其信也，可无从乎？”乃降公。孔子闻而记之曰：“攻原得卫者，信也。”
注：原，地名。裹，带着。期，约定。下，攻下。击金，敲锣，古代用来收兵。谏，劝。姑，姑且。亡，失去。降，投降。
?1 “遂与大夫期十日”中的“期”是什么意思？ | What does 期 mean here?
≈ 约定 | 遂与大夫期十日 | 吾与士期十日
% 文公只带了十天的粮，就和大夫们说好十天为限；后文他又说“吾与士期十日”，十天不走就是失信。能“失信”的，是事先说定的话，所以“期”是约定。 | He takes ten days' grain and sets ten days with his officers; later he says he set ten days with them, and staying would break faith. Only an agreement can be broken, so 期 is “agree on”.
- 时期 ~modern
- 希望 ~sense
?1 “得原失信，吾不为也”的意思是什么？ | What does 得原失信，吾不为也 mean?
≈ 得到原地却失去信用，我不做这样的事 | 得原失信，吾不为也 | 不去，是亡吾信也
- 得到了原地，就不怕失去信用了，我要这样做 ~opposite
- 我得不到原地，也不讲信用 ~sense
?1 “有君如彼其信也，可无归乎”的意思是什么？ | What does the people of Yuan's remark mean?
≈ 有这样守信用的国君，能不归附他吗 | 有君如彼其信也，可无归乎 | 乃降公
% “如彼其信”是“像他那样守信”，“可无……乎”是反问，意思是怎么能不。原人说完就“降公”，投降了晋文公，可见他们是说一定要归附。 | 如彼其信 is “as true to his word as he”, 可无……乎 a rhetorical “how could we not”. Having said it, they surrender, so they mean they must join him.
- 有这样的国君，就可以不用再回家了 ~sense
- 那个国君守信，我们可以不归附 ~opposite
?2 文公在什么情况下坚持退兵？ | In what circumstances does he insist on withdrawing?
≈ 原地三天之内就能攻下，群臣也劝他再等一等，他还是守约退兵 | 原三日即下矣 | 君姑待之 | 遂罢兵而去
- 军中的粮食吃完了，士兵们好几天没有饭吃，又冷又饿，文公只好下令退兵 ~unsaid
- 原地的兵太多，打不下来 ~opposite
?2 文章写原人和卫人两次说“有君如彼其信也”，有什么作用？ | What do the two like sayings do?
≈ 用两处的人都来归降，说明守信带来的好处，为孔子的评语作证 | 原人闻曰 | 卫人闻曰 | 攻原得卫者，信也
- 说明原人和卫人说的话一模一样，是在开玩笑，没有什么别的意思 ~sense
- 说明卫国比原地大 ~unsaid
?2 孔子的“攻原得卫者，信也”点明了什么道理？ | What truth does Confucius's remark state?
≈ 守信用能赢得人心，得到的比失去的更多 | 攻原得卫者，信也 | 得原失信，吾不为也
- 打仗的时候一定要多带一些粮食，才能打胜仗 ~detail
- 攻城要先攻小地方 ~misread

# 楚王好细腰（《墨子》）
昔者楚灵王好士细要，故灵王之臣皆以一饭为节，胁息然后带，扶墙然后起。比期年，朝有黧黑之色。
注：要，同“腰”。节，限度。胁息，屏住呼吸。带，系腰带。比，等到。期年，一年。黧黑，脸色黑而发黄。
?1 “故灵王之臣皆以一饭为节”中的“故”是什么意思？ | What does 故 mean here?
≈ 所以 | 昔者楚灵王好士细要，故灵王之臣皆以一饭为节
% 前半句说楚灵王喜欢腰细的人，后半句说他的大臣都只吃一顿饭，前面是原因，后面是结果。“故”把两件事连起来，就是“所以”。 | First the king likes slim waists, then his ministers eat one meal a day: cause, then result. 故 joins them as “so”.
- 故意 ~modern
- 从前 ~sense
?1 “胁息然后带”的意思是什么？ | What does 胁息然后带 mean?
≈ 先屏住呼吸，然后才系上腰带 | 胁息然后带 | 扶墙然后起
- 喘着粗气系好腰带，然后去上朝 ~sense
- 把腰带系在胸口上 ~literal
?1 “比期年，朝有黧黑之色”的意思是什么？ | What does this sentence mean?
≈ 等到一年以后，朝廷上的大臣都脸色黑黄 | 比期年，朝有黧黑之色
% 注释说“比”是等到，“期年”是一年，“黧黑”是脸色黑而发黄。大臣们天天饿肚子，一年下来，上朝的人脸色都变得又黑又黄。“朝”在这里指朝廷，不是早晨。 | The notes give 比 as until, 期年 as a year, 黧黑 as dark and sallow. Starved daily, a year on the whole court looks sallow; 朝 here is the court, not morning.
- 和去年相比，朝廷里的大臣脸色变黑了 ~modern
- 早上的天色是黑的 ~literal
?2 楚灵王的大臣为什么只吃一顿饭？ | Why do the ministers eat one meal a day?
≈ 因为楚灵王喜欢腰细的人，大臣们想讨好他 | 楚灵王好士细要 | 皆以一饭为节
- 因为楚国那几年闹饥荒，粮食不够吃，大臣们只好一天吃一顿饭 ~unsaid
- 因为大臣们自己喜欢细腰 ~misread
?2 “扶墙然后起”写出了什么？ | What does 扶墙然后起 show?
≈ 大臣们饿得没有力气，要扶着墙才能站起来 | 扶墙然后起 | 以一饭为节
- 大臣们喝醉了酒，站不稳，只好扶着墙慢慢地站起来 ~unsaid
- 写朝廷的墙很矮 ~face
?2 这个故事说明了什么？ | What does the story show?
≈ 在上位的人有什么喜好，下面的人就会跟着去做，甚至伤害自己 | 楚灵王好士细要 | 朝有黧黑之色
- 腰细的人身体最好，大家都应该少吃饭，让自己的腰变细 ~opposite
- 一天吃一顿饭就够了 ~face

# 齐宣王好射（《吕氏春秋》）
齐宣王好射，说人之谓己能用强也。其尝所用不过三石，以示左右，左右皆试引之，中关而止，皆曰：“此不下九石，非王其孰能用是？”宣王之情，所用不过三石，而终身自以为用九石，岂不悲哉！
注：说，同“悦”，喜欢。强，硬弓。石，古代计算弓力的单位。中关，拉到一半。孰，谁。
?1 “说人之谓己能用强也”中的“说”是什么意思？ | What does 说 mean here?
≈ 同“悦”，喜欢 | 说人之谓己能用强也
% 注释说“说”同“悦”。宣王喜欢射箭，“说人之谓己能用强”，就是喜欢别人说自己能拉硬弓。讲成“说话”，句子就不通了。 | The note gives 说 as 悦. He loves archery and likes people saying he can draw a stiff bow; read as “speak”, the sentence fails.
- 说话 ~modern
- 解释 ~sense
?1 “中关而止”的意思是什么？ | What does 中关而止 mean?
≈ 拉到一半就停下了 | 左右皆试引之，中关而止
% 左右的人都试着拉这张弓，注释说“中关”是拉到一半。他们只拉到一半就停下来，装作拉不动，好让宣王觉得这张弓很硬。 | The attendants try the bow; 中关 is halfway. They stop halfway as if it were too stiff, to make the king think it strong.
- 射中了关口就停下来 ~literal
- 关上门停了下来 ~modern
?1 “非王其孰能用是”的意思是什么？ | What does this mean?
≈ 除了大王，还有谁能用这张弓呢 | 非王其孰能用是
% 注释说“孰”是谁。“非王”是不是大王，“孰能用是”是谁能用这个。连起来是：不是大王，谁能用得了它？这是反问，意思是只有大王才能用。 | 孰 is who. Who but the king could use it? A rhetorical question: only the king can.
- 这不是大王的弓，是谁的弓 ~sense
- 大王不能用这张弓 ~opposite
?2 宣王的弓实际上有多少石？左右为什么说是九石？ | How strong is the bow really, and why say nine?
≈ 实际上不过三石，左右为了讨好宣王，故意说成九石 | 其尝所用不过三石 | 此不下九石
- 实际上就是九石，左右说的是真话，宣王的力气确实很大 ~opposite
- 左右的力气太大了 ~unsaid
?2 “岂不悲哉”表达了作者怎样的态度？ | What stance does 岂不悲哉 show?
≈ 为宣王一辈子被人蒙骗、自以为了不起感到可悲 | 而终身自以为用九石，岂不悲哉
% 宣王用的不过是三石的弓，却被左右哄得一辈子以为自己能拉九石。他自己一点也不知道，还很得意。作者说“岂不悲哉”，是为这种被奉承蒙住眼睛的人感到可悲。 | He draws a three-shi bow and is flattered all his life into thinking it nine, unaware and pleased. The author finds it pitiable to be so blinded by flattery.
- 作者为宣王不会射箭、一辈子都没有射中过靶子感到伤心 ~misread
- 作者称赞宣王 ~opposite
?2 这则故事告诉我们什么道理？ | What lesson does the story teach?
≈ 喜欢听好话的人，容易被奉承蒙蔽，看不清自己 | 说人之谓己能用强也 | 终身自以为用九石
- 射箭一定要用硬弓，弓越硬，射得越远，越能显出本领 ~face
- 左右的人力气很小 ~detail

# 赵襄子学御（《韩非子》）
赵襄主学御于王子期，俄而与子期逐，三易马而三后。襄主曰：“子之教我御，术未尽也。”对曰：“术已尽，用之则过也。凡御之所贵，马体安于车，人心调于马，而后可以进速致远。今君后则欲逮臣，先则恐逮于臣。夫诱道争远，非先则后也，而先后心皆在于臣，上何以调于马？此君之所以后也。”
注：御，驾车。俄而，不久。逐，比赛。易，换。逮，追上。诱道争远，在路上比赛远近。
?1 “三易马而三后”中的“易”是什么意思？ | What does 易 mean?
≈ 换 | 三易马而三后
% 注释说“易”是换。襄主和王子期比赛，换了三次马，三次都落在后面。讲成“容易”，句子就说不通了。 | The note gives 易 as change. He changes horses three times and is behind three times; “easy” makes no sense.
- 容易 ~modern
- 交易 ~modern
?1 “今君后则欲逮臣，先则恐逮于臣”的意思是什么？ | What does this sentence mean?
≈ 现在您落在后面就想追上我，跑在前面又怕被我追上 | 今君后则欲逮臣，先则恐逮于臣
% 注释说“逮”是追上。“后则欲逮臣”，落后了就想追上我；“先则恐逮于臣”，领先了就怕被我追上。“逮于臣”是被我追上。这里的“先”“后”说的是位置，不是时间。 | 逮 is catch up. Behind, you want to catch me; ahead, you fear being caught. 先 and 后 are places in the race, not times.
- 您以后想超过我，以前又怕我超过您 ~modern
- 您在后面想让我等一等您 ~sense
?1 “术已尽，用之则过也”的意思是什么？ | What does this sentence mean?
≈ 技术已经全教给您了，是您用的时候出了错 | 术已尽，用之则过也 | 子之教我御，术未尽也
- 技术已经用完了，再用就会用过了头 ~literal
- 技术还没有教完 ~opposite
?2 王子期认为驾车最重要的是什么？ | What does Wangzi Qi think matters most in driving?
= 马套在车上安稳，人的心思和马协调一致 | 马体安于车，人心调于马
- 马一定要跑得快，越快越好 ~narrow
- 人要会挥鞭子 ~unsaid
?2 襄主为什么总是输？ | Why does the lord keep losing?
≈ 他的心思全在王子期身上，不能和马协调一致 | 而先后心皆在于臣，上何以调于马 | 此君之所以后也
- 因为王子期没有把技术全部教给他，自己留了一手 ~opposite
- 因为他的马不好 ~unsaid
?2 这则故事告诉我们什么道理？ | What lesson does the story teach?
≈ 做事要专心在事情本身上，不能只想着和别人争先后 | 先后心皆在于臣 | 人心调于马
- 驾车比赛一定要多换几匹好马，马好了才能赢 ~face
- 学技术要找好老师 ~unsaid

# 北人食菱（《雪涛小说》）
北人生而不识菱者，仕于南方，席上啖菱，并壳入口。或曰：“食菱须去壳。”其人自护其短，曰：“我非不知，并壳者，欲以去热也。”问者曰：“北土亦有此物否？”答曰：“前山后山，何地不有！”夫菱生于水而曰土产，此坐强不知以为知也。
注：菱，菱角，长在水里。仕，做官。啖，吃。并，连同。或，有人。护其短，掩饰自己的缺点。坐，因为。
?1 “并壳入口”中的“并”是什么意思？ | What does 并 mean?
≈ 连同 | 并壳入口 | 并壳者，欲以去热也
- 并且 ~modern
- 合并 ~modern
?1 “其人自护其短”的意思是什么？ | What does 其人自护其短 mean?
≈ 那个人掩饰自己的缺点 | 其人自护其短
% 注释说“护其短”是掩饰自己的缺点。有人告诉他吃菱要去壳，他不承认自己不知道，反而找了个理由。这正是在掩饰自己的不足，“短”是短处，不是长短的短。 | The note gives it as hiding one's faults. Told to peel, he will not admit ignorance and makes an excuse; 短 is a shortcoming, not shortness.
- 那个人保护自己的短衣服 ~literal
- 那个人很护着自己的孩子 ~sense
?1 “此坐强不知以为知也”的意思是什么？ | What does this sentence mean?
≈ 这是因为把不知道的硬说成知道 | 此坐强不知以为知也
% 注释说“坐”是因为。“强”是勉强、硬要，“不知以为知”是不知道却当作知道。连起来：这是因为硬把不知道的说成知道。“坐”不是坐下。 | 坐 is because; 强 is force; not knowing taken for knowing. This comes of forcing ignorance into knowledge; 坐 is not sit.
- 这个人坐着，硬说自己什么都知道 ~modern
- 这个人很强，知道很多 ~literal
?2 北方人说“前山后山，何地不有”，错在哪里？ | Where is he wrong in “every hill has it”?
≈ 菱长在水里，他却说是山上的土产 | 夫菱生于水而曰土产 | 前山后山，何地不有
- 他没有说错，北方的山上真的长满了菱角，前山后山到处都是 ~face
- 北方没有山 ~unsaid
?2 北方人说“欲以去热也”，说明了什么？ | What does his excuse about cooling show?
≈ 他不懂装懂，被人指出后还找借口掩饰 | 我非不知，并壳者，欲以去热也 | 其人自护其短
- 菱角的壳真的能去热，他是一个很懂养生的人，比别人知道得多 ~face
- 他很怕热 ~overread
?2 这则故事告诉我们什么道理？ | What lesson does the story teach?
≈ 知道就是知道，不知道就是不知道，不要不懂装懂 | 此坐强不知以为知也
% 文章最后一句点明了北方人的毛病：“强不知以为知”。他本来只是不知道菱要去壳，这不丢人；可他硬要装作知道，一错再错，最后连菱长在水里都说错了。故事告诉我们，不懂就承认，不要装懂。 | The last line names his fault: forcing ignorance into knowledge. Not knowing to peel is no shame, but pretending leads him from error to error, even to putting the plant on hills. Admit what you do not know.
- 吃菱角的时候一定要先把壳去掉，不然会很难吃 ~detail
- 南方人不好客 ~unsaid

# 公仪休嗜鱼（《韩非子》）
公仪休相鲁而嗜鱼，一国尽争买鱼而献之，公仪子不受。其弟子谏曰：“夫子嗜鱼而不受者，何也？”对曰：“夫唯嗜鱼，故不受也。夫即受鱼，必有下人之色；有下人之色，将枉于法；枉于法，则免于相。虽嗜鱼，此不必致我鱼，我又不能自给鱼。即无受鱼而不免于相，虽嗜鱼，我能长自给鱼。”
注：相，做宰相。嗜，特别爱好。谏，劝。即，如果。下人之色，迁就别人的样子。枉于法，违反法律。致，送给。
?1 “一国尽争买鱼而献之”的意思是什么？ | What does this mean?
≈ 全国的人都争着买鱼送给他 | 一国尽争买鱼而献之
% 公仪休做了鲁国的宰相，又爱吃鱼，所以“一国尽争买鱼而献之”。“一国”是全国的人，“尽”是都，“献之”是送给他。讲成一个国家把鱼买光，就把“一国”的意思弄错了。 | He is chancellor of Lu and loves fish, so the whole country vies to buy fish for him: 一国 is everyone in the state, 尽 all, 献之 give him.
- 一个国家把所有的鱼都买了下来 ~literal
- 国家里的鱼都卖完了 ~sense
?1 “夫唯嗜鱼，故不受也”的意思是什么？ | What does this sentence mean?
≈ 正因为喜欢吃鱼，所以才不接受 | 夫唯嗜鱼，故不受也
% 弟子问他：您爱吃鱼，为什么不收？他回答“夫唯嗜鱼，故不受也”。“唯”是只、正，“故”是所以。正是因为爱吃鱼，才不收别人送的鱼，后面他接着讲了原因。 | Asked why he refuses though he loves fish, he answers: precisely because I love it. 唯 is just, 故 so; he then explains.
- 只有喜欢吃鱼的人，才不接受别人送的鱼 ~sense
- 因为不喜欢吃鱼，所以不接受 ~opposite
?1 “即无受鱼而不免于相”中的“即”是什么意思？ | What does 即 mean here?
≈ 如果 | 即无受鱼而不免于相 | 夫即受鱼，必有下人之色
- 立即 ~modern
- 就是 ~modern
?2 公仪休不受鱼的理由是什么？ | Why does he refuse the fish?
≈ 受了鱼就要迁就送鱼的人，会违反法律，被免去宰相，以后反而吃不上鱼 | 夫即受鱼，必有下人之色 | 枉于法，则免于相 | 我又不能自给鱼
- 他觉得别人送的鱼不新鲜，怕吃坏了肚子，所以一条也不收 ~unsaid
- 他其实不爱吃鱼 ~opposite
?2 “虽嗜鱼，我能长自给鱼”说明了什么？ | What does his last line show?
≈ 不受鱼保住了官职，就能长久地自己买鱼吃 | 即无受鱼而不免于相 | 我能长自给鱼
- 说明公仪休自己很会钓鱼，每天都去河边钓，根本不用别人送 ~face
- 他家里养了很多鱼 ~unsaid
?2 这则故事表现了公仪休怎样的品质？ | What virtue does the story show in him?
≈ 清廉自守，看得长远 | 公仪子不受 | 我能长自给鱼
- 很固执，弟子好心劝他，他一点也听不进去，非要拒绝 ~overread
- 很怕鱼 ~unsaid

# 一齐人傅之（《孟子》）
有楚大夫于此，欲其子之齐语也，则使齐人傅诸？使楚人傅诸？曰：使齐人傅之。曰：一齐人傅之，众楚人咻之，虽日挞而求其齐也，不可得矣；引而置之庄岳之间数年，虽日挞而求其楚，亦不可得矣。
注：齐语，说齐国话。傅，教。诸，之乎。咻，喧闹，这里指用楚国话打扰。挞，用鞭子打。庄岳，齐国都城里热闹的街道。
?1 “欲其子之齐语也”的意思是什么？ | What does this mean?
≈ 想让他的儿子学会说齐国话 | 欲其子之齐语也
% 注释说“齐语”是说齐国话。这位楚国大夫想让儿子说齐国话，下文就问请齐国人教还是请楚国人教。“之”在这里是助词，不是“到……去”。 | 齐语 is speaking the speech of Qi. The lord wants his son to speak it, and next asks who should teach him; 之 here is a particle, not “go”.
- 想让他的儿子到齐国去 ~literal
- 想让他的儿子和齐国人说话 ~sense
?1 “一齐人傅之”中的“傅”是什么意思？ | What does 傅 mean?
≈ 教 | 一齐人傅之 | 使齐人傅之
- 师傅 ~modern
- 帮助 ~sense
?1 “虽日挞而求其齐也，不可得矣”的意思是什么？ | What does this mean?
≈ 即使每天用鞭子打他，要他说齐国话，也做不到 | 虽日挞而求其齐也，不可得矣
% 注释说“挞”是用鞭子打。“日挞”是天天打，“求其齐”是要求他说齐国话，“不可得矣”是做不到。“日”在这里是每天，不是太阳。 | 挞 is to whip. Whipped daily and pressed to speak Qi, he cannot; 日 is daily, not the sun.
- 虽然每天打他，他最后还是学会了说齐国话 ~opposite
- 太阳下山了还在打他 ~literal
?2 为什么一个齐人教、许多楚人打扰，孩子就学不会？ | Why can the boy not learn?
≈ 教的人少，打扰的人多，周围都是说楚国话的环境 | 一齐人傅之，众楚人咻之
% 教他的只有“一齐人”，在旁边用楚国话吵吵嚷嚷的是“众楚人”。一个人教，一群人打扰，孩子天天听到的都是楚国话，齐国话当然学不会。 | One man of Qi teaches; a crowd of Chu chatter about. One against many, he hears Chu all day, and cannot learn Qi.
- 因为请来的齐国人教得不好，不会教小孩子说话 ~unsaid
- 因为孩子太笨 ~unsaid
?2 “引而置之庄岳之间数年”这一句有什么作用？ | What does the line about Zhuang Yue do?
≈ 和前面对照，说明换到说齐国话的环境里，想说楚国话反倒做不到了 | 引而置之庄岳之间数年 | 虽日挞而求其楚，亦不可得矣
- 说明孩子在庄岳的街上学会了打架，家里人只好每天用鞭子打他 ~unsaid
- 说明孩子不想学 ~misread
?2 这段话说明了什么道理？ | What does the passage teach?
≈ 环境对学习的影响很大 | 众楚人咻之 | 引而置之庄岳之间数年
- 学说话一定要用鞭子打，打得越多，学得越快 ~face
- 齐国话比楚国话好学 ~unsaid

# 文侯期猎（《战国策》）
文侯与虞人期猎。是日，饮酒乐，天雨。文侯将出，左右曰：“今日饮酒乐，天又雨，公将焉之？”文侯曰：“吾与虞人期猎，虽乐，岂可不一会期哉！”乃往，身自罢之。
注：文侯，魏文侯。虞人，管山林的官。期，约定。焉之，到哪里去。罢，取消。
?1 “文侯与虞人期猎”中的“期”是什么意思？ | What does 期 mean?
≈ 约定 | 文侯与虞人期猎 | 岂可不一会期哉
- 时期 ~modern
- 期待 ~modern
?1 “公将焉之”的意思是什么？ | What does 公将焉之 mean?
≈ 您要到哪里去 | 公将焉之
% 注释说“焉之”是到哪里去。文侯要出门，左右的人觉得又在喝酒、又在下雨，不明白他要去哪里，所以这样问。 | The note gives 焉之 as go where. The attendants, with wine and rain, do not see where he is going, and ask.
- 您要去打猎吗 ~sense
- 您将要怎么办 ~sense
?1 “乃往，身自罢之”的意思是什么？ | What does this mean?
≈ 于是前去，亲自取消了这次打猎 | 乃往，身自罢之
% “乃往”是于是前去，“身自”是亲自，注释说“罢”是取消。雨天不能打猎，文侯还是亲自去和虞人见面，当面把打猎取消了。 | 乃往 is so he went; 身自 in person; 罢 cancel. Rain stops the hunt, yet he goes himself to call it off face to face.
- 于是前去打猎，打得很累才回来 ~sense
- 派人去取消了打猎 ~opposite
?2 文侯为什么冒雨前去？ | Why does he go out in the rain?
≈ 他和虞人有约在先，即使不打猎了，也要亲自去说明，不能失约 | 吾与虞人期猎 | 岂可不一会期哉
- 他特别喜欢打猎，下多大的雨也一定要去打，谁劝也不听 ~misread
- 他喝醉了 ~unsaid
?2 文中写“饮酒乐，天雨”有什么作用？ | What does the wine and rain do?
≈ 写出赴约的困难，衬托文侯守信 | 是日，饮酒乐，天雨 | 虽乐，岂可不一会期哉
- 写出文侯很爱喝酒，每天都要喝得很高兴才行 ~narrow
- 介绍那天的天气 ~role
?2 这则故事表现了文侯怎样的品质？ | What virtue does the story show in him?
≈ 讲信用，说到做到 | 岂可不一会期哉 | 乃往，身自罢之
- 不听劝告，左右的人好心劝他不要出门，他偏要出去 ~misread
- 喜欢下雨 ~unsaid

# 徙木立信（《史记》）
令既具，未布，恐民之不信，已乃立三丈之木于国都市南门，募民有能徙置北门者予十金。民怪之，莫敢徙。复曰：“能徙者予五十金。”有一人徙之，辄予五十金，以明不欺。卒下令。
注：令，法令。具，准备好。布，公布。募，招。予，给。辄，就。卒，终于。
?1 “令既具，未布”的意思是什么？ | What does 令既具，未布 mean?
≈ 法令已经准备好了，还没有公布 | 令既具，未布
% 注释说“令”是法令，“具”是准备好，“布”是公布。法令已经定好了，还没有公布出去，因为怕百姓不相信，才有了后面立木的事。 | 令 is law, 具 ready, 布 proclaim. The law is ready but not yet proclaimed, for fear the people will not believe it; hence the pole.
- 命令已经下了，可是没有布匹 ~modern
- 命令都准备好了，还没有布置下去 ~sense
?1 “民怪之，莫敢徙”中的“怪”是什么意思？ | What does 怪 mean?
≈ 感到奇怪 | 民怪之，莫敢徙
% 搬一根木头就给十金，这在百姓看来太奇怪了，不相信有这样的好事，所以“莫敢徙”，没有人敢去搬。“怪”是觉得奇怪。 | Ten pieces of gold for moving a pole seems too strange to be true, so no one dares; 怪 is find strange.
- 怪物 ~modern
- 责怪 ~modern
?1 “辄予五十金”中的“辄”是什么意思？ | What does 辄 mean?
≈ 就 | 有一人徙之，辄予五十金
% 注释说“辄”是就。有一个人把木头搬过去了，就给了他五十金。说到做到，马上兑现，正是为了“以明不欺”。 | 辄 is then. Someone moves it and is at once given fifty: the promise kept, to show there is no deceit.
- 总是 ~modern
- 才 ~sense
?2 为什么要先立木？ | Why set up the pole first?
≈ 怕百姓不相信新法令，先用搬木头给钱的事取得信任 | 恐民之不信 | 以明不欺
- 因为南门有一根木头挡住了路，要找人把它搬到北门去 ~unsaid
- 为了奖励力气大的人 ~face
?2 赏金从十金加到五十金，有什么作用？ | What does raising the reward do?
≈ 百姓不信，加重赏金吸引人去搬，最后说到做到，更显得说话算数 | 复曰：“能徙者予五十金。” | 辄予五十金，以明不欺
- 说明国家很有钱，搬一根木头就能给五十金，大家都应该去搬 ~overread
- 说明木头很重 ~face
?2 这则故事说明了什么道理？ | What does the story teach?
≈ 要让人遵守法令，先要取得人们的信任 | 恐民之不信 | 以明不欺。卒下令
- 搬木头可以赚很多钱，大家都应该多干力气活 ~face
- 法令都写在木头上 ~unsaid

# 陆绩怀橘（《三国志》）
陆绩年六岁，于九江见袁术。术出橘，绩怀三枚，去，拜辞堕地。术谓曰：“陆郎作宾客而怀橘乎？”绩跪答曰：“欲归遗母。”术大奇之。
注：怀，揣在怀里。堕，掉下。遗，送给。奇，认为……了不起。
?1 “绩怀三枚”中的“怀”是什么意思？ | What does 怀 mean?
≈ 揣在怀里 | 绩怀三枚 | 陆郎作宾客而怀橘乎
- 怀念 ~modern
- 坏了 ~sense
?1 “欲归遗母”的意思是什么？ | What does 欲归遗母 mean?
≈ 想带回家送给母亲 | 欲归遗母
% 注释说“遗”是送给。“欲归”是想回家，“遗母”是送给母亲。陆绩把橘子揣在怀里，是想带回去给母亲吃。讲成“丢下母亲”，就把“遗”的意思弄错了。 | 遗 is to give. He wants to go home and give them to his mother; read as “abandon”, 遗 is mistaken.
- 想回家，把母亲丢下 ~modern
- 想回家看望母亲 ~sense
?1 “术大奇之”的意思是什么？ | What does 术大奇之 mean?
≈ 袁术认为他很了不起 | 术大奇之
% 注释说“奇”是认为……了不起。一个六岁的孩子，做客时还想着母亲，袁术很惊讶，觉得他非常难得。这里“奇”不是觉得奇怪。 | 奇 is to think remarkable. A six-year-old guest who thinks of his mother astonishes Yuan Shu; 奇 here is not “strange”.
- 袁术觉得很奇怪 ~modern
- 袁术大吃一惊 ~sense
?2 橘子是怎样被发现的？ | How are the oranges found?
= 陆绩拜别时，橘子从怀里掉到了地上 | 拜辞堕地
- 袁术看见陆绩偷偷地把橘子揣进怀里 ~unsaid
- 陆绩自己说了出来 ~opposite
?2 袁术说“陆郎作宾客而怀橘乎”，是什么语气？ | In what tone does Yuan Shu speak?
≈ 带着玩笑地责问，说他做客人还把橘子揣在怀里 | 陆郎作宾客而怀橘乎
% 陆绩是来做客的，拜别时橘子掉了一地。袁术称他“陆郎”，问他做客怎么还揣橘子，语气里有一点责问，也带着逗孩子的意思，并不是真的生气。听了陆绩的回答，他马上“大奇之”。 | A guest drops oranges on leaving. Calling him young Lu, Yuan asks why a guest pockets fruit: half reproach, half teasing, not real anger, for at the answer he marvels.
- 称赞陆绩很懂礼貌，做客人的时候知道把橘子带回家 ~opposite
- 很生气，要把陆绩赶出去 ~overread
?2 这则故事表现了陆绩怎样的品质？ | What virtue does the story show in him?
≈ 孝顺母亲 | 欲归遗母 | 术大奇之
- 贪吃，做客的时候还偷偷地拿主人家的橘子 ~misread
- 胆小 ~unsaid

# 陈元方候袁公（《世说新语》）
陈元方年十一时，候袁公。袁公问曰：“贤家君在太丘，远近称之，何所履行？”元方曰：“老父在太丘，强者绥之以德，弱者抚之以仁，恣其所安，久而益敬。”袁公曰：“孤往者尝为邺令，正行此事。不知卿家君法孤，孤法卿父？”元方曰：“周公、孔子，异世而出，周旋动静，万里如一。周公不师孔子，孔子亦不师周公。”
注：候，拜访。家君，对别人称自己的父亲。太丘，地名，陈元方的父亲在那里做官。履行，做法。绥，安抚。恣，听任。孤，袁公自称。法，效法。
?1 “陈元方年十一时，候袁公”中的“候”是什么意思？ | What does 候 mean?
≈ 拜访 | 陈元方年十一时，候袁公
% 注释说“候”是拜访。陈元方十一岁时去看望袁公，下面就是两人见面说的话。讲成“等候”，就和后面的对话接不上了。 | 候 is to call on. At eleven he visits Yuan, and their talk follows; “wait for” would not fit.
- 等候 ~modern
- 气候 ~modern
?1 “强者绥之以德，弱者抚之以仁”的意思是什么？ | What does this mean?
≈ 对强横的人用德行去安抚，对弱小的人用仁爱去关怀 | 强者绥之以德，弱者抚之以仁
% 注释说“绥”是安抚。“强者绥之以德”，强的人用德行去安抚他；“弱者抚之以仁”，弱的人用仁爱去关怀他。两句结构相同，说的是陈元方的父亲对不同的人有不同的办法。 | 绥 is to calm. The strong he calms by virtue, the weak he tends with kindness: two matched clauses on how his father treats each.
- 强的人要用武力去打，弱的人要用好话去哄 ~opposite
- 强的人和弱的人都要一样对待 ~sense
?1 “不知卿家君法孤，孤法卿父？”的意思是什么？ | What does Yuan's question mean?
≈ 不知道是您父亲效法我，还是我效法您父亲 | 不知卿家君法孤，孤法卿父
% 注释说“孤”是袁公自称，“法”是效法。“卿家君法孤”是您父亲学我，“孤法卿父”是我学您父亲。袁公把两种说法摆在一起，问是哪一种。“法”不是法律。 | 孤 is Yuan himself, 法 to model on. Did your father follow me, or I him? He sets both side by side; 法 is not law.
- 不知道您父亲懂不懂法律 ~modern
- 不知道您父亲是不是孤儿 ~literal
?2 袁公问“不知卿家君法孤，孤法卿父”，有什么用意？ | What is Yuan after in his question?
≈ 想让元方说出是他父亲学了自己，以此显出自己高明 | 孤往者尝为邺令，正行此事 | 不知卿家君法孤，孤法卿父
- 真心向元方请教治理地方的办法，想学陈元方父亲的做法 ~face
- 想请元方的父亲来做官 ~unsaid
?2 元方用周公、孔子来回答，妙在哪里？ | What is clever in the answer about the Duke of Zhou and Confucius?
≈ 说两人不同时代而做法相同，谁也没有学谁，既不贬低父亲，也不得罪袁公 | 周公、孔子，异世而出 | 周公不师孔子，孔子亦不师周公
- 说明自己的父亲是学孔子的，袁公是学周公的，两个人都很了不起 ~misread
- 说周公比孔子高明 ~unsaid
?2 这则故事表现了陈元方怎样的特点？ | What does the story show of Chen Yuanfang?
≈ 聪明机智，善于应对，维护了父亲的尊严 | 周公不师孔子，孔子亦不师周公 | 陈元方年十一时
- 不尊重长辈，袁公问他话，他故意说些别的来顶撞袁公 ~opposite
- 只会背书 ~narrow
`;

/** POEMS_9 are the classical poems of reading-9-poems: the sense of their famous lines, and the poet and times behind their feeling. */
export const POEMS_9 = `
# 酬乐天扬州初逢席上见赠（唐·刘禹锡）
巴山楚水凄凉地，二十三年弃置身。
怀旧空吟闻笛赋，到乡翻似烂柯人。
沉舟侧畔千帆过，病树前头万木春。
今日听君歌一曲，暂凭杯酒长精神。
注：诗人因参加政治革新被贬到南方，前后二十三年，回京途中在扬州遇到白居易（字乐天），白居易写诗相赠，诗人写了这首诗回答。闻笛赋，晋人怀念亡友的文章。烂柯人，传说有人进山看人下棋，一局未完，斧柄已经烂了，回到村里，同时代的人都已不在。翻，反而。长精神，振作精神。
?1 “沉舟侧畔千帆过，病树前头万木春”字面上写了什么？ | What do these two lines say on their face?
= 沉没的船旁边有千帆驶过，枯病的树前面万木生机勃勃 | 沉舟侧畔千帆过，病树前头万木春
- 很多船都沉没了，岸边的树也都病了，到处都没有一点生机 ~opposite
- 诗人坐船回乡，路上看见了病树 ~face
?1 诗人用“沉舟”“病树”比喻什么？ | What do the sunken boat and the sick tree stand for?
≈ 被贬多年、远离朝廷的自己 | 沉舟侧畔千帆过 | 二十三年弃置身
% 诗的前四句写自己被丢在“巴山楚水”二十三年，回来已经物是人非。紧接着出现的“沉舟”和“病树”，一个沉了、一个病了，正好对应被弃置多年的自己；“千帆”“万木”则是不断出现的新人新事。 | The first four lines tell of twenty-three years cast off in the south and a return to a changed world. The boat that sank and the tree that sickened answer to that cast-off self; the thousand sails and ten thousand trees are the new men and things that keep coming.
- 诗人被贬去的地方风景很荒凉 ~face
- 诗人的朋友白居易 ~who
?1 “沉舟侧畔千帆过，病树前头万木春”今天常用来说明什么道理？ | What truth do people use these lines for today?
≈ 新事物必将代替旧事物，前途总是光明的 | 沉舟侧畔千帆过，病树前头万木春
% 两句写的都是一边是衰败的，一边是兴旺的：沉舟旁千帆竞过，病树前万木争春。衰败的停在那里，兴旺的不断向前。人们从中读出的，是新的总要代替旧的、世界总在向前的道理。 | Each line sets decay beside life: sails pass the sunken boat, spring fills the trees around the sick one. What decays stays; what thrives goes on. Readers take from it that the new replaces the old and the world moves forward.
- 坐船的时候一定要小心，不然就会沉船，树也会病 ~face
- 病了的树一定会死去 ~misread
?2 读懂这首诗，需要知道诗人怎样的经历？ | What of the poet's life do you need to know?
≈ 他因参加政治革新被贬到南方，前后二十三年，这首诗是回京途中写的 | 二十三年弃置身 | 巴山楚水凄凉地
- 他在扬州做了二十三年的官，一直很得意，这首诗是他在扬州的酒席上写的 ~unsaid
- 他第一次出远门 ~opposite
?2 “怀旧空吟闻笛赋，到乡翻似烂柯人”表达了诗人怎样的感情？ | What do these lines carry?
≈ 怀念死去的老朋友，感叹离开太久，回来已经物是人非 | 怀旧空吟闻笛赋，到乡翻似烂柯人
% 结合注释，“闻笛赋”是怀念亡友的文章，诗人只能空自吟诵，说明当年的朋友有的已经不在了；“烂柯人”是进山一趟、回来世上已过了很多年的人，诗人用这个典故说自己离开太久，回来什么都变了。 | The note says the 闻笛赋 mourns dead friends: the poet can only recite it in vain, so some of his are gone; the man of the rotted axe handle returned to find the years had passed, as the poet now finds everything changed.
- 高兴地回到家乡，和老朋友们一起下棋喝酒，十分快乐 ~nomood
- 想念家乡的亲人 ~nomood
?2 诗的最后两句表现了诗人怎样的精神？ | What spirit do the last two lines show?
≈ 虽然遭受挫折，仍然要振作精神，乐观向前 | 暂凭杯酒长精神 | 病树前头万木春
- 借酒消愁，越来越消沉，从此不想再做任何事 ~nomood
- 只想喝酒听歌，不再做事 ~misread

# 行路难（其一）（唐·李白）
金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
闲来垂钓碧溪上，忽复乘舟梦日边。
行路难！行路难！多歧路，今安在？
长风破浪会有时，直挂云帆济沧海。
注：李白曾被召进京城做官，想施展抱负，却受到排挤，不到两年就被迫离开长安，这首诗大约写于离京的时候。斗十千，一斗值十千钱，形容酒好。珍羞，珍贵的菜肴。箸，筷子。垂钓碧溪、乘舟梦日边，用了两个古人先不得志、后被重用的故事。济，渡过。
?1 “停杯投箸不能食，拔剑四顾心茫然”写出了诗人怎样的状态？ | What state do these lines show?
≈ 面对美酒佳肴却吃不下，拔出剑四处张望，心中一片茫然 | 停杯投箸不能食，拔剑四顾心茫然 | 金樽清酒斗十千，玉盘珍羞直万钱
% 前两句写酒好菜贵，按理该痛快地吃喝；诗人却“停杯”“投箸”，放下杯子、扔下筷子，又“拔剑四顾”，不知道该往哪里去。“停”“投”“拔”“顾”一连串动作，写出他心里的苦闷和不知所措。 | The first lines give fine wine and costly dishes, a feast to enjoy; he puts down the cup and throws down the chopsticks, draws his sword and looks round, not knowing where to turn. The run of verbs, 停, 投, 拔, 顾, shows his gloom and loss.
- 酒菜不好吃，诗人很生气，就把杯子和筷子都扔了，拔出剑来 ~opposite
- 诗人要拔剑和别人比武 ~face
?1 “欲渡黄河冰塞川，将登太行雪满山”用的是什么写法？ | How are these lines written?
≈ 借冰塞黄河、雪满太行的景象，比喻人生道路上的重重阻碍 | 欲渡黄河冰塞川，将登太行雪满山 | 行路难！行路难！
- 写诗人冬天出去旅行时看到的风景，黄河结冰，太行山上下了大雪 ~face
- 说明黄河和太行山离得很近 ~unsaid
?1 “长风破浪会有时，直挂云帆济沧海”这句名句表达了什么？ | What does this famous line say?
≈ 相信总有一天能乘着长风、冲破巨浪，挂起高帆渡过大海，实现远大的理想 | 长风破浪会有时，直挂云帆济沧海 | 多歧路，今安在
% “会有时”是总会有那么一天；“济沧海”是渡过大海。前面刚说“行路难”，到处是岔路，不知道路在哪里；这两句却一下振作起来，说总有一天能乘风破浪。今天人们常用它表达不怕困难、对未来充满信心。 | 会有时 is “the day will come”; 济沧海 “to cross the sea”. Just after crying how hard the road is, where is it among so many forks, the lines rise up: one day I will ride the wind and break the waves. People use them today for confidence against hardship.
- 诗人准备去海边坐船出海，挂起白帆，乘着大风大浪去很远很远的地方旅行，看看大海 ~face
- 大风大浪太危险，不能出海 ~opposite
?2 读懂这首诗，需要知道诗人怎样的经历？ | What of the poet's life do you need to know?
≈ 他被召进京城，想施展抱负，却受到排挤，被迫离开长安 | 拔剑四顾心茫然 | 多歧路，今安在
- 他第一次离开家乡出去游玩，一路上看到了很多美丽的风景 ~unsaid
- 他在长安做了很大的官，很得意 ~opposite
?2 “闲来垂钓碧溪上，忽复乘舟梦日边”表达了诗人怎样的心情？ | What feeling is in these lines?
≈ 借古人先不得志、后被重用的故事，表达自己对重新得到重用的希望 | 闲来垂钓碧溪上，忽复乘舟梦日边 | 长风破浪会有时
% 注释说这两句用了两个古人的故事，他们都是先不得志，后来被重用。诗人刚被排挤出京城，想到他们，心里又生出希望：说不定自己也有被重用的一天。所以诗的结尾才能振作起来。 | The note says the lines recall two men who were overlooked and later raised up. Just driven from the capital, the poet thinks of them and hopes again that his day may come, which is why the poem can rise at the end.
- 诗人喜欢钓鱼和坐船，闲下来就在碧溪边钓鱼，有时又坐船出去游玩，十分悠闲 ~face
- 诗人想放弃理想，去过隐居的日子 ~opposite
?2 这首诗的感情是怎样变化的？ | How does the feeling move through the poem?
≈ 从苦闷茫然，到又生希望，再到连声感叹行路难，最后坚信理想终会实现，起伏跌宕 | 拔剑四顾心茫然 | 忽复乘舟梦日边 | 行路难！行路难！ | 长风破浪会有时
- 从头到尾都很高兴，诗人一路上都很快乐，吃着美酒佳肴，看着黄河和太行山的风景，心情很好 ~nomood
- 从头到尾都很悲伤 ~onepart

# 破阵子·为陈同甫赋壮词以寄之（宋·辛弃疾）
醉里挑灯看剑，梦回吹角连营。八百里分麾下炙，五十弦翻塞外声。沙场秋点兵。
马作的卢飞快，弓如霹雳弦惊。了却君王天下事，赢得生前身后名。可怜白发生！
注：辛弃疾年轻时曾领兵抗金，后来南归，却长期被闲置，不能上前线。陈同甫，作者的朋友，也主张抗金。八百里，牛名。麾下，部下。炙，烤肉。五十弦，指瑟，泛指乐器。的卢，一种快马。
?1 “醉里挑灯看剑”中的“看剑”写出了什么？ | What does 看剑 show?
≈ 喝醉了还挑亮灯来看剑，写出作者念念不忘上阵杀敌 | 醉里挑灯看剑 | 梦回吹角连营
% 一般人喝醉了会睡去，作者却挑亮灯，拿着剑看。剑是打仗用的，醉中还放不下它，下一句又梦到军营，可见他心里想的始终是上阵杀敌。 | A drunk man would sleep; he trims the lamp and looks at his sword. A sword is for war; drunk, he still cannot put it down, and the next line dreams of camp: his mind is always on battle.
- 作者喜欢收藏宝剑，就是喝醉了也要挑亮灯拿出来看看 ~detail
- 作者喝醉了，看不清东西 ~literal
?1 “马作的卢飞快，弓如霹雳弦惊”用了什么修辞？有什么效果？ | What figure is in these lines, and to what effect?
≈ 比喻，把战马比作的卢、弓声比作霹雳，写出战斗的激烈和将士的英勇 | 马作的卢飞快，弓如霹雳弦惊 | 沙场秋点兵
- 拟人，把战马写成了人，会跑会叫，又把弓写得会说话，写出战马和弓很可爱，很有趣 ~nolikening
- 对比，写战马和弓的不同 ~nocompare
?1 最后一句“可怜白发生”在词中起了什么作用？ | What does the last line do?
≈ 从梦中的壮景一下回到现实，感叹年老而壮志难酬 | 可怜白发生 | 了却君王天下事，赢得生前身后名
% 前面九句都是梦中的战斗，越写越豪壮，直到“赢得生前身后名”；最后五个字突然一转：头发白了，这一切只是梦。前面写得越豪壮，这一句就越悲凉。 | Nine lines of dreamed battle grow ever bolder up to the fame won in life and after; the last five characters turn at once: the hair is white, it was a dream. The bolder the dream, the bleaker this line.
- 继续写战斗胜利的喜悦，作者看到自己的白发很高兴 ~nomood
- 交代作者喝醉的原因 ~role
?2 结合作者的经历，“沙场秋点兵”写的是现实还是梦境？ | Is the review of troops real or a dream?
≈ 梦境，作者南归后长期被闲置，不能上前线，只能在梦中带兵 | 梦回吹角连营 | 沙场秋点兵 | 可怜白发生
- 现实，作者正在前线带兵打仗，秋天在沙场上检阅自己的军队 ~imagined
- 现实，作者在看别人练兵 ~imagined
?2 这首词表达了作者怎样的感情？ | What feeling does the poem carry?
≈ 渴望杀敌报国、收复失地的壮志，和壮志难酬的悲愤 | 了却君王天下事 | 可怜白发生 | 醉里挑灯看剑
- 对朋友陈同甫的思念，盼着和他早日相见，一起喝酒 ~nomood
- 对军营生活的厌倦 ~nomood
?2 题目说“赋壮词以寄之”，写给陈同甫有什么意义？ | Why send such a poem to Chen Tongfu?
≈ 陈同甫也主张抗金，作者把壮志和苦闷说给志同道合的朋友，互相激励 | 为陈同甫赋壮词以寄之 | 了却君王天下事
- 向朋友炫耀自己打了胜仗、立了大功，让朋友也羡慕自己，夸自己是英雄 ~unsaid
- 请朋友帮自己找一匹好马 ~face

# 过零丁洋（宋·文天祥）
辛苦遭逢起一经，干戈寥落四周星。
山河破碎风飘絮，身世浮沉雨打萍。
惶恐滩头说惶恐，零丁洋里叹零丁。
人生自古谁无死？留取丹心照汗青。
注：文天祥领兵抗元，兵败被俘，被押着经过零丁洋，元军要他写信劝宋将投降，他写下这首诗。起一经，因精通一种经书而考中做官。干戈，指战争。四周星，四年。惶恐滩，地名，作者曾在那里兵败。丹心，红心，指忠心。汗青，史册。
?1 “山河破碎风飘絮，身世浮沉雨打萍”用了什么修辞？有什么作用？ | What figure is in these lines, and to what effect?
≈ 比喻，把国家比作风中的柳絮，把自己比作雨打的浮萍，写出国势危急和个人的漂泊 | 山河破碎风飘絮，身世浮沉雨打萍 | 干戈寥落四周星
- 夸张，把山河写得特别大，把柳絮和浮萍写得特别多，写出春天的景色很美，风很大，雨也很大 ~nolikening
- 拟人，写柳絮和浮萍会说话 ~nolikening
?1 “惶恐滩头说惶恐，零丁洋里叹零丁”巧妙在哪里？ | What is clever in these lines?
≈ 地名和心情用了同样的词，借“惶恐”“零丁”两个地名，写出当年兵败的惶恐和如今被俘的孤苦 | 惶恐滩头说惶恐，零丁洋里叹零丁
% 注释说惶恐滩是作者兵败的地方，零丁洋是他被押着经过的地方。每句里同一个词用了两次：前一个是地名，后一个是心情。一个回忆过去，一个写眼前，对得工整，感情也很沉痛。 | The notes say Huangkong Rapids is where he was beaten and Lingding Sea where he is taken now. Each line uses one word twice, a place and then a feeling, one past, one present, in close parallel and deep grief.
- 说明惶恐滩和零丁洋两个地方离得很近，作者从一个地方坐船到了另一个地方，一路上看到了很多风景 ~unsaid
- 说明作者喜欢给地方起名字 ~unsaid
?1 “人生自古谁无死？留取丹心照汗青”是什么意思？ | What do the last lines mean?
≈ 人总有一死，我要留下一颗忠心，照耀史册 | 人生自古谁无死？留取丹心照汗青 | 丹心，红心，指忠心 | 汗青，史册
- 人活着就不会死，所以要好好读书，留下名字 ~opposite
- 我害怕死，想留下来写书 ~opposite
?2 结合写作背景，诗的最后两句是在回答什么？ | Given when it was written, what do the last lines answer?
≈ 回答元军要他写信劝降的要求，表明宁死不降 | 人生自古谁无死 | 留取丹心照汗青
% 注释交代，作者被俘后，元军逼他写信劝宋将投降，他就写了这首诗。前面写国家和自己的苦难，最后两句却说人总有一死，要留下忠心。这就是他的回答：不写劝降信，宁死也不投降。 | The note says the Yuan army pressed him, a captive, to write urging surrender, and he wrote this poem. After the grief of the country and himself, the last lines say all men die, and he will leave a loyal heart: his answer is no letter, and death before surrender.
- 回答朋友问他最近身体好不好、过得怎么样的问题 ~unsaid
- 回答别人问他读过什么书 ~unsaid
?2 这首诗前六句和后两句的感情有什么变化？ | How does the feeling move between the first six lines and the last two?
≈ 前六句写国破家亡的悲痛，后两句一转，写出视死如归的壮烈 | 山河破碎风飘絮 | 零丁洋里叹零丁 | 留取丹心照汗青
- 始终都是悲伤，从头到尾没有一点变化，前六句和后两句都在写国破家亡的悲痛 ~onepart
- 前面高兴，后面悲伤 ~opposite
?2 这首诗表现了作者怎样的品格？ | What does the poem show of the poet?
≈ 坚贞不屈，以身殉国的民族气节 | 留取丹心照汗青 | 人生自古谁无死
- 喜欢游山玩水，到处去看风景，写诗 ~nomood
- 对战争感到厌倦，想回家 ~nomood

# 夜雨寄北（唐·李商隐）
君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
注：李商隐当时在巴蜀一带做事，远离北方的亲人，这首诗是写给北方亲人的回信。巴山，泛指巴蜀一带的山。何当，什么时候才能。剪烛，剪去烧焦的烛芯，让烛光更亮。却话，回头说起。
?1 “君问归期未有期”这一句有什么特点？ | What is special in the first line?
≈ 用一问一答开头，两个“期”字重复，写出无法确定归期的无奈 | 君问归期未有期 | 何当共剪西窗烛
% 前半句是对方来信问“什么时候回来”，后半句是诗人的回答“还没有日子”。同一句里两次用“期”，一问一答，想回而回不去的无奈就从这一句里透出来了。 | The first half is the question in the letter, when will you come home; the second the answer, no date yet. 期 twice in one line, asked and answered: the helplessness of wanting to go and being unable to.
- 诗人马上就要回家了，所以告诉对方回家的日期还没定下来，很快就到 ~opposite
- 诗人不想回答对方的问题 ~overread
?1 “巴山夜雨涨秋池”描写了怎样的景象？ | What scene does this line paint?
≈ 秋夜巴山大雨不停，池塘的水都涨满了，烘托诗人孤寂的心情 | 巴山夜雨涨秋池 | 君问归期未有期
- 春天的巴山风和日丽，花开得很美，池塘里的水很清，诗人心情很好 ~opposite
- 诗人在池塘边钓鱼 ~unsaid
?1 “巴山夜雨”在诗中出现了两次，有什么作用？ | What do the two 巴山夜雨 do?
≈ 第一次是眼前的实景，第二次是想象将来团聚时回忆的内容，把现在和将来连在一起 | 巴山夜雨涨秋池 | 却话巴山夜雨时
% 第二句的“巴山夜雨”是诗人此刻听到的雨；第四句的“巴山夜雨时”却是想象中将来和亲人坐在西窗下，回头说起今夜的情景。同一个景出现两次，一次在眼前，一次在回忆里，把孤单的现在和团聚的将来连了起来。 | In the second line the rain is what he hears now; in the fourth it is what he will tell of one day by the west window with his family. One scene twice, now and in recollection, joins the lonely present to the reunion to come.
- 说明巴山常常下雨，一到晚上就下雨，池塘里的水很满，诗人用重复的词写出巴山的雨很多很多 ~detail
- 重复是因为诗人想不出别的词 ~misread
?2 结合注释，这首诗是写给谁的？ | Given the note, to whom is the poem written?
≈ 远在北方的亲人，是对来信的回答 | 君问归期未有期 | 这首诗是写给北方亲人的回信
- 和诗人一起住在巴山的一位老朋友 ~who
- 诗人自己 ~who
?2 “何当共剪西窗烛”表达了诗人怎样的心愿？ | What wish is in 何当共剪西窗烛?
≈ 盼望早日回去，和亲人在西窗下一起剪烛夜谈 | 何当共剪西窗烛 | 君问归期未有期
- 希望买到更亮的蜡烛，晚上在西窗下点着读书 ~face
- 想一个人在西窗下读书 ~sense
?2 这首诗表达了诗人怎样的感情？ | What feeling does the poem carry?
≈ 客居他乡的孤寂和对北方亲人的深切思念 | 君问归期未有期 | 何当共剪西窗烛 | 巴山夜雨涨秋池
- 对巴山秋天夜里下雨的景色的喜爱和赞美 ~nomood
- 对朋友远行的不舍 ~nomood

# 月夜忆舍弟（唐·杜甫）
戍鼓断人行，边秋一雁声。
露从今夜白，月是故乡明。
有弟皆分散，无家问死生。
寄书长不达，况乃未休兵。
注：这首诗写于安史之乱时期，杜甫的几个弟弟分散在各地，音信不通。戍鼓，城楼上报时或报警的鼓。断人行，禁止行人。舍弟，自己的弟弟。况乃，何况。
?1 “露从今夜白，月是故乡明”有什么特别的地方？ | What is special in these lines?
≈ 月亮哪里都一样，诗人偏说故乡的明，把思乡之情写进了景物 | 露从今夜白，月是故乡明 | 有弟皆分散
% 月亮本来到处一样亮，诗人却说“月是故乡明”，这不是事实，是心里的感觉：心在故乡，就觉得故乡的月亮最亮。这样写，思乡的感情不说出来，也从景物里透了出来。 | The moon shines alike everywhere, yet he says it is brightest at home: not fact but feeling. His heart is at home, so home's moon seems brightest, and the longing shows through the scene without being named.
- 故乡的月亮真的比别处的月亮亮，诗人亲眼看到过，所以照实写下来 ~face
- 今天晚上露水很多，月亮很圆 ~face
?1 “戍鼓断人行，边秋一雁声”营造了怎样的气氛？ | What mood do the first lines make?
≈ 鼓声响起，路上断了行人，只有一只孤雁在叫，冷清而凄凉 | 戍鼓断人行，边秋一雁声 | 戍鼓，城楼上报时或报警的鼓
- 热闹欢快的节日气氛，鼓声响起，大家都出来过节了，大雁也在叫 ~opposite
- 安静美好的田园气氛 ~nomood
?1 “有弟皆分散，无家问死生”写出了怎样的处境？ | What plight do these lines show?
≈ 弟弟们都分散在各地，家也没了，连他们的死活都无处打听 | 有弟皆分散，无家问死生 | 寄书长不达
- 弟弟们都回到家里，过得很好，诗人一点也不用担心他们的死活 ~opposite
- 诗人不想打听弟弟的消息 ~opposite
?2 结合写作背景，为什么“寄书长不达”？ | Given the times, why do letters never arrive?
≈ 安史之乱期间，战乱不停，交通断绝 | 寄书长不达，况乃未休兵 | 戍鼓断人行
% 注释说这首诗写在安史之乱时，最后一句又说“况乃未休兵”，何况战争还没有停止。打仗的时候，城里击鼓戒严，路上断了行人，书信自然很难送到。 | The note sets the poem in the An Lushan rebellion, and the last line adds that the fighting has not stopped. In war, drums close the roads and travellers vanish, so letters hardly get through.
- 诗人不知道弟弟们现在住在哪里，写错了地址 ~unsaid
- 弟弟们不愿意给诗人回信 ~unsaid
?2 这首诗表达了诗人怎样的感情？ | What feeling does the poem carry?
≈ 对分散的弟弟们的思念和担忧，也有对战乱的忧虑 | 有弟皆分散，无家问死生 | 况乃未休兵 | 月是故乡明
- 对边塞秋天景色的喜爱，觉得故乡的月亮很明很亮 ~nomood
- 对朋友远行的不舍 ~nomood
?2 这首诗从个人的思念写到了什么更大的内容？ | What larger matter does the poem reach from one man's longing?
≈ 战争给百姓带来的骨肉分离的苦难 | 况乃未休兵 | 有弟皆分散
- 诗人想去边塞打仗，保卫国家，立下大功 ~unsaid
- 秋天到了，大雁要南飞 ~detail

# 无题（唐·李商隐）
相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。
注：李商隐写了许多以“无题”为题的诗，多写相思离别之情，这是其中一首。丝，和“思”同音。蜡炬，蜡烛。云鬓，女子浓密的头发。蓬山，传说中的仙山，这里指对方住的地方。青鸟，神话中传递消息的鸟。
?1 “春蚕到死丝方尽，蜡炬成灰泪始干”字面上写了什么？ | What do these lines say on their face?
= 春蚕到死才吐完丝，蜡烛烧成了灰，蜡油才流干 | 春蚕到死丝方尽，蜡炬成灰泪始干
- 春蚕很快就吐完了丝，蜡烛也很快就烧完了，一点也不剩 ~opposite
- 有人看着蜡烛流下了眼泪 ~face
?1 “春蚕到死丝方尽”中的“丝”有什么妙处？ | What is clever in 丝?
≈ “丝”和“思”同音，表面写蚕丝，实际写相思，到死才会停止 | 春蚕到死丝方尽 | 丝，和“思”同音
% 注释说“丝”和“思”同音。春蚕吐丝，一直到死才吐完；人的相思也一样，到死才会停止。一个字两层意思，把看不见的思念写成了看得见的蚕丝。 | The note says 丝 sounds like 思, longing. The silkworm spins till it dies; so does longing, ending only with death. One word, two senses, makes an unseen longing into thread one can see.
- 说明春蚕吐的丝很长很长，到死都吐不完，诗人用丝来写春蚕的辛苦 ~literal
- 说明诗人家里养蚕 ~face
?1 “春蚕到死丝方尽，蜡炬成灰泪始干”今天常用来赞美什么？ | Whom do people praise with these lines today?
≈ 无私奉献、至死不渝的人，比如老师 | 春蚕到死丝方尽，蜡炬成灰泪始干
% 春蚕吐完了丝才死，蜡烛烧成灰才停止流泪，都是把自己的一切都献了出来，直到最后。原诗写的是到死不变的相思，今天人们借这种至死不变的精神，来赞美默默奉献的人。 | The silkworm dies only when its thread is spent, the candle stops weeping only as ash: each gives all it has to the end. The poem means longing that lasts till death; people now borrow that constancy to praise those who give quietly.
- 会养春蚕、会做蜡烛的那些普通劳动者 ~face
- 喜欢在夜里读书的人 ~unsaid
?2 结合注释，这首诗写的是什么感情？ | Given the note, what feeling does the poem carry?
≈ 和所爱的人离别后的相思，到死也不改变 | 相见时难别亦难 | 春蚕到死丝方尽 | 多写相思离别之情
- 对家乡的思念，想早点回到家乡去看看亲人 ~nomood
- 对春天将尽的喜爱 ~nomood
?2 “东风无力百花残”这一句景物描写起了什么作用？ | What does the scene of the second line do?
≈ 春风无力，百花凋零，烘托离别的伤感 | 东风无力百花残 | 相见时难别亦难
- 写出春天东风吹来、百花盛开的热闹景象 ~opposite
- 说明东风很大，把花吹落了 ~opposite
?2 最后两句“蓬山此去无多路，青鸟殷勤为探看”表达了怎样的心愿？ | What wish do the last lines carry?
≈ 虽然难以相见，仍盼望有人替自己去看望对方、传递消息 | 青鸟殷勤为探看 | 蓬山此去无多路
% 注释说“蓬山”指对方住的地方，“青鸟”是传递消息的鸟。诗人和对方不能相见，只好请青鸟替自己勤勤恳恳地去看望。见不到，还念着，盼着，相思之情更深了一层。 | The note says 蓬山 is where the beloved lives, and the blue bird carries messages. Unable to meet, he begs the bird to go and see her for him. Kept apart, still longing and hoping, his love grows deeper.
- 诗人想去蓬山游玩，听说那里的路不远，就让青鸟在前面带路 ~face
- 诗人想养一只青鸟 ~face

# 武陵春·春晚（宋·李清照）
风住尘香花已尽，日晚倦梳头。物是人非事事休，欲语泪先流。
闻说双溪春尚好，也拟泛轻舟。只恐双溪舴艋舟，载不动许多愁。
注：李清照晚年经历了国破、家亡、丈夫去世，流落到金华时写了这首词。尘香，花落在尘土上，尘土也带着香气。拟，打算。双溪，金华的一处名胜。舴艋舟，小船。
?1 “只恐双溪舴艋舟，载不动许多愁”好在哪里？ | What is good in the last lines?
≈ 把看不见的愁写成有重量的东西，连小船都载不动，写出愁的深重 | 只恐双溪舴艋舟，载不动许多愁
% 愁本来看不见、摸不着，词人却说小船“载不动”它，好像愁有分量，多得能把船压住。这样，愁就变得具体可感，读者一下子就体会到它有多重。 | Sorrow cannot be seen or held, yet she says the little boat cannot carry it, as if it had weight enough to sink the boat. Sorrow becomes something felt, and the reader grasps at once how heavy it is.
- 说明双溪的船太小了，坐不下人，词人只好不去坐船，一个人留在家里 ~face
- 说明词人不喜欢坐船 ~unsaid
?1 “物是人非事事休，欲语泪先流”写出了什么？ | What do these words show?
≈ 东西还是原来的，人却已经不在了，一切都完了，想说话眼泪就先流了下来 | 物是人非事事休，欲语泪先流 | 风住尘香花已尽
- 东西都已经坏了，人却还在，所以什么事都做不成了，想说话也说不出来，只好一直流泪 ~opposite
- 词人和别人说话说得很高兴 ~opposite
?1 “日晚倦梳头”写出了词人怎样的状态？ | What does 日晚倦梳头 show of her?
≈ 太阳很高了还懒得梳头，写出她心情沉重、无心打扮 | 日晚倦梳头 | 物是人非事事休
- 她起得很早，梳头梳得很认真，打扮得漂漂亮亮的，准备出门 ~opposite
- 她的头发很长，梳起来很累 ~face
?2 结合词人的经历，“物是人非”中的“人非”指什么？ | Given her life, what is 人非?
≈ 丈夫已经去世，家人离散 | 物是人非事事休 | 欲语泪先流
% 注释说词人晚年经历了国破、家亡、丈夫去世。“物是”是东西还在，“人非”是人已经不在。眼前的东西都是旧的，和她一起看这些东西的丈夫却没了，所以“事事休”，一切都没有意思了。 | The note tells of her country lost, home gone, husband dead. 物是, things remain; 人非, the person does not. The old things are there, but the husband who shared them is gone, so all is over.
- 她不认识身边的人了，觉得人都变了 ~literal
- 她做错了很多事 ~sense
?2 “闻说双溪春尚好，也拟泛轻舟”和后两句之间，感情有什么变化？ | How does the feeling turn between these lines and the last?
≈ 听说双溪春光好，想去散散心，可又怕小船载不动愁，一扬一抑，愁更深了 | 也拟泛轻舟 | 只恐双溪舴艋舟
- 从悲伤变成了高兴，词人去双溪坐船游玩了，看到春光很好，心情一下子好了起来 ~onepart
- 一直很高兴地游玩 ~nomood
?2 这首词表达了词人怎样的感情？ | What feeling does the poem carry?
≈ 国破家亡、丈夫去世以后的深重哀愁 | 载不动许多愁 | 物是人非事事休 | 欲语泪先流
- 对双溪春天美景的喜爱和赞美，想去坐船 ~nomood
- 对朋友的思念 ~nomood

# 十一月四日风雨大作（宋·陆游）
僵卧孤村不自哀，尚思为国戍轮台。
夜阑卧听风吹雨，铁马冰河入梦来。
注：陆游一生主张抗金，这首诗写于他六十八岁闲居乡村的时候。僵卧，躺着不能动，形容年老体弱。戍轮台，守卫边疆。夜阑，夜深。铁马，披着铁甲的战马。
?1 “僵卧孤村不自哀”中的“不自哀”说明了什么？ | What does 不自哀 tell?
≈ 诗人年老体弱、独居孤村，却不为自己悲哀，心里想的是国家 | 僵卧孤村不自哀，尚思为国戍轮台
% “僵卧”写出他老了，身体不好；“孤村”写出他冷清地住在乡下。这样的处境，本该为自己难过，诗人偏说“不自哀”，接着说“尚思为国戍轮台”：他不为自己发愁，想的是还要去守卫边疆。 | 僵卧 shows him old and frail, 孤村 alone in the country: reason enough to pity himself. But he says he does not, and adds that he still thinks of guarding the frontier: not his own sorrows, but the country.
- 诗人的病已经好了，所以很高兴，不再为自己悲哀了，想出去走走 ~unsaid
- 诗人不知道自己身体不好 ~overread
?1 “夜阑卧听风吹雨，铁马冰河入梦来”是怎样把风雨和梦连起来的？ | How do the wind and rain lead to the dream?
≈ 夜里听到风雨声，像战马奔腾的声音，于是梦见了披甲的战马踏过冰河 | 夜阑卧听风吹雨 | 铁马冰河入梦来
- 风雨太大，声音太吵，诗人一夜都没睡着，只好躺在床上听风雨声，一直听到天亮 ~opposite
- 诗人梦见下了一场大雨 ~face
?1 “铁马冰河入梦来”这句名句写出了什么？ | What does this famous line show?
≈ 诗人日夜想着上阵杀敌，连做梦都梦见自己骑着战马驰过冰河 | 铁马冰河入梦来 | 尚思为国戍轮台
- 诗人害怕打仗，所以夜里做了一个噩梦，梦见了战马和冰河，吓醒了 ~nomood
- 冬天到了，河面结了冰 ~face
?2 结合诗人的经历，他为什么连做梦都梦到战场？ | Given his life, why does he dream of battle?
≈ 他一生主张抗金，到老闲居乡村，壮志仍然没有实现 | 尚思为国戍轮台 | 铁马冰河入梦来
- 他年轻的时候最喜欢骑马，常常骑着马过冰河，很怀念那时候 ~unsaid
- 他住的村子在河边 ~unsaid
?2 这首诗表达了诗人怎样的感情？ | What feeling does the poem carry?
≈ 年老仍想报国杀敌的爱国热情 | 尚思为国戍轮台 | 铁马冰河入梦来 | 不自哀
- 独居乡村的孤独和寂寞，想念家人 ~nomood
- 对风雨天气的厌烦 ~nomood
?2 诗中“僵卧”和“铁马冰河”放在一起，有什么作用？ | Why set 僵卧 beside 铁马冰河?
≈ 现实中老病不能动，梦中却驰骋沙场，对比中更显出报国的心愿强烈和无法实现的悲凉 | 僵卧孤村不自哀 | 铁马冰河入梦来
- 说明诗人的身体越来越好了，可以骑马打仗了，不用再躺在床上，梦想很快就要实现了，所以很高兴 ~opposite
- 说明诗人梦里也睡得很香 ~sense

# 己亥杂诗（其五）（清·龚自珍）
浩荡离愁白日斜，吟鞭东指即天涯。
落红不是无情物，化作春泥更护花。
注：龚自珍不满当时朝廷的腐败，辞官离开北京回南方，路上写了一组诗，这是其中一首。浩荡，广大无边。吟鞭，诗人的马鞭。落红，落花。
?1 “落红不是无情物，化作春泥更护花”字面上写了什么？ | What do these lines say on their face?
= 落花不是没有感情的东西，它变成春天的泥土，还要保护花朵 | 落红不是无情物，化作春泥更护花
- 落花很无情，掉到地上以后就再也不管别的花了，任它们自己开、自己落 ~opposite
- 春天的泥土把花都盖住了 ~sense
?1 诗人用“落红”比喻什么？ | What does the fallen petal stand for?
≈ 辞官离开朝廷的诗人自己 | 落红不是无情物 | 吟鞭东指即天涯
% 花落了，离开了枝头，就像诗人辞了官，离开了北京。诗人说落花“不是无情物”，还要化作泥土去护花，是借落花说自己：虽然离开了官场，仍然关心着国家。 | A fallen petal has left its branch, as the poet has left office and the capital. Saying it is not unfeeling and will turn to soil to guard the flowers, he speaks of himself: out of office, still caring for his country.
- 春天里开得最美的那些花 ~opposite
- 路上看到的风景 ~face
?1 “化作春泥更护花”今天常用来比喻什么？ | What do people use this line for today?
≈ 甘愿奉献，为培养下一代付出自己的一切，比如赞美老师 | 化作春泥更护花 | 落红不是无情物
- 种花的时候一定要多施肥，用落下的花做肥料，花才能开得好 ~face
- 花落了就应该扫掉 ~misread
?2 结合诗人的经历，“浩荡离愁”是怎样的愁？ | Given his life, what is this vast sorrow?
≈ 辞官离开京城，告别多年的官场和朋友，心里的离愁无边无际 | 浩荡离愁白日斜 | 吟鞭东指即天涯
- 第一次离开家乡去京城做官时的离愁，舍不得家乡的亲人和朋友 ~opposite
- 和恋人分别的愁 ~unsaid
?2 诗的前两句和后两句的感情有什么不同？ | How do the first two lines and the last two differ in feeling?
≈ 前两句写离别的愁苦，后两句一转，写出虽然离开仍要报国的心愿 | 浩荡离愁白日斜 | 化作春泥更护花
% 前两句有“离愁”，有夕阳西斜，有远去天涯，是伤感的；后两句却说落花不是无情物，还要护花，变得积极起来。由愁到志，正是诗人的心情变化：伤心离开，却没有放下国家。 | The first two lines have sorrow, the setting sun, the road to the world's end: grief. The last two say the petal is not heartless and will guard the flowers: resolve. From sorrow to purpose: he leaves in grief, but does not let go of his country.
- 前后都是高兴，诗人离开京城很高兴，终于可以回家乡过悠闲的日子了 ~nomood
- 前两句写志向，后两句写离愁 ~opposite
?2 这首诗表达了诗人怎样的感情？ | What feeling does the poem carry?
≈ 离开官场的愁绪，和虽然辞官仍要为国家出力的献身精神 | 化作春泥更护花 | 浩荡离愁白日斜
- 对京城生活的留恋，舍不得离开京城的朋友，不想回乡去过苦日子 ~nomood
- 对落花凋谢的惋惜 ~nomood

# 约客（宋·赵师秀）
黄梅时节家家雨，青草池塘处处蛙。
有约不来过夜半，闲敲棋子落灯花。
注：黄梅时节，江南梅子成熟的时候，常常连日下雨。灯花，灯芯烧过后结成的花一样的东西，灯点得久了才会有。
?1 “黄梅时节家家雨，青草池塘处处蛙”写出了怎样的环境？ | What setting do the first two lines paint?
≈ 连日下雨，池塘边到处是蛙声，夜里显得更加安静 | 黄梅时节家家雨，青草池塘处处蛙 | 常常连日下雨
- 天气晴朗，家家户户都在池塘边乘凉，热热闹闹地说笑 ~opposite
- 池塘里没有青蛙 ~literal
?1 “有约不来过夜半”中的“过夜半”说明了什么？ | What does 过夜半 tell?
≈ 诗人等客人等了很久，已经过了半夜 | 有约不来过夜半 | 灯点得久了才会有
- 客人半夜就已经到了 ~opposite
- 诗人习惯每天都要过了半夜才睡觉，睡得很晚，跟客人来不来没有关系 ~unsaid
?1 “闲敲棋子落灯花”一句中，“敲棋子”这个动作写出了诗人怎样的心情？ | What mood does tapping the chess pieces show?
≈ 等人不来时的无聊和有一点焦急 | 有约不来过夜半，闲敲棋子落灯花
% 客人约好了却过了半夜还没来，诗人一个人没法下棋，只能拿棋子随手敲着。这个小动作看起来很闲，其实透出等得久了的无聊和心里的一点着急。 | The guest is past midnight late; alone he cannot play, so he taps the pieces. Idle on its face, the gesture lets out the boredom and slight unease of long waiting.
- 诗人一个人下棋，下得很开心，越下越高兴，完全忘了客人要来的事 ~nomood
- 生气地把棋子摔在地上 ~overread
?2 诗人约的客人来了没有？ | Did the guest come?
= 没有来 | 有约不来过夜半
- 来了，两人一起下棋下到半夜，灯花都落了下来 ~opposite
- 来了又走了 ~unsaid
?2 “灯花”是怎样来的？ | Where do the 灯花 come from?
= 灯芯烧过以后结成的花一样的东西 | 灯花，灯芯烧过后结成的花一样的东西
- 是窗外飘进来的花瓣，落在灯旁边 ~literal
- 是诗人画的花 ~unsaid
?2 这首诗主要写了什么？ | What is the poem mainly about?
≈ 雨夜等候约好的客人，客人一直没来 | 有约不来过夜半 | 黄梅时节家家雨
- 江南黄梅时节的雨景和池塘里青蛙的叫声 ~onepart
- 诗人教孩子下棋 ~unsaid

# 卜算子·咏梅（宋·陆游）
驿外断桥边，寂寞开无主。已是黄昏独自愁，更著风和雨。
无意苦争春，一任群芳妒。零落成泥碾作尘，只有香如故。
注：卜算子，词牌名。开头一句说梅花长在路边的驿站外面、断了的桥旁边。无主，没有人照管、欣赏。著，同“着”，遭受。一任，完全听凭。群芳，百花。碾，压碎。
?1 “驿外断桥边，寂寞开无主”写出了梅花怎样的处境？ | What is the plum's plight in the opening?
≈ 长在荒凉的路边，孤零零地开着，没有人照管欣赏 | 驿外断桥边，寂寞开无主 | 无主，没有人照管、欣赏
- 长在热闹的花园里，许多人来看它、夸它，开得很快乐 ~opposite
- 梅花长在桥上 ~literal
?1 “已是黄昏独自愁，更著风和雨”中的“更”字有什么作用？ | What does 更 do?
≈ 写出梅花在孤独发愁之外，又遭受风雨的打击，处境更难 | 已是黄昏独自愁，更著风和雨 | 著，同“着”，遭受
- 说明风雨比黄昏更美，梅花在风雨里开得最好 ~opposite
- 表示时间更晚了 ~sense
?1 “一任群芳妒”的意思是什么？ | What does 一任群芳妒 mean?
≈ 完全听凭百花去嫉妒 | 一任群芳妒
% 注释说“一任”是完全听凭，“群芳”是百花。梅花本来无意和百花争春，百花却嫉妒它；梅花不去理会，随它们去嫉妒。这里写出梅花不争、也不在乎的态度。 | 一任 is let entirely; 群芳 the flowers. The plum does not compete, yet is envied; it pays no heed. The line shows a flower that neither strives nor cares.
- 一个人去和所有的花比美 ~literal
- 梅花嫉妒百花开得比自己早、比自己香，心里很不服气 ~who
?2 “零落成泥碾作尘，只有香如故”表现了梅花怎样的品格？ | What character do the last lines give the plum?
≈ 即使凋落被碾成灰尘，香气依旧，始终不改本色 | 零落成泥碾作尘 | 只有香如故
- 梅花落了以后就什么也没有了，又可怜又没用 ~opposite
- 梅花的颜色很好看 ~unsaid
?2 “无意苦争春”说明梅花怎样对待百花？ | How does the plum treat the other flowers?
≈ 不想和百花去争春天的风光 | 无意苦争春 | 一任群芳妒
- 一心要和百花比个高低，非要在春天里开得最早、最好、最美 ~opposite
- 梅花喜欢百花 ~unsaid
?2 这首词借梅花表达了作者怎样的情怀？ | What does the poet express through the plum?
≈ 身处困境、受人排挤，也要坚守自己的品格 | 寂寞开无主 | 一任群芳妒 | 只有香如故
- 作者喜欢在黄昏的时候到桥边去看梅花，觉得梅花很好看 ~face
- 盼望春天快点来 ~nomood

# 望岳（唐·杜甫）
岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。
注：这首诗写的是泰山，诗人年轻时在山下远望泰山。齐鲁，古代两个国家，在泰山的北面和南面。造化，大自然。钟，聚集。阴阳，山的北面和南面。曾，同“层”。“决眦”一句，是说睁大眼睛看飞回山林的鸟。会当，一定要。凌，登上。
?1 “齐鲁青未了”写出了泰山的什么特点？ | What does 齐鲁青未了 show of the mountain?
≈ 山很大，在齐鲁两地都能望见它青色的山影，没有尽头 | 齐鲁青未了 | 齐鲁，古代两个国家，在泰山的北面和南面
- 泰山的山顶是青色的石头，太阳一照，就闪出青色的光 ~literal
- 齐国和鲁国打仗 ~unsaid
?1 “阴阳割昏晓”的意思是什么？ | What does 阴阳割昏晓 mean?
≈ 山的北面和南面明暗不同，像被分成了黄昏和早晨 | 阴阳割昏晓 | 阴阳，山的北面和南面
- 天一会儿阴一会儿晴，从早到晚变来变去 ~sense
- 有人把山割开 ~literal
?1 “会当凌绝顶，一览众山小”一句中的“会当”是什么意思？ | What does 会当 mean?
≈ 一定要 | 会当凌绝顶
% 诗人在山下望着泰山，说将来“会当凌绝顶”，一定要登上最高的山顶，去看群山都变小的样子。这里说的是一定要做到的决心，不是问会不会。 | Below the mountain he says he will surely climb the summit and see all peaks small: a resolve, not a question of whether.
- 会不会 ~sense
- 开会 ~sense
?2 诗人是在什么地方写泰山的？ | From where does the poet see the mountain?
≈ 在山下远望 | 会当凌绝顶
% 最后两句说“会当凌绝顶”，将来一定要登上山顶，可见诗人这时还没有登上去。前面写的齐鲁青色、阴阳昏晓，都是从远处望去看到的泰山。 | 会当凌绝顶 says he will one day climb the top, so he is not yet there; the green over Qi and Lu and the light and shade are the mountain seen from afar.
- 已经站在泰山最高的山顶上，往下看着周围一座座小山 ~imagined
- 在家里看画 ~unsaid
?2 “荡胸生曾云，决眦入归鸟”写了什么？ | What do these lines describe?
≈ 层层云气让心胸激荡，睁大眼睛看飞回山林的鸟 | 荡胸生曾云，决眦入归鸟 | 曾，同“层”
- 诗人胸口很闷，看见天上的鸟都飞走了，心里很难过 ~nomood
- 诗人在山上捉鸟 ~literal
?2 最后两句表达了诗人怎样的志向？ | What ambition is in the last lines?
≈ 不怕困难、敢于登上顶峰的雄心 | 会当凌绝顶 | 一览众山小
- 诗人觉得别的山都很小，不值得一看，只有泰山才值得去 ~misread
- 想在山顶住下来 ~unsaid

# 野望（唐·王绩）
东皋薄暮望，徙倚欲何依。
树树皆秋色，山山唯落晖。
牧人驱犊返，猎马带禽归。
相顾无相识，长歌怀采薇。
注：开头一句说诗人傍晚在家乡的东边高地上远望。薄暮，傍晚。徙倚，走来走去。牧人赶着小牛回家。采薇，古代有两个人不愿做官，隐居在山中采野菜吃，这里指想过隐居的生活。
?1 “徙倚欲何依”写出了诗人怎样的心情？ | What mood is in 徙倚欲何依?
≈ 走来走去，不知道依靠什么，心里孤独迷茫 | 徙倚欲何依 | 徙倚，走来走去
- 诗人找不到可以靠着休息的地方，走得很累，想坐下来 ~literal
- 心情愉快 ~opposite
?1 “树树皆秋色，山山唯落晖”描写了怎样的景色？ | What scene do these lines paint?
≈ 每棵树都是秋天的颜色，每座山都只有落日的余光 | 树树皆秋色，山山唯落晖
% “树树”是每一棵树，“山山”是每一座山。树都染上了秋色，山上只剩落日的余光，一片萧条安静的傍晚景色，和诗人的孤独心情相合。 | 树树 is every tree, 山山 every hill. Every tree in autumn color, every hill only the last light: a bare, quiet dusk that matches his loneliness.
- 春天的山上开满了花，树木绿油油的，到处都是鸟叫声 ~opposite
- 只有一棵树 ~literal
?1 “牧人驱犊返，猎马带禽归”中的人们在做什么？ | What are the people doing?
= 牧人赶着小牛回家，打猎的人带着猎物回来 | 牧人驱犊返，猎马带禽归 | 牧人赶着小牛回家
- 牧人和打猎的人一起出门，要到山里去 ~opposite
- 牧人卖牛 ~unsaid
?2 “相顾无相识”说明了什么？ | What does 相顾无相识 show?
≈ 周围的人虽然都回家了，却没有一个是诗人的知心朋友 | 相顾无相识 | 长歌怀采薇
- 诗人刚刚搬到这里，什么人也不认识，想去和牧人交朋友 ~unsaid
- 牧人不认识路 ~who
?2 “长歌怀采薇”表达了诗人怎样的想法？ | What does 长歌怀采薇 express?
≈ 想念古代隐居的人，也想过隐居的生活 | 长歌怀采薇 | 这里指想过隐居的生活
- 想到山上去采野菜，回家做一顿好吃的晚饭 ~literal
- 喜欢唱歌 ~onepart
?2 这首诗的感情基调是怎样的？ | What is the poem's emotional tone?
≈ 孤独、苦闷 | 徙倚欲何依 | 相顾无相识
- 欢快、热闹，诗人看到秋天丰收的景象，心里很高兴 ~nomood
- 愤怒 ~nomood

# 渔家傲·秋思（宋·范仲淹）
塞下秋来风景异，衡阳雁去无留意。四面边声连角起，千嶂里，长烟落日孤城闭。
浊酒一杯家万里，燕然未勒归无计。羌管悠悠霜满地，人不寐，将军白发征夫泪。
注：渔家傲，词牌名。范仲淹当时在西北边地带兵守边。塞下，边境上。衡阳雁去，传说大雁飞到衡阳就不再往南飞。边声，边地特有的声音。角，军中吹的号角。千嶂，一座座像屏障一样的山。燕然未勒，还没有打败敌人、立下战功。羌管，一种笛子。人不寐，人睡不着。征夫，守边的士兵。
?1 “衡阳雁去无留意”写出了什么？ | What does this line show?
≈ 边地秋天荒凉，连大雁都毫不留恋地往南飞走了 | 衡阳雁去无留意 | 塞下秋来风景异
- 大雁很喜欢衡阳，所以飞到那里去住下，再也不回来了 ~misread
- 衡阳有很多大雁 ~detail
?1 “长烟落日孤城闭”描写了怎样的景象？ | What scene does this line paint?
≈ 落日下烟雾缭绕，一座孤城早早地关上了城门 | 长烟落日孤城闭 | 千嶂里
- 城里的人们点起了炊烟，在落日下高高兴兴地做晚饭 ~nomood
- 城门大开 ~opposite
?1 “浊酒一杯家万里”中“一杯”和“万里”放在一起，有什么效果？ | What do 一杯 and 万里 do together?
≈ 一杯酒消不了离家万里的思念，写出思乡之情的深 | 浊酒一杯家万里
% “一杯”很少，“万里”很远。守边的人借一杯浊酒想解愁，可家在万里之外，这一点酒怎么消得了这么深的思念？少和多放在一起，思乡的情就显得更重了。 | One cup is little, ten thousand li far. A cup of rough wine against a home so distant cannot ease the longing; the small set beside the vast makes the homesickness heavier.
- 说明边地的酒很好喝，一杯酒就能让人醉上很久 ~unsaid
- 说明家里很穷 ~unsaid
?2 “燕然未勒归无计”说明守边的人为什么不能回家？ | Why can the soldiers not go home?
≈ 还没有打败敌人、立下战功，没有办法回去 | 燕然未勒归无计 | 燕然未勒，还没有打败敌人、立下战功
- 回家的路太远了，又下了霜，路上不好走 ~unsaid
- 他们不想回家 ~opposite
?2 “将军白发征夫泪”写出了什么？ | What does the last line show?
≈ 将军和士兵都因长期守边、思念家乡而愁苦 | 人不寐 | 将军白发征夫泪
- 将军年纪很大了，头发都白了，士兵们为他难过得流下了眼泪 ~misread
- 士兵在打仗时受伤了 ~unsaid
?2 这首词表达了怎样的感情？ | What feelings does the poem carry?
≈ 守边将士的思乡之情和不能立功回家的忧愁 | 浊酒一杯家万里 | 燕然未勒归无计 | 将军白发征夫泪
- 对边地秋天独特风景的喜爱和赞美 ~onepart
- 对敌人的害怕 ~nomood

# 南乡子·登京口北固亭有怀（宋·辛弃疾）
何处望神州？满眼风光北固楼。千古兴亡多少事？悠悠。不尽长江滚滚流。
年少万兜鍪，坐断东南战未休。天下英雄谁敌手？曹刘。生子当如孙仲谋。
注：南乡子，词牌名。辛弃疾当时在京口做官，北方的土地被金兵占领了很多年。神州，指中原。万兜鍪，指千军万马。坐断，占据。曹刘，曹操和刘备。孙仲谋，孙权，三国时吴国的君主，年纪很轻就守住了东南。
?1 “千古兴亡多少事？悠悠”一句是什么语气？ | In what mood is this line?
≈ 自问自答，感叹历史上的兴亡变化太多太久 | 千古兴亡多少事？悠悠 | 不尽长江滚滚流
- 诗人真的不知道历史上发生了多少事，在请教别人 ~face
- 很高兴 ~nomood
?1 “不尽长江滚滚流”这一句有什么作用？ | What does this line do?
≈ 用长江不停地流比历史不断地变化，写出作者的感慨 | 千古兴亡多少事 | 不尽长江滚滚流
- 只是写长江的水很多、流得很急，跟前面说的事没有一点关系 ~nolikening
- 说明作者在江上坐船 ~unsaid
?1 “天下英雄谁敌手？曹刘”的意思是什么？ | What does this line mean?
≈ 天下的英雄谁能和孙权相比？只有曹操和刘备 | 天下英雄谁敌手？曹刘 | 曹刘，曹操和刘备
- 天下的英雄都打不过曹操和刘备两个人 ~who
- 曹刘是一个人 ~literal
?2 作者为什么称赞孙权？ | Why does the poet praise Sun Quan?
≈ 孙权年纪很轻就带兵占据东南，和曹操刘备对抗 | 年少万兜鍪，坐断东南战未休 | 年纪很轻就守住了东南
- 孙权是作者的老朋友，两个人一起在京口做过官 ~unsaid
- 孙权很会写词 ~unsaid
?2 作者是在什么地方远望的？ | Where does the poet look out from?
= 北固楼上 | 满眼风光北固楼
- 长江上的一条小船里，一边划船一边看两岸的风光 ~unsaid
- 京口的城门外 ~detail
?2 “生子当如孙仲谋”表达了作者怎样的感情？ | What feeling is in the last line?
≈ 盼望有孙权那样的英雄出来，收复北方 | 生子当如孙仲谋 | 何处望神州 | 北方的土地被金兵占领了很多年
- 作者想要一个儿子，给儿子取名叫孙仲谋 ~literal
- 作者很羡慕孙权的家 ~face

# 赤壁（唐·杜牧）
折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
注：三国时，孙权、刘备的军队在赤壁用火攻打败了曹操。折戟，断了的兵器。前朝，指三国时代。周郎，周瑜，吴国的将领。铜雀，曹操建的一座台。二乔，吴国的两位美女，大乔和小乔。
?1 “折戟沉沙铁未销”写的是什么？ | What does the first line describe?
≈ 一支断了的兵器埋在沙里，铁还没有锈烂 | 折戟沉沙铁未销 | 折戟，断了的兵器
- 有人在沙滩上打铁，做了一支新的兵器 ~opposite
- 一块铁沉到了江底 ~literal
?1 “自将磨洗认前朝”的意思是什么？ | What does this line mean?
≈ 自己把它磨光洗净，认出是三国时代的东西 | 自将磨洗认前朝 | 前朝，指三国时代
- 诗人自己去打磨兵器，准备去打仗 ~unsaid
- 诗人认识前朝的人 ~literal
?1 “东风不与周郎便”中的“东风”指什么？ | What is the east wind here?
≈ 帮助周瑜火攻曹军的风 | 东风不与周郎便
% 赤壁之战中，吴军用火攻打败了曹军，火要靠风才能烧到对面。诗句说“东风不与周郎便”，假如东风不给周瑜方便，可见这东风就是帮周瑜放火的风。 | At Red Cliff fire won the day, and fire needs wind to cross. Had the east wind not favored Zhou Yu, the line says; so it is the wind that carried his fire.
- 春天从东边吹来的暖风，让铜雀台的春天来得更早 ~sense
- 一个人的名字 ~literal
?2 诗人是由什么想到赤壁之战的？ | What makes the poet think of the battle?
= 一支埋在沙里的断戟 | 折戟沉沙铁未销
- 诗人读了一本三国的历史书 ~unsaid
- 看到了铜雀台 ~imagined
?2 “铜雀春深锁二乔”是在假设什么？ | What does the last line suppose?
≈ 如果没有东风，吴国就会打败，二乔会被曹操关进铜雀台 | 东风不与周郎便 | 铜雀春深锁二乔
- 说的是二乔真的被关在铜雀台里，过着孤单的日子 ~imagined
- 二乔住在铜雀台 ~literal
?2 这首诗表达了诗人怎样的看法？ | What view does the poet give?
≈ 赤壁之战的胜利有偶然的机会，靠了东风的帮助 | 东风不与周郎便
% 诗人说，如果东风不给周瑜方便，结局就会完全不同。这是说周瑜的胜利有一部分靠的是运气，并不全是本领。诗人借历史说出了自己的看法。 | Had the east wind not favored Zhou Yu, all would differ: his victory owed part to luck, not skill alone. The poet speaks his view through history.
- 诗人认为周瑜是天下最会打仗的人，什么条件都不需要 ~opposite
- 诗人想去铜雀台 ~unsaid

# 题破山寺后禅院（唐·常建）
清晨入古寺，初日照高林。
竹径通幽处，禅房花木深。
山光悦鸟性，潭影空人心。
万籁此俱寂，但余钟磬音。
注：破山寺，在今天的江苏。禅房，和尚住的房子。悦，使……高兴。空人心，使人心里一片清静。万籁，各种声音。俱，都。但余，只留下。钟磬音，寺里敲钟和敲击乐器的声音。
?1 “竹径通幽处，禅房花木深”描写了怎样的景色？ | What scene do these lines paint?
≈ 竹林中的小路通向幽静的地方，禅房掩映在茂密的花木里 | 竹径通幽处，禅房花木深
% 小路两边是竹子，弯弯曲曲通到幽静深处；和尚住的禅房藏在花草树木中间。“通”和“深”写出寺院深而静，越走越安静。 | A path lined with bamboo winds into quiet depth; the monks' rooms lie hidden in flowering trees. 通 and 深 make the temple deep and still.
- 竹子长得很高，把路都挡住了，人进不去 ~opposite
- 禅房在山顶上 ~unsaid
?1 “山光悦鸟性”中的“悦”是什么意思？ | What does 悦 mean here?
≈ 使……高兴 | 山光悦鸟性
% “山光悦鸟性”和下一句“潭影空人心”结构一样：山光使鸟儿欢快，潭影使人心清静。“悦”在这里是让鸟高兴，不只是说高兴的样子。 | The line pairs with 潭影空人心: the light makes the birds glad as the pool makes the mind still. 悦 is to gladden, not merely glad.
- 喜悦的样子 ~sense
- 讨厌 ~opposite
?1 “万籁此俱寂，但余钟磬音”写出了寺院怎样的特点？ | What do these lines show of the temple?
≈ 各种声音都静下来，只有钟磬声，更显出寺院的安静 | 万籁此俱寂，但余钟磬音 | 万籁，各种声音
- 寺院里钟声一直不停，响得很吵，让人听了心烦 ~nomood
- 寺院里没有人 ~unsaid
?2 诗人是什么时候来到寺院的？ | When does the poet arrive?
= 清晨 | 清晨入古寺
- 傍晚太阳快要落山的时候 ~detail
- 半夜 ~detail
?2 “潭影空人心”说明了什么？ | What does 潭影空人心 show?
≈ 清澈的潭水倒影让人心里一片清静 | 潭影空人心 | 空人心，使人心里一片清静
- 潭水很深，人看了心里害怕，觉得空落落的，很难过 ~nomood
- 人掉进了潭里 ~literal
?2 这首诗表达了诗人怎样的感情？ | What feeling does the poem carry?
≈ 对寺院幽静景色的喜爱，以及心中的宁静 | 竹径通幽处 | 潭影空人心 | 万籁此俱寂
- 对寺院里敲钟的和尚的同情，觉得他们每天都很辛苦 ~unsaid
- 对家乡的思念 ~nomood

# 秋词（唐·刘禹锡）
自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
注：刘禹锡当时被贬到外地做官。寂寥，冷落、孤单。春朝，春天。排云，推开云层。碧霄，蓝天。
?1 “自古逢秋悲寂寥”说的是什么？ | What does the first line say?
≈ 自古以来，人们一到秋天就感到悲伤冷落 | 自古逢秋悲寂寥 | 寂寥，冷落、孤单
- 诗人自己一到秋天就很难过，觉得秋天最冷清 ~who
- 秋天很热闹 ~opposite
?1 “我言秋日胜春朝”和第一句是什么关系？ | How does the second line stand to the first?
≈ 用自己的看法和古人的看法相反，说秋天比春天好 | 自古逢秋悲寂寥 | 我言秋日胜春朝
- 两句意思一样，都在说秋天让人伤心，春天才是最好的时候 ~nocompare
- 第二句写春天的景色 ~sense
?1 “晴空一鹤排云上”描写了怎样的画面？ | What picture does this line paint?
≈ 晴朗的天空中，一只鹤推开云层高高地飞上去 | 晴空一鹤排云上 | 排云，推开云层
- 天空中有很多鹤排成一队飞过 ~literal
- 鹤从云上落下来 ~opposite
?2 诗中的鹤是怎样飞的？ | How does the crane fly?
= 在晴空中推开云层往上飞 | 晴空一鹤排云上
- 在阴天里低低地贴着江面飞，一会儿就落到了沙滩上 ~opposite
- 跟着鹤群飞 ~literal
?2 “便引诗情到碧霄”表达了什么？ | What does the last line express?
≈ 看到鹤高飞，诗人的诗兴也跟着飞上蓝天 | 晴空一鹤排云上 | 便引诗情到碧霄
- 诗人想骑着鹤飞到天上去，再也不回来 ~imagined
- 诗人在写云 ~onepart
?2 这首诗表现了诗人怎样的精神？ | What spirit does the poem show?
≈ 身处逆境也乐观向上，不随大家悲秋 | 我言秋日胜春朝 | 刘禹锡当时被贬到外地做官
- 诗人很怕冷，所以只喜欢秋天，不喜欢别的季节 ~unsaid
- 悲伤 ~opposite

# 竹枝词（唐·刘禹锡）
杨柳青青江水平，闻郎江上唱歌声。
东边日出西边雨，道是无晴却有晴。
注：竹枝词，是根据民歌改写的一种诗。郎，女子对心上人的称呼。晴，和“情”同音。
?1 “杨柳青青江水平”描写了怎样的景色？ | What scene does the first line paint?
= 江边杨柳青青，江水平静 | 杨柳青青江水平
- 秋天的杨柳叶子都黄了，江上的风浪很大 ~opposite
- 杨柳长在水里 ~literal
?1 “闻郎江上唱歌声”中的“郎”指谁？ | Who is 郎?
≈ 女子的心上人 | 闻郎江上唱歌声 | 郎，女子对心上人的称呼
- 女子的哥哥，从江上划船回来 ~who
- 一个姓郎的人 ~literal
?1 “东边日出西边雨”写的是怎样的天气？ | What weather does this line describe?
= 东边出太阳，西边在下雨 | 东边日出西边雨
- 早上出太阳，晚上下大雨 ~sense
- 一直下雨 ~detail
?2 “道是无晴却有晴”中的“晴”还有什么意思？ | What else does 晴 mean here?
≈ 和“情”同音，暗指感情 | 道是无晴却有晴 | 晴，和“情”同音
- 只是说天气晴不晴，没有别的意思 ~literal
- 指太阳出来 ~onepart
?2 女子听到歌声时心里怎样？ | What does the girl feel on hearing the song?
≈ 猜不透对方的心意，又希望他对自己有情 | 闻郎江上唱歌声 | 道是无晴却有晴
- 她很讨厌这个人唱歌，觉得太吵了，想让他别唱 ~opposite
- 她在担心下雨 ~face
?2 结合注释，竹枝词是一种什么样的诗？ | Given the note, what kind of poem is a 竹枝词?
= 根据民歌改写的诗 | 竹枝词，是根据民歌改写的一种诗
- 专门写竹子的诗 ~literal
- 古代皇帝写的诗 ~unsaid
`;
