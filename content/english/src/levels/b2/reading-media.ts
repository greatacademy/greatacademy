// The reading unit of the B2 theme Media and Persuasion: how news and information are made and spread, and why we believe them.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "b2-words-journalism",
  "b2-words-persuasion",
  "b2-words-advertising",
  "b2-words-information",
  "b2-words-reporting-verbs",
  "b2-words-online-media",
  "b2-words-logic",
  "b2-words-tone",
  "b2-words-film-and-tv",
  "b2-words-public-opinion",
  "b2-words-linking-3",
  "reporting-verbs",
  "participial-phrases",
]);

/** readingMedia is the reading unit of the theme Media and Persuasion. */
export const readingMedia: ReadingUnitDef = {
  id: "b2-reading-media",
  title: t("Media and Persuasion", "媒体与说服"),
  passages: [
    passage({
      id: "b2-media-how-a-rumor-spreads-online",
      title: ["How a Rumor Spreads Online", "谣言如何在网上传播"],
      body: `On a Sunday evening, a short message was shared on a popular social media platform. It claimed that someone had put poison in the water of a large city and that nobody should drink it until the next day. The message had no source and no name, but it looked official, and it was written in a calm, serious way. In less than an hour, it had been shared ten thousand times. By midnight, the shops of the city had sold every bottle of water they had.

The message was a hoax. The water was completely safe, and the water company of the city said so on its website the same evening. Yet the truth spread far more slowly than the rumor. Many people who had shared the message never saw the answer, and some who did see it refused to believe it.

Scientists who study misinformation say that this is common. In one famous study, they followed thousands of stories on a social media platform over several years. They found that false stories got to more people, and got to them faster, than true ones. Notably, it was not computer programs that spread them most, but ordinary people.

Why does this happen? One reason is emotion. A false story is usually more shocking than a true one, and surprise, fear and anger are what make people press the share button. Another reason is speed. Checking a fact takes time, while sharing it takes a second. Most people who share a rumor are not trying to lie to anyone. Instead, they believe they are protecting their friends.

The algorithms of social media make the problem worse. They are designed to increase engagement, so a message that many people respond to is shown to even more people. A rumor that makes people afraid therefore spreads to more and more people, while a careful answer does not.

What can be done? Some platforms now add a note to messages that have been fact-checked and found to be false, and others make people read an article before sharing it. These changes help, admittedly only a little. Scientists urge each of us to do something simpler: before sharing anything that makes us angry or afraid, wait a moment and ask where it came from. Inevitably, a few rumors will still spread, but each moment of thought makes the next one a little weaker.`,
      grammar: ["reporting-verbs"],
      questions: [
        [
          ["What happened to the answer from the water company?", "自来水公司的更正后来怎样了？"],
          ["It spread much more slowly than the rumor", "它传播得比谣言慢得多"],
          [
            ["It was removed from the website by midnight", "到午夜时它被从网站上删除了"],
            ["It made the shops sell even more water", "它使商店卖出了更多的水"],
          ],
          [
            '"Yet the truth spread far more slowly than the rumor." Many people who shared the message never saw the answer.',
            "更正传播得比谣言慢得多，许多转发过警告的人从未看到它。",
          ],
        ],
        [
          ["According to the study, who spread false stories the most?", "根据这项研究，谁传播虚假故事最多？"],
          ["Ordinary people", "普通人"],
          [
            ["Computer programs", "计算机程序"],
            ["Journalists who wanted more readers", "想要更多读者的记者"],
          ],
          [
            '"It was not computer programs that spread them most, but ordinary people."',
            "传播虚假故事最多的不是计算机程序，而是普通用户。",
          ],
        ],
        [
          ["Why do algorithms make the problem worse?", "为什么算法会让问题更严重？"],
          ["They show messages that people respond to strongly to even more people", "它们把引起强烈反应的消息推送给更多人"],
          [
            ["They remove corrections that fact-checkers have written", "它们会删除事实核查员写的更正"],
            ["They are designed to spread false stories on purpose", "它们本来就是为了故意传播假消息而设计的"],
          ],
          [
            "Algorithms are designed to increase engagement, so a message that many people respond to is shown to even more people, and a frightening rumor spreads further.",
            "算法的目的是提高参与度，引起很多反应的帖子会推送给更多人，于是吓人的谣言反而得到了奖励。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-photo-that-fooled-the-world",
      title: ["The Photo That Fooled the World", "骗过全世界的照片"],
      body: `In the hours after a great storm hit the coast of a large country, a dramatic photo went viral. It showed a shark swimming along a highway between cars that were almost under the brown water. Millions of people shared it. Several television channels showed it, and one famous commentator called it "the picture of the year".

The shark was not real. Someone had taken a real photo of a road under water and added a shark from an old magazine picture, using ordinary software. It took a team of experts less than a day to fact-check it and find the original pictures. Yet for many people, the truth came too late. The same photo, they discovered, had been shared after earlier storms in other countries as well.

Fake pictures are nothing new. Long before computers, governments cut people out of official photos when they fell out of favor, and artists put pictures together in a dark room. What has changed is how easy it has become. Today, a teenager with a phone can create in minutes what once required an expert and a week of work. With the newest tools, a computer can even produce a realistic photo of an event that never happened at all.

Why do people believe such pictures? Scientists point to several reasons. A photo seems more credible than words, because we assume that a camera just records what is there. Moreover, a dramatic picture confirms what we already feel during a disaster: that the situation is terrible. And very few of us stop to look carefully. Examined carefully, the shark photo had clear mistakes, notably a light on the animal that was different from the light on the water.

Experts recommend a few simple habits. First, ask where a picture was first shared, and who took it. Second, search for the picture online, since an older copy often reveals that it has been changed. Third, be particularly skeptical of a photo that seems too beautiful, too shocking or too useful for one side of an argument.

Admittedly, no single habit will protect us completely. However, the story of the shark suggests a useful rule: the more a picture makes us want to share it at once, the more reason there is to wait.`,
      grammar: ["participial-phrases"],
      questions: [
        [
          ["How was the photo of the shark made?", "鲨鱼照片是怎样制作出来的？"],
          ["A shark from an old picture was added to a real photo of a flood", "把旧图片中的鲨鱼加到一张真实的洪水照片上"],
          [
            ["A journalist took it from a boat during the storm", "一名记者在暴风雨中从船上拍的"],
            ["A computer created the whole scene from nothing", "计算机凭空生成了整个画面"],
          ],
          [
            'Someone "had taken a real photo of a road under water and added a shark from an old magazine picture, using ordinary software."',
            "有人拿一张被淹道路的真实照片，用普通软件加上了一张旧杂志图片里的鲨鱼。",
          ],
        ],
        [
          ["What, according to the passage, has changed about fake images?", "根据文章，伪造图片有什么变化？"],
          ["It has become much easier to make them", "制作它们变得容易多了"],
          [
            ["Governments have started to make them", "政府开始制作这类图片"],
            ["People have stopped believing photos", "人们不再相信照片了"],
          ],
          [
            '"Fake pictures are nothing new... What has changed is how easy it has become."',
            "伪造图片并不新鲜，改变的是制作它们变得多么容易。",
          ],
        ],
        [
          ["Which piece of advice do fact-checkers give?", "事实核查员给出了哪一条建议？"],
          ["Search for the picture online to find older copies", "在网上搜索这张图片，找出更早的版本"],
          [
            ["Trust a photo if a television channel has shown it", "如果电视台播过某张照片，就可以相信它"],
            ["Share a photo quickly so that experts can check it", "尽快转发照片，好让专家来核查"],
          ],
          [
            '"Search for the picture online, since an older copy often reveals that it has been changed." Television channels showed the fake photo too.',
            "在网上搜索图片，旧版本常常能揭示图片被改过；电视台也播过这张假照片。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-inside-an-investigative-newsroom",
      title: ["Inside an Investigative Newsroom", "走进调查新闻编辑部"],
      body: `Most news is written in a day. An investigative story can take a year. A team of reporters at a national newspaper, for example, once spent fourteen months on a single story about a company that was selling dangerous medicine to hospitals. By the time it was published, they had read more than forty thousand pages of documents and talked to over two hundred people.

The story began with a phone call. A nurse at a small hospital told one of the reporters that several patients had become ill after receiving the same medicine. She could not prove anything, she said, but she was sure that something was wrong. Most calls of this kind lead to nothing. This one, however, led to another nurse in another city, and then to a third.

Gradually, the team found more evidence. A man who had once worked for the company agreed to speak to them, on condition that his name would not be printed. He alleged that managers had known about the problem for two years and had hidden it. A journalist cannot just quote such a claim, though. Every fact must be confirmed by at least two independent sources, and documents are best of all. For months, the reporters searched for those documents, until a second employee finally disclosed private emails that showed exactly what the managers had known.

Before publishing, the newspaper did something that surprises many people: it sent the company a long list of everything the story would say, and gave it a week to respond. This is a simple rule of fair reporting. The company denied everything and said that it would take the newspaper to court. The editors read every line of the story again with their lawyers. Then they published it.

The effect was sudden. The government ordered the hospitals to stop using the medicine, and two managers were later charged. The reporters won a national prize. Yet the editor of the team insists that the prize is not the point. "Investigative work is expensive and slow," she remarked in an interview. "Most of our work never becomes a story at all. But without it, nobody would ever have known."

As newspapers lose money, investigative teams are often the first to be cut. That, arguably, is the greatest risk of all: not that news is false, but that some of the most important stories are never written.`,
      grammar: ["reporting-verbs"],
      questions: [
        [
          ["How did the investigation begin?", "这项调查是怎样开始的？"],
          ["A nurse called one of the reporters", "一名护士给其中一位记者打了电话"],
          [
            ["The company sent the newspaper some documents", "公司给报社寄来了一些文件"],
            ["Two managers were charged by the police", "两名经理被警方起诉"],
          ],
          [
            '"The story began with a phone call. A nurse at a small hospital told one of the reporters that several patients had become ill."',
            "故事始于一通电话：一家小医院的护士告诉记者，有几位病人用药后病倒了。",
          ],
        ],
        [
          ["Why could the reporters not simply quote the former employee?", "为什么记者不能直接引用那位前员工的话？"],
          ["Every fact had to be confirmed by two independent sources", "每个事实都必须由两个独立来源证实"],
          [
            ["He asked them not to use anything he said", "他要求他们不要使用他说的任何话"],
            ["The company had paid him to tell lies", "公司花钱让他撒谎"],
          ],
          [
            '"A journalist cannot just quote such a claim, though. Every fact must be confirmed by at least two independent sources."',
            "记者不能直接引用这样的说法，每个事实都必须由至少两个独立来源证实。",
          ],
        ],
        [
          ["What does the editor think is most important?", "那位编辑认为最重要的是什么？"],
          ["That the story could be known at all", "让这件事能够为人所知"],
          [
            ["That the team won a national prize", "团队赢得了全国性的奖项"],
            ["That investigative work becomes cheaper and faster", "调查工作变得更便宜、更快"],
          ],
          [
            'She insists "the prize is not the point": without this kind of work, "nobody would ever have known."',
            "她坚持说奖项不是重点；没有这样的工作，就没有人会知道真相。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-why-we-believe-what-we-already-think",
      title: ["Why We Believe What We Already Think", "我们为何相信自己早已认定的事"],
      body: `In a famous experiment, scientists brought together a group of students, half of whom supported a certain law and half of whom opposed it. They gave every student the same two studies to read. One study seemed to support the law; the other seemed to show that it did not work. Following logic, the evidence should have made both groups less certain. Instead, the opposite happened. Each group judged the study that agreed with it to be well designed and found serious problems in the other. By the end, both groups were more convinced of their original opinion than before.

Scientists call this "confirmation bias": we notice, accept and remember information that confirms what we already believe, while we pay no attention to information that contradicts it, or doubt it. It affects everyone, from scientists to judges and journalists, and it is particularly strong when a belief is part of who we are.

Why should the brain work like this? One explanation is that it saves effort. Asking questions about every belief would take a lot of energy, so the brain sees an idea it knows as safe and a new one as a possible threat. Another explanation is social. For most of history, people needed to agree with their group to stay alive. Changing an opinion could mean losing friends, and the brain seems to respond to a challenge to our beliefs almost as if it were a physical threat.

Online media can make the bias stronger. If we mostly follow people who share our views, and algorithms mostly show us content we like, we may almost never meet a serious counterargument. When we do, it is often expressed in a sarcastic or angry way, which only makes us want to protect our view.

Can we avoid it? Completely, probably not. However, scientists have found some strategies that help. One is to ask ourselves what evidence would change our opinion; if the answer is "nothing", our view may not rest on evidence at all. Another is to state the argument of the other side in its strongest form before rejecting it. A third is just to be interested instead of certain.

Notably, people who have studied longer are not less biased. They are often just better at finding reasons for what they already think. Being clever, it seems, does not protect us. What helps is the modest habit of admitting that we might be wrong.`,
      grammar: ["participial-phrases"],
      glossed: ["confirmation"],
      questions: [
        [
          ["What happened to the students in the experiment?", "实验中的学生后来怎样了？"],
          ["Both groups became more sure of their first opinion", "两组都更坚信自己原来的观点"],
          [
            ["Both groups became less certain, as logic suggests", "正如逻辑所示，两组都变得不那么确定"],
            ["Most students changed their opinion of the law", "大多数学生改变了对这项法律的看法"],
          ],
          [
            '"By the end, both groups were more convinced of their original opinion than before." Logically, they should have become less certain.',
            "最后两组都比以前更坚信原来的观点，虽然按逻辑他们本应变得不那么确定。",
          ],
        ],
        [
          ["Which is a social explanation of confirmation bias?", "以下哪一项是对确认偏误的社会层面的解释？"],
          ["Agreeing with one's group once helped people survive", "与群体保持一致曾经有助于人类生存"],
          [
            ["Questioning every belief would take too much effort", "质疑每一个信念会耗费太多精力"],
            ["Scientists and judges are trained to ignore evidence", "科学家和法官被训练成忽视证据"],
          ],
          [
            '"Another explanation is social. For most of history, people needed to agree with their group to stay alive." Saving effort is the first, non-social explanation.',
            "社会层面的解释是：在人类历史的大部分时间里，与群体一致对生存至关重要；节省精力是另一种解释。",
          ],
        ],
        [
          ["What does the passage say about people who have studied longer?", "关于受教育时间更长的人，文章说了什么？"],
          ["They are often better at defending what they already believe", "他们往往更善于为自己已有的信念辩护"],
          [
            ["They rarely suffer from confirmation bias", "他们很少受确认偏误影响"],
            ["They change their opinions more easily than others", "他们比别人更容易改变观点"],
          ],
          [
            '"People who have studied longer are not less biased. They are often just better at finding reasons for what they already think."',
            "受教育程度高的人并不更少偏见，他们只是更善于为已有的想法找理由。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-influencers-and-the-law",
      title: ["Influencers and the Law", "网红与法律"],
      body: `A young woman with two million subscribers shares a video of her morning. She makes coffee, talks about her plans for the day and, almost in passing, mentions a new face cream that has "changed her life". Her followers trust her. Many of them buy the cream that week. What most of them do not know is that the company paid her several thousand dollars to say those words.

Is that wrong? In many countries, it is not only wrong but against the law. Laws on advertising have been in place for decades, and they rest on a simple principle: people have the right to know when someone is trying to sell them something. A commercial on television is clearly an advertisement. A friendly video from someone we feel we know is not, and that is exactly why it works so well.

As influencer marketing has grown into a huge industry, governments in many countries have begun to enforce these rules. Influencers must now state clearly when a video is sponsored, for example with a label at the start, not hidden between twenty hashtags at the end. In some places, they must also follow the same rules as any advertiser for the products they endorse: if a cream claims to make the skin look younger, there must be evidence that it does.

The results can be serious. In one example, a famous influencer had to pay a lot of money for promoting a diet product without saying that she had been paid. In another, a group of influencers was criticized for promoting a festival that turned out to be a disaster; a group of their followers alleged in court that they had been lied to. Several countries have gone even more and banned influencers from promoting certain products at all, such as gambling or surgery to change the face, particularly to young audiences.

Influencers themselves are divided. Some welcome the rules, arguing that being honest builds credibility and that their followers deserve the truth. Others say the rules are hard to understand and are different in each country, albeit for good reasons. People who criticize the rules, conversely, argue that the laws are still too weak and not enforced often enough.

For viewers, the lesson is simple. When someone we admire recommends a product, it is worth asking a question that advertising has always invited: who benefits if I believe this?`,
      grammar: ["reporting-verbs"],
      questions: [
        [
          ["What principle do the laws on advertising rest on?", "广告法以什么原则为基础？"],
          ["People should know when someone is trying to sell them something", "人们有权知道别人什么时候在向他们推销东西"],
          [
            ["Products must be cheaper online than in shops", "产品在网上必须比在商店便宜"],
            ["Only companies may advertise their own products", "只有公司本身才能为自己的产品做广告"],
          ],
          [
            'The laws "rest on a simple principle: people have the right to know when someone is trying to sell them something."',
            "这些法律基于一个简单的原则：人们有权知道有人在向他们推销。",
          ],
        ],
        [
          ["Why is a friendly video from an influencer so effective as advertising?", "为什么网红的亲切视频作为广告如此有效？"],
          ["Viewers do not see it as an advertisement", "观众不会把它看作广告"],
          [
            ["It is longer than a commercial on television", "它比电视广告更长"],
            ["It always contains many hashtags", "它总是带有很多话题标签"],
          ],
          [
            'A commercial is clearly an advertisement; "a friendly video from someone we feel we know is not, and that is exactly why it works so well."',
            "电视广告一看就是广告，而来自熟悉的人的视频看起来不像广告，这正是它有效的原因。",
          ],
        ],
        [
          ["What do critics of the current rules argue?", "批评现行规定的人认为什么？"],
          ["The rules are too weak and not enforced enough", "这些规定太宽松，执行得也不够"],
          [
            ["The rules are too strict for young influencers", "这些规定对年轻网红来说过于严格"],
            ["The rules should be the same in every country", "各国的规定应该完全一样"],
          ],
          [
            'Others "argue that the laws are still too weak and not enforced often enough." The point about different countries comes from influencers.',
            "批评者认为法律仍然太弱、执行太少；各国规定不同的说法来自网红自己。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-language-of-advertising",
      title: ["The Language of Advertising", "广告的语言"],
      body: `Advertisers have very little time. A billboard is seen for two or three seconds from a passing car; a commercial must catch our attention before we pick up the remote control. In that time, every word has to work hard, and over the years the language of advertising has developed some techniques that work very well.

The first is to keep things simple. Advertising slogans are short, use common words and often play with sound. A catchy slogan that repeats a sound is easier to remember, which is why jingles stay in our heads for years. Specifically, research shows that people judge a sentence with a repeated sound as more probably true than the same idea expressed without it.

The second technique is to choose words that sound strong but say little. Look carefully at some common claims: a product for the hair "helps reduce" hair loss, or a drink "can contribute to" good health. Words such as "helps", "can" and "up to" allow an advertiser to suggest a strong result without actually promising it. A product that is "up to fifty percent cheaper" may be fifty percent cheaper on only one thing.

Third, advertisers appeal to emotions more than to reason. A car is almost never sold by describing its motor. It is sold with pictures of adventure, family or the open road. Admittedly, an advertisement may have some facts in it, but they are usually there to support a feeling, not the other way around. The goal is for us to connect the product with something we already want.

A fourth technique is to suggest that everyone else has already decided. Slogans such as "the favorite of the nation" or "join millions of happy customers" exploit our habit of following others. Testimonials from ordinary people, or endorsement by famous ones, work in the same way.

These techniques are not against the law, and not all of them are lies. However, recognizing them helps us to think more clearly. The next time a slogan stays in your head, it is worth asking a few questions. What exactly is being promised? What is being implied but not stated? And would the product still seem so good if the music, the smiling faces and the clever words were taken away? Often, the answer reveals a great deal.`,
      grammar: ["participial-phrases"],

      questions: [
        [
          ["Why do advertisers use repeated sounds in slogans?", "广告商为什么在口号中使用重复的声音？"],
          ["They make a slogan easier to remember and seem more true", "它们让口号更好记，也显得更可信"],
          [
            ["They make an advertisement cheaper to produce", "它们能降低广告的制作成本"],
            ["The law requires slogans to be short", "法律要求口号必须简短"],
          ],
          [
            "A catchy slogan that repeats a sound is easier to remember, and people judge such a sentence as more probably true.",
            "重复某个声音的口号更容易记住，人们也会觉得这样的句子更可能是真的。",
          ],
        ],
        [
          ['What do words such as "helps" and "up to" allow an advertiser to do?', '"helps" 和 "up to" 这样的词让广告商可以做什么？'],
          ["Suggest a strong result without promising it", "暗示很好的效果而不做出承诺"],
          [
            ["Describe the product in a scientific way", "用科学的方式描述产品"],
            ["Show that the product is the cheapest", "证明产品是最便宜的"],
          ],
          [
            'These words "allow an advertiser to suggest a strong result without actually promising it."',
            "这些词让广告商能够暗示很强的效果，却并不真正做出承诺。",
          ],
        ],
        [
          ["What is the role of facts in most advertisements?", "在大多数广告中，事实起什么作用？"],
          ["They support a feeling", "它们用来支持一种情感"],
          [
            ["They replace emotional images", "它们取代了情感化的画面"],
            ["They describe the engine of a car", "它们描述汽车的发动机"],
          ],
          [
            'An advertisement may have some facts in it, "but they are usually there to support a feeling, not the other way around."',
            "广告里可能有一些事实，但它们通常是为情感服务的，而不是反过来。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-who-decides-what-we-see",
      title: ["Who Decides What We See?", "谁决定我们看到什么？"],
      body: `Fifty years ago, the answer to this question was quite simple. A small number of editors at newspapers and television channels decided which stories were important. Their decisions could be biased, and they were often criticized, but at least everyone knew who they were. Today, for billions of people, the news arrives through a screen, chosen not by an editor but by an algorithm.

An algorithm is essentially a list of instructions. The algorithms of social media platforms study what each person does: which messages they stop at, what they like, comment on and share, and how long they watch each video. From this, they predict what will keep that person on the platform for as long as possible, and show more of it. Two neighbors who open the same app may therefore see completely different worlds.

This has clear benefits. A person interested in gardens, chess or strange birds can easily find content and creators that a newspaper would never have reported on. Small voices can get to large audiences without the approval of anyone rich or important.

However, others point to serious problems. Because the algorithms reward engagement, they usually promote content that causes strong emotions, especially outrage. A calm, balanced report may just disappear. Moreover, people may end up in what is sometimes called a filter bubble, seeing only views they already agree with, while those who disagree see different facts. Some scientists argue that this has made public opinion more divided.

Others are less pessimistic. They point out that people have always chosen newspapers that agreed with their views, and that many people still meet many different opinions online. The evidence on the filter bubble, they say, is mixed.

What is not in doubt is the lack of transparency. Editors could be asked to explain their decisions; the rules of most algorithms are secret, and they change all the time. In response, some governments now require large platforms to explain in simple terms how their algorithms work and to let people choose a feed that is not personalized. Whether these rules are enough is not yet clear. Until then, it may help to remember, every time we scroll, that what we see is not just the world, but a picture of it chosen for us.`,
      grammar: ["participial-phrases"],
      glossed: ["bubble", "personalized", "scroll"],
      questions: [
        [
          ["What do the algorithms of social media sites try to predict?", "社交媒体网站的算法试图预测什么？"],
          ["What will keep a user on the site for as long as possible", "什么能让用户在网站上停留尽可能长的时间"],
          [
            ["Which stories are most important for society", "哪些新闻对社会最重要"],
            ["Which news is true and which is false", "哪些消息是真的，哪些是假的"],
          ],
          [
            'Algorithms "predict what will keep that person on the platform for as long as possible, and show more of it."',
            "算法预测什么能让用户在网站上停留得最久，并展示更多这类内容。",
          ],
        ],
        [
          ["Which is a benefit of algorithms, according to the passage?", "根据文章，以下哪项是算法的好处？"],
          ["Small voices can reach large audiences", "小人物的声音也能触达大量受众"],
          [
            ["Calm and balanced reports become more popular", "冷静平衡的报道变得更受欢迎"],
            ["Everyone sees the same important stories", "每个人都能看到同样的重要新闻"],
          ],
          [
            '"Small voices can get to large audiences without the approval of anyone rich or important." Calm reports, in fact, may disappear.',
            "小人物的声音无需权势人物认可就能触达大量受众；冷静的报道反而可能被淹没。",
          ],
        ],
        [
          ['What is "not in doubt", according to the writer?', '作者认为什么是"毫无疑问"的？'],
          ["Algorithms are much less transparent than editors were", "算法远不如过去的编辑透明"],
          [
            ["Filter bubbles have made public opinion more divided", "信息茧房让公众舆论更加分裂"],
            ["Governments now control the rules of algorithms", "政府现在掌控着算法的规则"],
          ],
          [
            '"What is not in doubt is the lack of transparency." The evidence on filter bubbles is described as "mixed".',
            '确定无疑的是缺乏透明度；关于信息茧房的证据则被描述为"有好有坏"。',
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-a-newspapers-last-edition",
      title: ["A Newspaper's Last Edition", "一份报纸的最后一期"],
      body: `For one hundred and twelve years, the newspaper of the town was printed every morning but Sunday. It reported on the council and football matches, births and deaths, fires and floods. At its best, forty years ago, it had a circulation of forty thousand and employed sixty people. On its last day, there were nine.

The decline had been slow at first and then very fast. As people moved online, they stopped paying for news they could read for free. Worse, the advertising that had paid for most of the newspaper moved to the internet too. Shops that once bought a full page now paid very little to find customers on social media. Year after year, the newspaper cut its pages, its staff and its coverage, until there was not much left to buy.

The editor, a woman who had started there as a young reporter, wrote the final editorial herself. She did not blame anyone. She thanked the people who had read it, the people who had delivered the paper in the rain for a century, and the reporters who had sat through thousands of hours of boring talk "so that you didn't have to". Then she asked a question: who would sit through them now?

It is a serious question. Scientists who have studied towns that lost their local newspaper have found worrying results. In such places, a smaller number of people stand for election, and not as many people vote. Public spending usually rises, in part because nobody is watching how money is spent. Social media does some of the work, but it almost never reports on a council meeting or checks the claims of a politics leader. Instead, rumours spread more easily, and people increasingly get their news from national channels that have little interest in their town.

There are some signs of hope. In several countries, journalists who lost their jobs have started small news websites, supported by subscribers, gifts or local charities. Some of them are doing well, albeit with much smaller teams. They cannot do everything the old newspapers did, but they make sure that someone is still asking questions.

On the last morning, the coffee shop of the town ordered fifty copies, as it always had. By nine o'clock, every one had been taken. Several customers said they would keep their copy. It was, one of them remarked, the first newspaper they had ever bought to keep instead of to read.`,
      grammar: ["reporting-verbs"],

      questions: [
        [
          ["Why did the newspaper lose its money?", "这家报纸为什么失去了收入？"],
          ["Readers and advertisers both moved to the internet", "读者和广告商都转向了互联网"],
          [
            ["The editor decided to stop selling advertising", "编辑决定不再出售广告"],
            ["The town stopped holding council meetings", "镇上不再召开议会会议"],
          ],
          [
            "Readers stopped paying for news they could read for free, and the advertising that paid for the newspaper moved to the internet too.",
            "读者不愿再为能免费读到的新闻付钱，支撑报纸的广告也转到了互联网上。",
          ],
        ],
        [
          ["What have researchers found in towns that lost their local newspaper?", "研究人员在失去本地报纸的城镇发现了什么？"],
          ["Fewer people vote, and public spending tends to rise", "投票的人变少，公共开支往往上升"],
          [
            ["Social media reports carefully on local meetings", "社交媒体认真报道地方会议"],
            ["More people stand for election than before", "参加竞选的人比以前更多"],
          ],
          [
            '"In such places, a smaller number of people stand for election, and not as many people vote. Public spending usually rises."',
            "在这些地方，参选和投票的人都变少了，公共开支往往上升。",
          ],
        ],
        [
          ["Why did customers want to keep a copy of the last edition?", "为什么顾客想保留最后一期报纸？"],
          ["It marked the end of the town's newspaper", "它标志着这家本地报纸的终结"],
          [
            ["It contained a story about the café", "里面有一篇关于这家咖啡馆的报道"],
            ["It was given to them for free", "这期报纸是免费送给他们的"],
          ],
          [
            "It was the newspaper's final edition, and one customer said it was the first newspaper they had bought to keep rather than to read.",
            "这是报纸的最后一期，一位顾客说这是他第一次买报纸是为了收藏而不是阅读。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-why-bad-news-sells",
      title: ["Why Bad News Sells", "坏消息为什么好卖"],
      body: `Open any news website and count the stories. Wars, crimes, disasters and economic fears are usually far more common than reports of good news. Many people complain about this, and surveys regularly find that people say they want more positive stories. Yet when news organisations have tried to give their audiences what they say they want, the results have often been disappointing.

In one famous experiment, a Russian city news site decided to publish only good news for a single day. Its audience fell by about two out of three. The following day, it returned to its normal mix. The episode illustrates a puzzle that psychologists and journalists have long discussed: we say we do not like negative news, but our behaviour suggests that we cannot resist it.

Psychologists call this tendency the "negativity bias". Throughout human evolution, paying close attention to threats was a matter of life and death. An ancestor who ignored a rustle in the grass might be eaten by a predator, while one who missed a beautiful evening sky lost nothing. As a result, our brains appear to react more strongly to bad news than to good. Studies using eye tracking have shown that people spend longer on negative headlines, and that such headlines are clicked on more often.

The business models of modern media can amplify this tendency. When income depends on clicks, views and advertising, there is a strong incentive to publish whatever attracts the most attention. Social media algorithms, designed to increase engagement, may push stories that cause fear to the top of our feeds, regardless of how representative they are.

This has consequences. Surveys in many countries find that people believe crime is rising when in fact it is falling, or that the worst poverty is increasing when it has fallen dramatically over recent decades. A constant diet of news that causes fear can also lead to anxiety and a feeling that nothing can be done. Many people now avoid the news on purpose, switching off altogether.

Some journalists are trying a different approach, which they call reporting on solutions. Rather than simply reporting problems, they investigate how people are responding to them, and whether those responses work. This is not the same as publishing only cheerful stories; it is about giving a more complete picture. Early research suggests that people find such stories engaging and come away feeling more informed and less without hope. Whether this approach can compete with the instant appeal of bad news remains an open question.`,
      names: ["Russian"],
      glossed: ["negativity", "bias", "rustle", "predator", "amplify", "algorithms", "engagement", "feeds"],
      questions: [
        [
          ["What happened when a news site published only good news for a day?", "一家新闻网站只发了一天好消息，结果怎样？"],
          ["It lost about two thirds of its readers", "它失去了大约三分之二的读者"],
          [
            ["It became the most popular site in the city", "它成了城里最受欢迎的网站"],
            ["Its readers asked for more good news", "它的读者要求更多好消息"],
          ],
          ['"Its audience fell by about two out of three."', "它的读者减少了大约三分之二。"],
        ],
        [
          ["How does the writer explain the negativity bias?", "作者怎样解释负面偏差？"],
          ["Paying attention to threats helped our ancestors survive", "关注威胁帮助我们的祖先生存下来"],
          [
            ["Journalists are trained to prefer bad news", "记者被训练成偏爱坏消息"],
            ["Good news is always less accurate", "好消息总是不够准确"],
          ],
          [
            '"Throughout human evolution, paying close attention to threats was a matter of life and death."',
            "在人类进化过程中，密切关注威胁关乎生存。",
          ],
        ],
        [
          ["What is reporting on solutions?", "什么是解决方案报道？"],
          ["Reporting how people respond to problems and whether it works", "报道人们如何应对问题以及效果如何"],
          [
            ["Publishing only cheerful stories", "只发表令人愉快的故事"],
            ["Letting readers write the news themselves", "让读者自己写新闻"],
          ],
          [
            '"They investigate how people are responding to them, and whether those responses work."',
            "他们调查人们如何应对这些问题，以及应对是否有效。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-why-we-share",
      title: ["Why We Share", "我们为什么分享"],
      body: `Every minute, people around the world share millions of posts, photos, videos and articles. Some of this content spreads to millions of people within hours; most of it is seen by a few friends and then forgotten. Marketers, journalists and researchers have spent years trying to understand why some things go "viral" while others do not.

One of the most influential studies was carried out by two researchers at the University of Pennsylvania, who analysed thousands of articles from the New York Times website to see which ones were most often sent to others by email. Their first finding surprised many people: positive stories were shared more than negative ones. But emotion mattered more than whether a story was positive or negative. Articles that made people feel awe, joy, anger or anxiety, emotions that involve a high level of physical arousal, were shared much more than those that made them feel sad or content. A moving story about a scientific discovery spread far; a gentle, sad one did not.

Other motives matter too. People share content that makes them look good: clever, informed, funny or kind. Sharing is a way of telling others who we are and what we care about. We also share practical information that we think will help others, such as health advice or a warning about a scam. And we share to connect, passing on a joke or a video to start a conversation with a friend.

These motives help to explain why misinformation can spread so quickly. False stories are often more unexpected, more emotional and more novel than true ones. A large study of Twitter, published in 2018, found that false news stories reached people about six times faster than true ones, and that this was driven mainly by human beings rather than automated accounts. People were not always trying to trick anyone; they were sharing something that seemed shocking or important.

The design of platforms plays a role as well. A share button makes passing something on very easy, and algorithms often reward posts that receive many reactions. Some platforms have tried small obstacles, such as asking people whether they want to read an article before sharing it. These "nudges" appear to reduce the spread of false content without preventing people from sharing.

Next time you are about to share something, it may be worth stopping for a moment and asking yourself why. Is it true? Does it come from a reliable source? And are you sharing it because it is useful, or simply because it made you feel something strongly?`,
      names: ["University", "Pennsylvania", "New", "York", "Times", "Twitter"],
      glossed: ["marketers", "viral", "awe", "arousal", "misinformation", "algorithms", "nudges"],
      questions: [
        [
          ["Which articles were shared most often in the study?", "研究中哪些文章被分享得最多？"],
          ["Those that caused strong emotions such as awe or anger", "引发强烈情绪，比如敬畏或愤怒的文章"],
          [
            ["Those that made people feel sad", "让人感到悲伤的文章"],
            ["Those that were the longest", "最长的文章"],
          ],
          [
            '"Articles that made people feel awe, joy, anger or anxiety ... were shared much more than those that made them feel sad or content."',
            "让人感到敬畏、愉悦、愤怒或焦虑的文章，比让人悲伤或满足的文章被分享得多得多。",
          ],
        ],
        [
          ["What did the study of Twitter find about false news?", "对推特的研究对虚假新闻有什么发现？"],
          ["It reached people about six times faster than true news", "它传播到人们那里的速度大约是真新闻的六倍"],
          [
            ["It was spread mainly by automated accounts", "它主要由自动账号传播"],
            ["It was shared less than true news", "它比真新闻分享得少"],
          ],
          [
            '"False news stories reached people about six times faster than true ones, and ... this was driven mainly by human beings."',
            "虚假新闻传播的速度约为真新闻的六倍，而且主要是由真人用户推动的。",
          ],
        ],
        [
          ['What effect do small "nudges" seem to have?', '小小的"助推"似乎有什么效果？'],
          ["They reduce the spread of false content", "减少误导性内容的传播"],
          [
            ["They stop people from sharing anything", "阻止人们分享任何东西"],
            ["They make people share more often", "让人们更频繁地分享"],
          ],
          [
            "\"These 'nudges' appear to reduce the spread of false content without preventing people from sharing.\"",
            '这些"助推"似乎能减少误导性内容的传播，又不妨碍人们分享。',
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-when-local-news-disappears",
      title: ["When the Local Newspaper Closes", "当地方报纸停刊"],
      body: `For more than a century, almost every town in many countries had its own newspaper. It reported on the decisions of the town council, school sports, new businesses, local crimes and the people who had died that week. It was rarely exciting, and it rarely won prizes. But in the last two decades, thousands of these papers have closed. In the United States alone, more than a quarter of local newspapers have disappeared since 2005, leaving many communities, sometimes called "news deserts", with no local reporting at all.

The main cause is economic. Local papers once earned most of their money from advertising, particularly small advertisements for jobs, cars, homes and used goods. When these moved online to free or cheaper websites, the papers lost their main source of income. Online advertising, meanwhile, is dominated by a few large technology companies. Many papers cut staff, reduced the number of days they printed, or were bought by investment firms that cut costs further. Others simply shut down.

Does it matter? Research suggests that it does. Studies in the United States have found that after a local paper closes, the number of people standing in local elections falls, the number who vote falls, and the costs of local government borrowing tend to rise, apparently because people in power are watched less carefully. Without reporters going to the town council or reading public budgets, mistakes and corruption are less likely to be discovered.

There are social effects too. Local news gives a community a shared set of facts and stories. When it disappears, people tend to get their news from national sources, which focus on national political conflicts. Some researchers believe this contributes to political polarisation, as people see their neighbours through the lens of national arguments rather than local problems they share.

Social media groups have filled part of the gap, and many towns have active online communities where residents share news, ask questions and organise events. But these groups rarely do the slow, careful work of reporting: checking facts, sitting through dull public events and investigating complaints. Rumours can spread as easily as information.

New models are emerging. Some local news organisations have become non-profits, paid for by the people who read them, by foundations and by gifts. Others rely on subscriptions or memberships, asking people to pay because they value the work rather than because it is hidden behind a paywall. Some governments have introduced support for local news, although this raises concerns about independence. Whether these models can replace what has been lost is uncertain. But many communities are discovering, often too late, how much they relied on reporters they had never thanked.`,
      names: ["United", "States"],
      glossed: ["polarisation", "lens", "non-profits", "subscriptions", "memberships", "paywall"],
      questions: [
        [
          ["What was the main reason local newspapers closed?", "地方报纸停刊的主要原因是什么？"],
          ["Their advertising moved online", "它们的广告转移到了网上"],
          [
            ["People stopped reading in general", "人们普遍不再阅读"],
            ["Governments banned them", "政府取缔了它们"],
          ],
          [
            '"When these moved online to free or cheaper websites, the papers lost their main source of income."',
            "这些广告转到免费或更便宜的网站后，报纸失去了主要收入来源。",
          ],
        ],
        [
          ["What happens after a local paper closes, according to studies?", "研究表明，地方报纸停刊后会发生什么？"],
          ["Not as many people vote and government borrowing costs rise", "投票的人变少，政府借贷成本上升"],
          [
            ["Local crime disappears", "当地犯罪消失了"],
            ["More people run in local elections", "更多人参加地方选举"],
          ],
          [
            '"The number of people standing in local elections falls, the number who vote falls, and the costs of local government borrowing tend to rise."',
            "参加地方选举的候选人减少，投票的人减少，地方政府借贷成本往往上升。",
          ],
        ],
        [
          ["What do online community groups rarely do?", "网上社区群组很少做什么？"],
          ["The careful work of checking facts and attending meetings", "核实事实、出席会议等细致工作"],
          [
            ["Share news about the town", "分享镇上的消息"],
            ["Organise local events", "组织本地活动"],
          ],
          [
            '"These groups rarely do the slow, careful work of reporting: checking facts, sitting through dull public events and investigating complaints."',
            "这些群组很少做新闻那种缓慢细致的工作：核实事实、出席枯燥的会议、调查投诉。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-who-checks-the-facts",
      title: ["Who checks the facts?", "谁来核查事实？"],
      body: `A politician claims in a speech that crime has doubled in the last five years. A post shared millions of times says that a common food causes cancer. A video appears to show a famous person saying something shocking. Are they true? Increasingly, the job of finding out falls to a growing group of experts: fact-checkers.

Checking facts is not new. For much of the twentieth century, major magazines employed researchers whose job was to check every name, date and number in an article before it was printed. But this work happened quietly, before an article appeared. Modern fact-checking is different. It looks at claims that are already public, usually made by politicians or spread on social media, and publishes a verdict on whether they are true. The first organisations of this kind appeared in the United States in the early years of this century; today there are hundreds of them in more than a hundred countries.

The work follows a careful method. A fact-checker first chooses a claim that is important and can actually be checked; opinions and predictions cannot. They then look for the original source, contact the person who made the claim, and look at official data and independent experts. Finally, they publish an explanation of what they found, with links to their sources, so that the public can judge for themselves.

Does it work? Research suggests that fact-checks do help to correct what people believe, at least a little. Earlier fears that correcting a false belief could make people hold it more strongly, known as the "backfire effect", have not been confirmed by larger studies. However, the effect of a correction is often small and may become weaker over time. Corrections also reach a much smaller number of people than the original false claims, which tend to spread faster because they are shocking or emotional.

Fact-checkers face other challenges. They are frequently accused of bias, especially when they check one political side more often than another. Fact-checkers reply that they check anyone who makes the most important false claims. The huge volume of false information online also makes it impossible to check everything. Some technology companies have paid fact-checkers to label false posts on their platforms, but in recent years several have reduced or ended these plans, preferring to let the public add notes themselves.

New tools such as artificial intelligence can produce convincing false images and voices in seconds, making the work even harder. Most experts agree that fact-checkers alone cannot solve the problem. Teaching people to stop, check the source and think before they share may matter just as much.`,
      names: ["United", "States"],
      glossed: [
        "correction",
        "corrections",
        "fact-checkers",
        "fact-checker",
        "fact-checking",
        "fact-checks",
        "verdict",
        "misleading",
        "backfire",
        "bias",
        "platforms",
      ],
      questions: [
        [
          ["How is modern fact-checking different from older checking at magazines?", "现代事实核查和过去杂志的核查有什么不同？"],
          ["It checks claims that are already public", "它核查已经公开的说法"],
          [
            ["It checks only names and dates", "它只核查名字和日期"],
            ["It is done before an article is printed", "它在文章印刷之前进行"],
          ],
          [
            '"It looks at claims that are already public, usually made by politicians or spread on social media."',
            "它关注已经公开的说法，这些说法通常出自政客或在社交媒体上传播。",
          ],
        ],
        [
          ['What has larger research found about the "backfire effect"?', '更大规模的研究对"逆火效应"有什么发现？'],
          ["It has not been confirmed", "它没有得到证实"],
          [
            ["It happens to almost everyone", "几乎每个人都会这样"],
            ["It makes fact-checks useless", "它使事实核查毫无用处"],
          ],
          ['"Earlier fears ... have not been confirmed by larger studies."', "早先的担忧没有被更大规模的研究证实。"],
        ],
        [
          ["Why do false claims often spread further than corrections?", "为什么虚假说法往往比更正传播得更远？"],
          ["They are shocking or emotional", "它们令人吃惊或激发情绪"],
          [
            ["They are always written by experts", "它们总是由专家撰写"],
            ["Corrections are not allowed online", "网上不允许更正"],
          ],
          [
            '"False claims ... tend to spread faster because they are shocking or emotional."',
            "虚假说法往往传播得更快，因为它们令人吃惊或激发情绪。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-radio-that-would-not-die",
      title: ["The radio that would not die", "不会消亡的广播"],
      body: `Few technologies have been declared dead as many times as radio. When television arrived around 1950, many people expected radio to disappear. The same predictions were made when cassette players, the internet and music streaming services appeared. Yet radio is still with us. In many countries, the majority of adults listen to it every week, and in large parts of Africa and Asia, it remains the most important source of news and information.

Radio began as a technology of communication between ships and the shore. The first regular broadcasts for the public started around 1920, and within a decade radio had transformed daily life. For the first time, millions of people could hear the same voice at the same moment. Leaders used it to speak to their nations, as Franklin Roosevelt did with his "fireside chats" during the Great Depression and Winston Churchill did during the Second World War. Radio also brought music, comedy and sport into the home, and created the first media stars.

When television took over the evening, radio adapted. It became a companion for activities that leave the eyes free: driving, cooking, working and getting ready in the morning. Stations began to focus on particular kinds of music or on talk, and local stations served their communities with traffic reports, weather and local news. This ability to keep people company is still one of its greatest advantages. Surveys suggest that many people who listen value the feeling of a human voice speaking to them in real time.

Radio has other advantages. A battery radio is cheap, needs no internet connection and works when the electricity fails. During natural disasters, such as earthquakes and floods, it is often the only way to give information to people who have lost power and phone signals. In places where many people cannot read, or where the internet is limited or expensive, radio reaches audiences that other media cannot. Aid organisations use it to share advice on health and growing food, and during the Ebola outbreak in West Africa and the COVID-19 pandemic, schools used radio to continue lessons when classrooms were closed.

The internet has changed radio but not killed it. Many people now listen through phones and smart speakers rather than traditional sets, and stations can be heard anywhere in the world. Podcasts, which grew out of radio, have made telling stories in sound popular with a new generation. Advertising income has been under pressure, and young people listen less than their parents did.

Still, radio has survived because it has always been ready to change. Its basic appeal, a voice that speaks to you and keeps you company, seems unlikely to disappear.`,
      names: [
        "Africa",
        "Asia",
        "Franklin",
        "Roosevelt",
        "Great",
        "Depression",
        "Winston",
        "Churchill",
        "Second",
        "World",
        "War",
        "Ebola",
        "West",
        "COVID-19",
      ],
      glossed: [
        "cassette",
        "streaming",
        "broadcasts",
        "fireside",
        "chats",
        "companion",
        "audiences",
        "outbreak",
        "covid",
        "pandemic",
        "podcasts",
        "audio",
      ],
      questions: [
        [
          ["How did radio adapt when television arrived?", "电视出现后，广播是怎样适应的？"],
          ["It became a companion for activities that leave the eyes free", "它成为让眼睛空闲的活动的伴侣"],
          [
            ["It started showing pictures", "它开始播放图像"],
            ["It stopped playing music", "它不再播放音乐"],
          ],
          [
            '"It became a companion for activities that leave the eyes free: driving, cooking, working."',
            "它成了开车、做饭、工作等不用眼睛的活动的伴侣。",
          ],
        ],
        [
          ["Why is radio important during natural disasters?", "自然灾害中广播为什么重要？"],
          ["It works when the power and phone signals are lost", "停电断网时它仍能工作"],
          [
            ["It can stop floods", "它能阻止洪水"],
            ["It is the only way to call for help", "它是唯一的求救方式"],
          ],
          [
            '"It is often the only way to give information to people who have lost power and phone signals."',
            "它常常是给断电断信号的人传递信息的唯一方式。",
          ],
        ],
        [
          ["Why has radio survived, according to the writer?", "作者认为广播为什么能延续下来？"],
          ["It has always been ready to change", "它一直愿意改变"],
          [
            ["It is the newest technology", "它是最新的技术"],
            ["Young people listen more than their parents", "年轻人比父母听得多"],
          ],
          ['"Radio has survived because it has always been ready to change."', "广播之所以延续下来，是因为它一直愿意改变。"],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-headline-trap",
      title: ["The headline trap", "标题的陷阱"],
      body: `"You won't believe what happened next." "Doctors hate this one simple trick." "Scientists have discovered something shocking about your phone." Anyone who spends time online has seen headlines like these. They are known as clickbait: headlines designed above all to make people click, often by promising more than the article delivers.

Headlines have always tried to attract attention. Newspapers sold on the street needed large, dramatic headlines to persuade people in the street to buy a copy. But the internet changed the economics of headlines. Many news websites earn money from advertising, which pays according to the number of people who visit a page. At the same time, most people now find news through social media and search engines, where a headline may be the only thing they see. Editors can test several headlines for the same article and keep the one that attracts the most clicks. Over time, this process tends to favour headlines that create curiosity, surprise or anger.

Clickbait often uses particular techniques. A "curiosity gap" withholds the key information, so people must click to find out. Numbers and lists, such as "Ten foods you should never eat", promise quick, easy reading. Emotional words and exaggeration suggest that a story is more dramatic than it is. Questions in headlines, such as "Is coffee the secret to a long life?", allow writers to suggest a claim without making it; journalists sometimes joke that the answer to any headline ending in a question mark is usually "no".

Why does it matter? Research shows that a large share of people who share an article on social media have not read beyond the headline. A misleading headline can therefore spread a false impression even when the article itself is accurate. Studies have also found that headlines shape how people remember the article: people who saw a misleading headline remembered the details of the story in a different way, even after reading it in full.

In response, some platforms have changed their systems to show less clickbait, and some news organisations have adopted rules against them. Several publishers argue that trust is worth more in the long run than a few extra clicks, and that people who feel tricked will not come back. Researchers have also developed computer programs that can detect clickbait.

We can protect ourselves with a few simple habits. Before sharing, read the whole article, not just the headline. Ask whether the headline matches what the article actually says. Be careful with headlines that make you feel strong emotions, especially anger or fear. A good headline tells you what a story is about; a bad one only tells you how to feel.`,
      glossed: [
        "headline",
        "headlines",
        "clickbait",
        "editors",
        "curiosity",
        "withholds",
        "exaggeration",
        "journalists",
        "misleading",
        "platforms",
        "publishers",
      ],
      questions: [
        [
          ["Why did the internet change how headlines are written?", "为什么互联网改变了标题的写法？"],
          ["Websites earn money according to how many people click", "网站按点击人数赚钱"],
          [
            ["Newspapers became more expensive", "报纸变得更贵"],
            ["People stopped reading online", "人们不再上网阅读"],
          ],
          [
            '"Many news websites earn money from advertising, which pays according to the number of people who visit a page."',
            "许多新闻网站靠广告赚钱，而广告按访问页面的人数付费。",
          ],
        ],
        [
          ['What is a "curiosity gap"?', '什么是"好奇心缺口"？'],
          ["A headline that holds back key information so you must click", "标题隐瞒关键信息，让你必须点进去"],
          [
            ["A list of ten facts", "一个十条事实的列表"],
            ["An article with no headline", "没有标题的文章"],
          ],
          [
            "\"A 'curiosity gap' withholds the key information, so people must click to find out.\"",
            '"好奇心缺口"隐瞒关键信息，读者必须点进去才能知道。',
          ],
        ],
        [
          ["What does the writer advise before sharing an article?", "作者建议在分享文章之前做什么？"],
          ["Read the whole article, not just the headline", "读完整篇文章，而不只是标题"],
          [
            ["Share it as quickly as possible", "尽快分享"],
            ["Only share articles with questions in the headline", "只分享标题带问号的文章"],
          ],
          ['"Before sharing, read the whole article, not just the headline."', "分享之前，读完整篇文章，而不只是标题。"],
        ],
      ],
    }),
    passage({
      id: "b2-media-when-films-learned-to-talk",
      title: ["When films learned to talk", "电影学会说话的时候"],
      body: `For the first thirty years of cinema, films had no recorded voices. Audiences watched actors move their lips while words appeared on cards between scenes. Yet silent films were rarely silent. In large cinemas, orchestras played music to match the action; in small ones, a single pianist improvised. Some cinemas in Japan employed narrators called benshi, who stood beside the screen and explained the story, voicing the characters. The best benshi were stars in their own right, and audiences chose films according to who was narrating.

Silent cinema developed its own strong language. Because characters could not speak, directors told stories through faces, gestures and images. Comedians such as Charlie Chaplin and Buster Keaton became famous around the world, in part because their films needed no translation. A film made in Hollywood could be shown in Paris, Shanghai or Buenos Aires simply by changing the cards.

Inventors had tried to combine sound and pictures almost from the start, but early systems could not keep them together or make the sound loud enough for a large hall. By about 1925, new technology made it possible. In 1927, the American studio Warner Brothers released The Jazz Singer, in which the star, Al Jolson, sang several songs and spoke a few lines, including the famous words "You ain't heard nothing yet!" Audiences were thrilled, and within about three years, most new films in the United States had sound.

The change was dramatic. Studios had to build soundproof stages, and cinemas had to buy expensive new equipment. Cameras, which were noisy, were put in heavy boxes, so early sound films were often stiff and static. Some stars of the silent era discovered that their voices did not suit the new medium, or that their accents were not liked, and their careers ended. Some critics and directors, including Chaplin, argued that sound would destroy the art of film; he continued to make films without dialogue for several more years.

Sound also changed the international film business. Films now had to be translated, either with subtitles or by recording new voices, a process called dubbing. Some countries, such as Germany, Italy and Spain, became used to dubbing, while others, such as the Netherlands and the Scandinavian countries, preferred subtitles.

Within a few years, filmmakers learned to use sound in creative ways: for music, for silence, for sounds heard off screen. Today, sound is so much a part of film that it is hard to imagine cinema without it. Yet silent films are still watched, studied and loved, and they remind us that a story can be told well without a single spoken word.`,
      names: [
        "Japan",
        "Charlie",
        "Chaplin",
        "Buster",
        "Keaton",
        "Hollywood",
        "Paris",
        "Shanghai",
        "Buenos",
        "Aires",
        "American",
        "Warner",
        "Brothers",
        "Jazz",
        "Singer",
        "Al",
        "Jolson",
        "United",
        "States",
        "Germany",
        "Italy",
        "Spain",
        "Netherlands",
        "Scandinavian",
        "China",
      ],
      glossed: [
        "lips",
        "stiff",
        "cinema",
        "cinemas",
        "audiences",
        "orchestras",
        "pianist",
        "improvised",
        "narrators",
        "narrating",
        "benshi",
        "voicing",
        "gestures",
        "comedians",
        "studio",
        "studios",
        "ain't",
        "soundproof",
        "static",
        "era",
        "medium",
        "dialogue",
        "subtitles",
        "dubbing",
        "filmmakers",
      ],
      questions: [
        [
          ["What did benshi do in Japanese cinemas?", '日本电影院里的"弁士"做什么？'],
          ["They explained the story and voiced the characters", "他们讲解故事，为角色配音"],
          [
            ["They played the piano", "他们弹钢琴"],
            ["They sold tickets", "他们卖票"],
          ],
          [
            '"Narrators called benshi ... stood beside the screen and explained the story, voicing the characters."',
            "被称为弁士的解说员站在银幕旁讲解故事，为角色配音。",
          ],
        ],
        [
          ["Why could silent films be shown easily around the world?", "为什么无声电影容易在世界各地放映？"],
          ["Only the cards with words needed changing", "只需要换掉字幕卡"],
          [
            ["Everyone in the world spoke English", "世界上每个人都说英语"],
            ["The films had no stories", "这些电影没有故事"],
          ],
          [
            '"A film made in Hollywood could be shown in Paris, Shanghai or Buenos Aires simply by changing the cards."',
            "好莱坞的电影只需换掉字幕卡，就能在巴黎、上海或布宜诺斯艾利斯放映。",
          ],
        ],
        [
          ["What happened to some silent film stars when sound arrived?", "有声电影到来后，一些无声电影明星怎样了？"],
          ["Their careers ended because their voices did not suit sound films", "因为声音不适合有声电影，他们的事业结束了"],
          [
            ["They all became singers", "他们都成了歌手"],
            ["They moved to Japan", "他们搬到了日本"],
          ],
          [
            '"Some stars of the silent era discovered that their voices did not suit the new medium ... and their careers ended."',
            "一些无声电影时代的明星发现自己的声音不适合新媒介，事业就此结束。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-encyclopedia-anyone-can-edit",
      title: ["The encyclopedia anyone can edit", "人人可编辑的百科全书"],
      body: `For centuries, an encyclopedia was a set of heavy books, written by experts and checked by editors, that families bought at great expense and kept on a shelf. The Encyclopaedia Britannica, first published in Scotland in 1768, was the most famous. Then, in 2001, a website appeared with a strange idea: an encyclopedia that anyone could write and anyone could edit, without payment and without checking their qualifications. It was called Wikipedia.

Many people expected it to fail. How could an encyclopedia written by volunteers, many of them anonymous, be reliable? Surely it would fill with errors, jokes and lies. Yet Wikipedia grew at an extraordinary speed. Today, it contains more than sixty million articles in over three hundred languages, and it is one of the most visited websites in the world. In 2012, after two hundred and forty-four years, the Britannica stopped printing its books.

How does it work? Wikipedia relies on a few basic rules. Articles must be written from a neutral point of view, giving the main opinions on a subject. Facts must be supported by reliable published sources, which appear in footnotes. Original research, such as new theories of the writer, is not allowed. Every change to every article is recorded, so mistakes and deliberate damage, known as vandalism, can be quickly found and removed. A community of experienced volunteer editors, supported by automatic programs, watches for problems. Arguments are discussed on special "talk" pages that anyone can read.

Studies of its accuracy have produced mixed but encouraging results. A famous comparison published by the journal Nature in 2005 found that Wikipedia articles on science contained only slightly more errors than the Britannica. Articles on popular subjects tend to be long and carefully checked; articles on less popular subjects may be short, out of date or one-sided.

Wikipedia also has problems. Its editors are not a balanced group: surveys have found that most are men, and many live in North America and Europe. As a result, some subjects, including the history of women and the history of Africa and Asia, are less well covered. Articles about sensitive political subjects can become battlefields, with editors changing the work of others again and again. And because anyone can edit, false information can appear.

Teachers often tell students not to cite Wikipedia in their work. Many librarians suggest a different approach: use it as a starting point to get an overview of a subject, and then follow its footnotes to the original sources. Used in this way, the encyclopedia that anyone can edit is a remarkable example of what people can achieve when they work together, without payment, to share knowledge.`,
      names: ["Encyclopaedia", "Britannica", "Scotland", "Wikipedia", "English", "Nature", "North", "America", "Europe", "Africa", "Asia"],
      glossed: [
        "encyclopedia",
        "editors",
        "edit",
        "qualifications",
        "anonymous",
        "neutral",
        "footnotes",
        "vandalism",
        "accuracy",
        "one-sided",
        "battlefields",
        "cite",
        "librarians",
        "overview",
      ],
      questions: [
        [
          ["Why did many people expect Wikipedia to fail?", "为什么许多人认为维基百科会失败？"],
          ["They thought volunteers could not write a reliable encyclopedia", "他们认为志愿者写不出可靠的百科全书"],
          [
            ["They thought it was too expensive", "他们认为它太贵了"],
            ["They thought no one used the internet", "他们认为没人上网"],
          ],
          [
            '"How could an encyclopedia written by volunteers, many of them anonymous, be reliable?"',
            "一部由志愿者（其中许多人匿名）写成的百科全书怎么可能可靠呢？",
          ],
        ],
        [
          ["How are mistakes on Wikipedia found and fixed?", "维基百科上的错误是怎样被发现和改正的？"],
          ["Every change is recorded, so editors can find and reverse it", "每次修改都有记录，编辑可以找到并撤销"],
          [
            ["The government checks every article", "政府检查每篇文章"],
            ["Articles are printed and checked by hand", "文章打印出来人工检查"],
          ],
          [
            '"Every change to every article is recorded, so mistakes and deliberate damage ... can be quickly found and removed."',
            "每篇文章的每次修改都有记录，所以错误和蓄意破坏能很快被发现和撤销。",
          ],
        ],
        [
          ["How do many librarians suggest using Wikipedia?", "许多图书管理员建议怎样使用维基百科？"],
          ["As a starting point, then follow its sources", "作为起点，然后查看它引用的来源"],
          [
            ["As the only source for school work", "作为学校作业的唯一来源"],
            ["Never at all", "完全不要用"],
          ],
          [
            '"Use it as a starting point to get an overview of a subject, and then follow its footnotes to the original sources."',
            "把它当作了解一个主题概况的起点，然后顺着脚注去找原始来源。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-rise-of-the-podcast",
      title: ["The rise of the podcast", "播客的兴起"],
      body: `Millions of people now listen to podcasts while they travel to work, exercise or cook. There are podcasts about history, science, crime, business, comedy and almost any subject you can imagine. Yet the podcast is a young form. The word itself first appeared in 2004, in an article in the British newspaper The Guardian, combining "iPod", the popular music player of the time, with "broadcast".

At first, podcasts were a small hobby for people who were interested in technology. Listeners had to download each episode to a computer and then copy it to a music player. Making a podcast, however, was cheap and easy: all you needed was a microphone, a computer and something to say. Radio required a licence and expensive equipment, but a podcast could be made by anyone, and listeners could choose what to hear and when.

The real growth came with smartphones, which made it possible to find, download and play podcasts in one place. A key moment came in 2014 with a podcast called Serial, which told the true story of a murder case in the United States over twelve episodes. It was downloaded millions of times, discussed in newspapers and on television, and showed that podcasts could attract a mass audience. Since then, large media companies, radio stations and newspapers have all started producing them.

Why are podcasts so popular? One reason is convenience: they can be enjoyed while doing something else. Another is intimacy. Listeners often hear the same hosts every week, speaking right into their ears through headphones, and many develop a sense of personal connection with them. Podcasts can also explore subjects in more depth than most radio or television shows, with episodes that last an hour or more.

The business side of podcasting has developed quickly. Many podcasts earn money from advertising, often read by the hosts themselves, which listeners tend to trust more than ordinary advertisements. Others are supported by listeners who pay a small amount each month.

Podcasts also raise concerns. Because almost anyone can publish one, there is little control over accuracy, and some shows spread false information about health, science or politics. In contrast to newspapers or broadcasters, most podcasters do not follow professional rules about checking facts. Critics also worry that the most popular shows attract most of the listeners and money, making it harder for small, independent creators to be heard.

Despite these concerns, the podcast has given millions of people access to ideas, stories and voices they might never have heard otherwise. For many listeners, it has brought back the pleasure of simply listening, which earlier generations found in the radio.`,
      names: ["British", "The", "Guardian", "iPod", "Serial", "United", "States"],
      glossed: [
        "listeners",
        "podcasts",
        "podcast",
        "podcasting",
        "podcasters",
        "broadcast",
        "broadcasters",
        "download",
        "downloaded",
        "episode",
        "episodes",
        "microphone",
        "licence",
        "smartphones",
        "enormously",
        "convenience",
        "intimacy",
        "hosts",
        "headphones",
        "streaming",
        "sums",
        "accuracy",
        "creators",
      ],
      questions: [
        [
          ['Where does the word "podcast" come from?', '"播客"这个词从何而来？'],
          ['From "iPod" and "broadcast"', '来自"iPod"和"广播"'],
          [
            ["From the name of a radio station", "来自一家电台的名称"],
            ['From a word for "story"', '来自表示"故事"的词'],
          ],
          [
            "\"Combining 'iPod', the popular music player of the time, with 'broadcast'.\"",
            '它把当时流行的音乐播放器"iPod"和"广播"结合在一起。',
          ],
        ],
        [
          ["What did Serial show in 2014?", "2014 年的《连环》说明了什么？"],
          ["Podcasts could attract a mass audience", "播客可以吸引大量听众"],
          [
            ["Podcasts were only for technology fans", "播客只适合科技爱好者"],
            ["Newspapers would soon close", "报纸很快会停刊"],
          ],
          ['"It ... showed that podcasts could attract a mass audience."', "它说明播客可以吸引大量听众。"],
        ],
        [
          ["Why do listeners feel a personal connection with hosts?", "为什么听众会对主持人产生亲近感？"],
          ["They hear the same hosts every week, speaking into their ears", "他们每周都听到同样的主持人在耳边说话"],
          [
            ["The hosts visit them at home", "主持人上门拜访他们"],
            ["They are paid to listen", "他们收听有报酬"],
          ],
          [
            '"Listeners often hear the same hosts every week, speaking right into their ears through headphones."',
            "听众常常每周都听到同样的主持人通过耳机在耳边说话。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-first-photographs",
      title: ["The first photographs", "最早的照片"],
      body: `Every day, people take billions of photographs with their phones and share them instantly with friends around the world. It is hard to imagine a time when no image could be captured from life except by drawing or painting it by hand. Yet photography is less than two hundred years old.

The basic idea behind the camera is much older. For centuries, artists and scientists had known that light passing through a small hole into a dark room produces an inverted image of the scene outside on the opposite wall. This device, called a camera obscura, was used by some painters to help them draw. The problem was how to make the image permanent.

The oldest surviving photograph from nature was made around 1826 or 1827 by a French inventor, Nicéphore Niépce. He coated a metal plate with a substance that hardened when exposed to light, put it in a camera and turned it to the view from a high window of his house. The exposure took at least eight hours, and perhaps several days. The result is a blurred view of rooftops, but it was the first time the world had been fixed by light itself.

Niépce worked with another Frenchman, Louis Daguerre, who continued after Niépce died. In 1839, Daguerre announced a process that produced sharp, clear images on silver plates in minutes rather than hours. The daguerreotype became enormously popular, especially for portraits. For the first time, ordinary people could own an accurate image of their family. In the same year, the British scientist William Henry Fox Talbot announced a different method that produced a negative on paper, from which many positive copies could be printed. This negative and positive process became the basis of photography for the next hundred and fifty years.

Early photography was difficult. Because exposures were long, people sitting for portraits had to stay still for a long time, sometimes with their heads supported by hidden metal stands. This is one reason people in old photographs rarely smile. Over the following decades, faster processes, smaller cameras and, in 1888, the first Kodak camera, sold with the slogan "You press the button, we do the rest", brought photography to the general public.

Photography changed how people saw the world. It recorded wars, cities and faraway places, and it changed painting, as artists no longer needed to copy reality exactly. It also raised new questions that are still discussed today. From the beginning, photographs could be posed, edited or faked. The belief that "the camera never lies" was never completely true, and in the age of digital editing and artificial intelligence, it is weaker than ever.`,
      names: ["French", "Nicéphore", "Niépce", "Frenchman", "Louis", "Daguerre", "British", "William", "Henry", "Fox", "Talbot", "Kodak"],
      glossed: [
        "inverted",
        "photographs",
        "photograph",
        "instantly",
        "captured",
        "photography",
        "obscura",
        "permanent",
        "coated",
        "plate",
        "plates",
        "substance",
        "hardened",
        "exposed",
        "exposure",
        "exposures",
        "blurred",
        "rooftops",
        "daguerreotype",
        "enormously",
        "portraits",
        "accurate",
        "negative",
        "positive",
        "basis",
        "stands",
        "rarely",
        "slogan",
        "faraway",
        "reality",
        "posed",
        "edited",
        "faked",
        "digital",
        "editing",
        "artificial",
        "intelligence",
      ],
      questions: [
        [
          ["What is a camera obscura?", "什么是暗箱？"],
          ["A dark room where light through a small hole makes an image", "光线穿过小孔在暗室中形成图像的装置"],
          [
            ["The first digital camera", "第一台数码相机"],
            ["A kind of painting", "一种绘画"],
          ],
          [
            '"Light passing through a small hole into a dark room produces an inverted image of the scene outside."',
            "光线穿过小孔进入暗室，会形成外面景物的倒像。",
          ],
        ],
        [
          ["How long did the exposure of the first photograph take?", "第一张照片的曝光用了多长时间？"],
          ["At least eight hours", "至少八小时"],
          [
            ["A few seconds", "几秒钟"],
            ["Exactly one minute", "正好一分钟"],
          ],
          ['"The exposure took at least eight hours, and perhaps several days."', "曝光至少用了八小时，可能用了好几天。"],
        ],
        [
          ["Why do people in old photographs rarely smile?", "老照片里的人为什么很少笑？"],
          ["They had to stay still for a long time", "他们得长时间保持不动"],
          [
            ["Smiling was against the law", "微笑是违法的"],
            ["Cameras could not show smiles", "相机拍不出笑容"],
          ],
          [
            '"Because exposures were long, people sitting for portraits had to stay still for a long time."',
            "因为曝光时间长，拍肖像的人必须长时间保持不动。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-small-pictures-we-type",
      title: ["The small pictures we type", "我们打出的小图画"],
      body: `A smiling face, a heart, a thumbs up, a crying laughing face: billions of these small pictures are sent every day in messages around the world. Emojis have become part of how people communicate. Yet they are a recent invention, and their history says a lot about how technology shapes language.

Before emojis, there were emoticons, faces made from ordinary keyboard characters. In 1982, a computer scientist at Carnegie Mellon University in the United States, Scott Fahlman, suggested using :-) to mark jokes in online messages and :-( to mark serious ones, after a joke on a university message board was misunderstood.

The first popular set of emojis was created in Japan in 1999 by Shigetaka Kurita, who worked for the mobile phone company NTT Docomo. Phone screens at the time were tiny, and messages were limited in length. Kurita designed one hundred and seventy-six simple pictures, each only twelve by twelve dots, showing weather, faces, transport and other everyday things. The word "emoji" is Japanese, combining "e", meaning picture, and "moji", meaning character. Its similarity to the English word "emotion" is a coincidence. The original set of Kurita is now in the collection of the Museum of Modern Art in New York.

Emojis spread around the world after 2010, when they were added to Unicode, the international standard that allows text to work on different computers and phones. Soon afterwards, they appeared on keyboards for smartphones. Today, there are several thousand emojis, and new ones are approved every year by the Unicode Consortium, a group of technology companies. People can propose new emojis, and the choices have caused debate. Over time, the set has added a range of skin colours, more jobs for women, different types of families and foods from many cultures.

Linguists have studied how emojis work. Most agree that they are not a language in themselves, because they lack grammar. Instead, they work like gestures and facial expressions in speech. In writing, it can be hard to tell whether someone is telling a joke, angry or friendly, and an emoji can show the tone of a message. A short "OK" can seem cold, while "OK" followed by a smile seems warm.

Meaning also differs between people and cultures. The same emoji may look different on different phones. A thumbs up can seem friendly to some people but rude or dismissive to others. Some emojis have come to mean things very different from their original pictures.

Emojis have not replaced words. But they have given written conversation something it long lacked: a way to show the feelings that, face to face, we show without words.`,
      names: [
        "Carnegie",
        "Mellon",
        "University",
        "United",
        "States",
        "Scott",
        "Fahlman",
        "Japan",
        "Shigetaka",
        "Kurita",
        "NTT",
        "Docomo",
        "Japanese",
        "English",
        "Museum",
        "Modern",
        "Art",
        "New",
        "York",
        "Unicode",
        "Consortium",
        "OK",
      ],
      glossed: [
        "dots",
        "e",
        "moji",
        "thumbs",
        "emojis",
        "emoji",
        "emoticons",
        "keyboard",
        "misunderstood",
        "mobile",
        "similarity",
        "coincidence",
        "smartphones",
        "approved",
        "propose",
        "linguists",
        "gestures",
        "facial",
        "tone",
        "dismissive",
      ],
      questions: [
        [
          ["Why did Scott Fahlman suggest using :-)?", "斯科特·法尔曼为什么建议使用 :-)？"],
          ["To mark jokes after a joke was misunderstood", "在一个玩笑被误解后用来标记玩笑"],
          [
            ["To decorate his messages", "用来装饰他的消息"],
            ["To sell a new keyboard", "为了卖新键盘"],
          ],
          [
            '"Suggested using :-) to mark jokes in online messages ... after a joke on a university message board was misunderstood."',
            "在大学留言板上的一个玩笑被误解后，他建议用 :-) 标记网上消息中的玩笑。",
          ],
        ],
        [
          ['What does the word "emoji" mean in Japanese?', '"emoji"在日语里是什么意思？'],
          ["Picture character", "图画文字"],
          [
            ["Emotion", "情感"],
            ["Small face", "小脸"],
          ],
          [
            "\"The word 'emoji' is Japanese, combining 'e', meaning picture, and 'moji', meaning character.\"",
            '"emoji"是日语，由表示图画的"e"和表示文字的"moji"组成。',
          ],
        ],
        [
          ["How do linguists describe the role of emojis?", "语言学家怎样描述表情符号的作用？"],
          ["They work like gestures and facial expressions", "它们像手势和面部表情一样起作用"],
          [
            ["They are a complete new language", "它们是一种完整的新语言"],
            ["They have replaced words", "它们取代了文字"],
          ],
          ['"Instead, they work like gestures and facial expressions in speech."', "它们的作用更像说话时的手势和面部表情。"],
        ],
      ],
    }),
    passage({
      id: "b2-media-subtitles-or-dubbing",
      title: ["Subtitles or dubbing?", "字幕还是配音？"],
      body: `When a film or television series made in one language is shown in another country, there are two main ways to make it understandable. It can be dubbed, which means that the original voices are replaced by actors speaking the local language. Or it can be subtitled, with a translation shown as text at the bottom of the screen. Which method a country chooses says a lot about its history and has interesting effects on its people.

In Europe, countries are divided. Germany, France, Italy and Spain have strong traditions of dubbing. Many German viewers have heard the same German voice actor speak for a particular Hollywood star for decades. In contrast, the Netherlands, the Scandinavian countries and Portugal mainly use subtitles, except for programmes for young children who cannot yet read.

The reasons are in part economic. Dubbing is expensive: it requires translators, voice actors, directors and studios, and the cost is only worth paying when the audience is large. Countries with big populations speaking one language can afford it; smaller language communities usually cannot. Subtitles are much cheaper.

History also played a role. When sound films arrived around 1930, some governments preferred dubbing because it gave them control. In Italy under Mussolini, a law required foreign films to be dubbed into Italian, in part to promote the national language and in part so that dialogue could be changed to remove ideas the government did not like. Once audiences became used to dubbing, the habit continued.

Each method has advantages and disadvantages. Dubbing allows viewers to watch the pictures without reading, which is easier for children, people with poor eyesight and those who find reading difficult. But it loses the original voices, and the movements of the lips do not match the words. Subtitles keep the original performance, but they must shorten what is said, since people read more slowly than actors speak, and they take attention away from the images.

Researchers have found an interesting connection with language learning. People in countries that use subtitles for English language films and television tend to speak better English than those in countries that dub. Of course, other factors also matter, such as the similarity of the local language to English and the way it is taught at school. But studies suggest that years of hearing English while reading a translation helps people learn, especially with listening.

Streaming services have changed the picture. They often offer both dubbed and subtitled versions in many languages, allowing viewers to choose. The global success of series from South Korea, Spain and other countries has shown that many viewers are now ready to read subtitles to enjoy a good story.`,
      names: [
        "Europe",
        "Germany",
        "France",
        "Italy",
        "Spain",
        "German",
        "Hollywood",
        "Netherlands",
        "Scandinavian",
        "Portugal",
        "Mussolini",
        "Italian",
        "Franco",
        "English",
        "South",
        "Korea",
        "Korean",
        "Bong",
        "Joon",
        "Ho",
        "Parasite",
      ],
      glossed: [
        "series",
        "understandable",
        "dubbed",
        "dubbing",
        "subtitled",
        "subtitles",
        "translation",
        "translators",
        "viewers",
        "decades",
        "programmes",
        "studios",
        "populations",
        "promote",
        "dialogue",
        "disadvantages",
        "eyesight",
        "lips",
        "shorten",
        "similarity",
        "streaming",
        "global",
        "overcome",
        "barrier",
      ],
      questions: [
        [
          ["Why do smaller language communities usually use subtitles?", "为什么较小的语言群体通常使用字幕？"],
          ["Dubbing is expensive and only pays when the audience is large", "配音很贵，只有观众多时才划算"],
          [
            ["Their governments ban dubbing", "他们的政府禁止配音"],
            ["Their people cannot hear well", "他们的人听力不好"],
          ],
          [
            '"Dubbing is expensive ... and the cost is only worth paying when the audience is large."',
            "配音很贵，只有观众多的时候才值得付这笔钱。",
          ],
        ],
        [
          ["Why did Mussolini's government require dubbing?", "墨索里尼政府为什么要求配音？"],
          ["To promote Italian and to change dialogue it did not like", "推广意大利语，并修改它不喜欢的对白"],
          [
            ["To help children read", "帮助孩子阅读"],
            ["Because subtitles were too expensive", "因为字幕太贵"],
          ],
          [
            '"In part to promote the national language and in part so that dialogue could be changed to remove ideas the government did not like."',
            "部分是为了推广国语，部分是为了修改对白、删去政府不喜欢的思想。",
          ],
        ],
        [
          ["What connection have researchers found with language learning?", "研究人员发现与语言学习有什么联系？"],
          ["People in countries that use subtitles tend to speak better English", "使用字幕国家的人往往英语更好"],
          [
            ["Dubbing makes people better at English", "配音让人英语更好"],
            ["Watching films stops people learning languages", "看电影妨碍人们学语言"],
          ],
          [
            '"People in countries that use subtitles for English language films and television tend to speak better English than those in countries that dub."',
            "英语影视用字幕的国家的人，英语往往比配音国家的人好。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-first-newspapers",
      title: ["The first newspapers", "最早的报纸"],
      body: `People have always wanted news: about wars, prices, rulers, disasters and the lives of their neighbours. For most of history, news travelled by word of mouth, through visitors, merchants and messengers. Written news, however, has a long history, and the newspaper as we know it is about four hundred years old.

In ancient Rome, the government posted daily notices called the Acta Diurna in public places, recording events such as trials, births, marriages and deaths. In China, during the Han dynasty and later, court reports, often called dibao, were copied and sent to officials around the empire to keep them informed about government decisions. These were not newspapers in the modern sense, because they were produced by the state and intended mainly for officials.

The printing press, developed in Europe by Johannes Gutenberg around 1450, made it possible to produce many copies cheaply. At first, news appeared in single sheets or small pamphlets describing a particular event, such as a battle or a disaster. Merchants also exchanged newsletters written by hand with information about prices, ships and politics.

The first regular printed newspaper is usually considered to be the Relation, published by Johann Carolus in Strasbourg from 1605. Carolus had been producing newsletters written by hand for wealthy customers, and he bought a printing press to produce them more efficiently. Soon, weekly newspapers appeared in other European cities, including Amsterdam, which became an important centre of news because of its trade. The first daily newspaper in English, the Daily Courant, began in London in 1702.

Early newspapers looked very different from modern ones. They had no headlines or photographs, and reports were often arranged by the city from which the news came, sometimes weeks old. Governments watched them with care. In many countries, printers needed a licence, and those who criticised the authorities could be punished. The struggle for freedom of the press became part of the wider struggle for political freedom. In 1791, the First Amendment to the United States Constitution protected the freedom of the press.

In the nineteenth century, new technology transformed newspapers. Printing machines driven by steam could print thousands of copies an hour, the telegraph carried news across continents in minutes, and cheaper paper and rising literacy created a mass audience. Newspapers costing a single penny were sold to working people, and some sold hundreds of thousands of copies a day.

For three centuries, newspapers were the main way most people learned about the world. Today, as people move online and advertising income falls, many newspapers have closed or reduced their staff. But the basic purpose that Carolus served in Strasbourg, collecting news and sharing it regularly with the public, continues in new forms.`,
      names: [
        "Rome",
        "Acta",
        "Diurna",
        "China",
        "Han",
        "Europe",
        "Johannes",
        "Gutenberg",
        "Relation",
        "Johann",
        "Carolus",
        "Strasbourg",
        "European",
        "Amsterdam",
        "English",
        "Daily",
        "Courant",
        "London",
        "England",
        "First",
        "Amendment",
        "United",
        "States",
        "Constitution",
      ],
      glossed: [
        "penny",
        "merchants",
        "messengers",
        "ancient",
        "trials",
        "dynasty",
        "dibao",
        "officials",
        "empire",
        "informed",
        "cheaply",
        "sheets",
        "pamphlets",
        "newsletters",
        "efficiently",
        "headlines",
        "photographs",
        "licence",
        "criticised",
        "authorities",
        "licensing",
        "lapse",
        "transformed",
        "telegraph",
        "continents",
        "literacy",
        "staff",
      ],
      questions: [
        [
          ["Why were the Acta Diurna and dibao not newspapers in the modern sense?", "为什么《每日纪闻》和邸报不算现代意义上的报纸？"],
          ["They were produced by the state mainly for officials", "它们由国家制作，主要给官员看"],
          [
            ["They were written in secret", "它们是秘密写成的"],
            ["They only reported sports", "它们只报道体育"],
          ],
          ['"They were produced by the state and intended mainly for officials."', "它们由国家制作，主要给官员看。"],
        ],
        [
          ["Why did Johann Carolus buy a printing press?", "约翰·卡罗卢斯为什么买印刷机？"],
          ["To produce his newsletters more efficiently", "为了更高效地制作他的新闻信"],
          [
            ["To print books about religion", "为了印宗教书籍"],
            ["To print money", "为了印钱"],
          ],
          ['"He bought a printing press to produce them more efficiently."', "他买了一台印刷机，以便更高效地制作新闻信。"],
        ],
        [
          ["What changed newspapers in the nineteenth century?", "十九世纪是什么改变了报纸？"],
          ["Faster presses, the telegraph and a larger reading public", "更快的印刷机、电报和更多的读者"],
          [
            ["The invention of the radio", "收音机的发明"],
            ["A ban on advertising", "禁止广告"],
          ],
          [
            '"Printing machines driven by steam could print thousands of copies an hour, the telegraph carried news across continents in minutes, and ... rising literacy created a mass audience."',
            "蒸汽印刷机每小时能印数千份，电报几分钟内就把新闻传过大洲，识字率提高造就了大众读者。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-book-of-all-words",
      title: ["The book of all words", "收录所有词语的书"],
      body: `Today, if you want to know what a word means, you can look it up on your phone in seconds. But behind every good dictionary lies an enormous amount of work, and the history of English dictionaries includes some remarkable stories.

Early English dictionaries, in the seventeenth century, mainly explained "hard words", such as terms borrowed from Latin. The first great dictionary of English was published in 1755 by Samuel Johnson. Working mostly alone, with a few assistants, he spent about nine years writing definitions for more than forty thousand words. His great innovation was to illustrate the meaning of each word with quotations from respected writers, showing how the word was actually used. His dictionary remained the most respected dictionary of English for more than a century.

In 1857, members of the Philological Society in London decided that a much larger dictionary was needed, one that would record every word in the English language since about 1150, with its full history: when it first appeared, how its meaning changed and how it was used in different periods. Their plan became the Oxford English Dictionary. The task was so large that it could only be done with help from the public. Volunteers across Britain, the United States and other countries were asked to read books and send in slips of paper, each showing a word in a sentence, with the source and date. Millions of slips arrived.

The editor who did most to complete the work was James Murray, a Scottish teacher who took charge in 1879. He built a special iron shed in his garden, called the Scriptorium, filled with shelves for the slips, and worked there for decades. One of the most productive volunteers was an American doctor, William Chester Minor, who sent in thousands of slips. Murray later discovered that Minor was a patient in a hospital for criminal lunatics, held there after killing a man while mentally ill. The two men became friends.

The dictionary was published in parts, starting in 1884. Murray died in 1915, while working on the letter T. The first complete edition finally appeared in 1928, more than seventy years after the project began. It contained over four hundred thousand words in ten large volumes.

Today, dictionaries are made in a different way. Instead of slips of paper, editors use huge computer databases of real texts, called corpora, containing billions of words from books, newspapers, websites and speech. These show how often words are used and in what contexts. New words, such as "selfie" and "emoji", are added once there is evidence that many people use them. A dictionary is never finished, because language never stops changing.`,
      names: [
        "English",
        "Latin",
        "Samuel",
        "Johnson",
        "Dictionary",
        "Philological",
        "Society",
        "London",
        "Oxford",
        "Britain",
        "United",
        "States",
        "James",
        "Murray",
        "Scottish",
        "Scriptorium",
        "American",
        "William",
        "Chester",
        "Minor",
        "T",
      ],
      glossed: [
        "dictionary",
        "dictionaries",
        "enormous",
        "assistants",
        "definitions",
        "innovation",
        "illustrate",
        "quotations",
        "defined",
        "lexicographer",
        "harmless",
        "drudge",
        "slips",
        "editor",
        "editors",
        "iron",
        "shed",
        "decades",
        "productive",
        "criminal",
        "lunatics",
        "mentally",
        "edition",
        "volumes",
        "databases",
        "corpora",
        "contexts",
        "selfie",
        "emoji",
      ],
      questions: [
        [
          ["What was Samuel Johnson's great innovation?", "塞缪尔·约翰逊的重大创新是什么？"],
          ["Using quotations from writers to show how words were used", "用作家的引文展示词语的用法"],
          [
            ["Writing the dictionary on a computer", "用电脑编写词典"],
            ["Including only hard words", "只收录难词"],
          ],
          [
            '"His great innovation was to illustrate the meaning of each word with quotations from respected writers."',
            "他的重大创新是用知名作家的引文来说明每个词的意义。",
          ],
        ],
        [
          ["How did volunteers help the Oxford English Dictionary?", "志愿者怎样帮助编写《牛津英语词典》？"],
          ["They sent slips of paper showing words in sentences", "他们寄来写有例句的纸条"],
          [
            ["They wrote the definitions", "他们撰写释义"],
            ["They printed the books", "他们印刷书籍"],
          ],
          [
            '"Volunteers ... were asked to read books and send in slips of paper, each showing a word in a sentence, with the source and date."',
            "志愿者被要求读书，并寄来纸条，每张写一个词所在的句子、出处和日期。",
          ],
        ],
        [
          ["How are dictionaries made today?", "如今的词典是怎样编写的？"],
          ["Using huge computer databases of real texts", "使用由真实文本构成的巨大电脑数据库"],
          [
            ["Using slips of paper", "使用纸条"],
            ["By one person working alone", "由一个人单独完成"],
          ],
          [
            '"Editors use huge computer databases of real texts, called corpora, containing billions of words."',
            "编者使用由真实文本构成的巨大电脑数据库，即语料库，其中有数十亿个词。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-wire-that-carried-words",
      title: ["The wire that carried words", "传送文字的电线"],
      body: `Before the nineteenth century, a message could travel no faster than a horse, a ship or a person on foot. News from America took weeks to reach Europe. The electric telegraph changed that. For the first time in history, information could travel almost instantly over great distances.

Several inventors worked on electric telegraphs in the early nineteenth century. In Britain, William Cooke and Charles Wheatstone built a system that moved needles to point at letters, and it was used along railways from 1839. In the United States, Samuel Morse, a painter as well as an inventor, developed a simpler system with his partner Alfred Vail. It sent pulses of electric current along a wire, and the operator at the other end heard them as clicks. Short and long pulses, known as dots and dashes, represented letters. This became known as Morse code.

In 1844, Morse sent a message over a line from Washington to Baltimore. It was a line from the Bible: "What hath God wrought". Within a few years, telegraph lines were spreading across the United States and Europe, often built beside railway lines. Operators became highly skilled, sending and receiving dozens of words a minute.

The greatest challenge was crossing the oceans. In 1858, after several failures, a cable was laid across the floor of the Atlantic Ocean between Ireland and Newfoundland. Queen Victoria sent a message to President James Buchanan, but the cable failed after only a few weeks. A lasting connection was finally achieved in 1866, using the giant steamship Great Eastern to lay the cable. A message that had taken ten days by ship now took minutes. By the end of the century, telegraph cables connected every continent.

The telegraph changed many areas of life. Newspapers could report events from distant places on the same day, and news agencies such as Reuters and the Associated Press grew up to supply them. Prices on stock exchanges in different cities could be compared at once. Railways used the telegraph to control trains on single tracks. Governments used it to send orders to armies and officials far away.

Because messages were charged by the word, people learned to write as briefly as possible, leaving out small words. This "telegraphic" style influenced newspaper headlines and even literature. A telegram usually brought urgent news, good or bad, and in many families it was associated with births, deaths and emergencies.

The telephone, invented in 1876, and later radio gradually replaced the telegraph for many uses. Yet the telegraph laid the foundations of modern communication. The undersea cables that carry internet data today follow many of the same routes as the telegraph cables of the nineteenth century.`,
      names: [
        "America",
        "Europe",
        "Britain",
        "William",
        "Cooke",
        "Charles",
        "Wheatstone",
        "United",
        "States",
        "Samuel",
        "Morse",
        "Alfred",
        "Vail",
        "Washington",
        "Baltimore",
        "Bible",
        "God",
        "Atlantic",
        "Ocean",
        "Ireland",
        "Newfoundland",
        "Queen",
        "Victoria",
        "President",
        "James",
        "Buchanan",
        "Great",
        "Eastern",
        "Reuters",
        "Associated",
        "Press",
        "Victorian",
      ],
      glossed: [
        "code",
        "electric",
        "telegraph",
        "telegraphs",
        "instantly",
        "inventors",
        "needles",
        "railways",
        "railway",
        "pulses",
        "current",
        "operator",
        "operators",
        "clicks",
        "dots",
        "dashes",
        "represented",
        "hath",
        "wrought",
        "highly",
        "skilled",
        "dozens",
        "cable",
        "cables",
        "lasting",
        "giant",
        "steamship",
        "continent",
        "distant",
        "agencies",
        "exchanges",
        "tracks",
        "officials",
        "historians",
        "briefly",
        "telegraphic",
        "headlines",
        "literature",
        "telegram",
        "urgent",
        "associated",
        "emergencies",
        "foundations",
        "communication",
        "undersea",
        "data",
        "routes",
      ],
      questions: [
        [
          ["How did Morse code represent letters?", "摩尔斯电码怎样表示字母？"],
          ["With short and long pulses called dots and dashes", "用称为点和划的长短脉冲"],
          [
            ["With needles pointing at letters", "用指向字母的指针"],
            ["With coloured lights", "用彩色灯光"],
          ],
          ['"Short and long pulses, known as dots and dashes, represented letters."', "长短脉冲，即点和划，代表字母。"],
        ],
        [
          ["What happened to the 1858 Atlantic cable?", "1858 年的大西洋电缆怎样了？"],
          ["It failed after only a few weeks", "它只用了几个星期就坏了"],
          [
            ["It worked for a hundred years", "它用了一百年"],
            ["It was never laid", "它从未铺设"],
          ],
          ['"The cable failed after only a few weeks."', "电缆仅仅几个星期后就坏了。"],
        ],
        [
          ["Why did people write telegrams as briefly as possible?", "人们为什么把电报写得尽量简短？"],
          ["Messages were charged by the word", "电报按字收费"],
          [
            ["Operators could only send ten words", "报务员只能发十个词"],
            ["Long messages were illegal", "长电报是违法的"],
          ],
          [
            '"Because messages were charged by the word, people learned to write as briefly as possible."',
            "因为电报按字收费，人们学会了尽量简短地写。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-media-the-box-in-the-living-room",
      title: ["The box in the living room", "客厅里的盒子"],
      body: `For much of the second half of the twentieth century, television was the centre of family life in many countries. Families gathered in the evening to watch the news, comedies and sport, and millions of people watched the same programmes at the same time. But the invention of television took the work of many people over several decades.

The basic idea, sending moving pictures by electricity, was explored in the nineteenth century. Early systems were mechanical. In 1926, the Scottish inventor John Logie Baird gave the first public demonstration of a working television in London. His system used a spinning disc with holes in it to scan an image, line by line. The pictures were small, dim and only thirty lines high, but faces could be recognised.

Mechanical television soon reached its limits. The future belonged to electronic systems, which used beams of electrons inside glass tubes to create images. In the United States, a young inventor called Philo Farnsworth, who had first imagined the idea as a teenager while ploughing his family farm in lines, transmitted an electronic image in 1927. At the same time, Vladimir Zworykin, a Russian born engineer working for the Radio Corporation of America, developed his own electronic camera.

The British Broadcasting Corporation began a regular high definition television service in London in 1936, though only a few thousand homes had sets. After the war, television spread rapidly, especially in the United States. In 1950, around nine percent of American homes had a set; by 1960, the figure was nearly ninety percent. Colour television became common in rich countries from around 1970. In China, television ownership grew rapidly from around 1980, and the Spring Festival Gala, first broadcast in 1983, became one of the most watched programmes in the world.

Television changed politics, culture and daily life. Political leaders learned that appearance on screen mattered. In 1960, many people who watched the first televised debate between John F. Kennedy and Richard Nixon thought Kennedy had won. Television brought distant events, such as the Moon landing in 1969, watched by hundreds of millions, into ordinary homes. Critics worried that it made people passive and reduced reading and conversation.

In the twenty-first century, the way people watch has changed again. Streaming services allow viewers to choose what to watch and when, and many young people watch more on phones and computers than on a traditional set. Yet large live events, from the Olympic Games to national celebrations, still bring huge audiences together in front of a screen, just as they did when the box in the living room was new.`,
      names: [
        "Scottish",
        "John",
        "Logie",
        "Baird",
        "London",
        "United",
        "States",
        "Philo",
        "Farnsworth",
        "Vladimir",
        "Zworykin",
        "Russian",
        "Radio",
        "Corporation",
        "America",
        "British",
        "Broadcasting",
        "Second",
        "World",
        "War",
        "American",
        "China",
        "Spring",
        "Festival",
        "Gala",
        "F",
        "Kennedy",
        "Richard",
        "Nixon",
        "Moon",
        "Olympic",
        "Games",
      ],
      glossed: [
        "comedies",
        "programmes",
        "decades",
        "electricity",
        "mechanical",
        "demonstration",
        "spinning",
        "disc",
        "scan",
        "dim",
        "recognised",
        "electronic",
        "beams",
        "electrons",
        "tubes",
        "teenager",
        "ploughing",
        "transmitted",
        "legal",
        "broadcasting",
        "broadcast",
        "definition",
        "sets",
        "rapidly",
        "ownership",
        "appearance",
        "televised",
        "distant",
        "landing",
        "consumer",
        "critics",
        "passive",
        "streaming",
        "viewers",
        "celebrations",
        "audiences",
      ],
      questions: [
        [
          ["How did Baird's system scan an image?", "贝尔德的系统怎样扫描图像？"],
          ["With a spinning disc with holes in it", "用一个带孔的旋转圆盘"],
          [
            ["With beams of electrons", "用电子束"],
            ["With a digital camera", "用数码相机"],
          ],
          [
            '"His system used a spinning disc with holes in it to scan an image, line by line."',
            "他的系统用一个带孔的旋转圆盘逐行扫描图像。",
          ],
        ],
        [
          ["How fast did television spread in American homes?", "电视在美国家庭普及得有多快？"],
          ["From about nine percent in 1950 to nearly ninety percent in 1960", "从 1950 年约百分之九到 1960 年近百分之九十"],
          [
            ["From ninety percent to nine percent", "从百分之九十降到百分之九"],
            ["It stayed the same", "一直没有变化"],
          ],
          [
            '"In 1950, around nine percent of American homes had a set; by 1960, the figure was nearly ninety percent."',
            "1950 年约百分之九的美国家庭有电视，到 1960 年这一数字接近百分之九十。",
          ],
        ],
        [
          ["What did critics worry about?", "批评者担心什么？"],
          ["That television made people passive", "电视让人变得被动"],
          [
            ["That sets were too small", "电视机太小"],
            ["That there were too few programmes", "节目太少"],
          ],
          [
            '"Critics worried that it made people passive and reduced reading and conversation."',
            "批评者担心电视让人被动，减少了阅读和交谈。",
          ],
        ],
      ],
    }),
  ],
};
