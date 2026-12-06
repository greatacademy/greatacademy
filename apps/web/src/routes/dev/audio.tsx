import { create, type MessageInitShape } from "@bufbuild/protobuf";
import { TextSchema } from "@ga/proto/common/v1/text_pb";
import { ItemViewSchema, PassageSchema, ProblemViewSchema } from "@ga/proto/learning/v1/learning_pb";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";

import { AnswerInput } from "../../components/AnswerInput.tsx";
import { ItemCard } from "../../components/ItemCard.tsx";
import { Markdown } from "../../components/Markdown.tsx";
import { PassageCard } from "../../components/PassageCard.tsx";
import { listenTo, ProblemPrompt } from "../../components/Problem.tsx";
import { Recorder, RecorderView } from "../../components/Recorder.tsx";
import { Hear, NoVoice, ReadAloud, Sounds } from "../../components/Sounds.tsx";
import { CantSpeak, SpokenText } from "../../components/SpeechFlow.tsx";
import { LiveLevels, MicCheck } from "../../components/TalkParts.tsx";
import { Button, Card } from "../../components/ui.tsx";
import { useI18n } from "../../lib/i18n.tsx";

/**
 * The audio showcase draws every button that plays or records sound in English and Chinese, in each of its states, with
 * real content where it can, so that their look and behavior can be judged side by side. It exists only in development:
 * its samples point at recordings on this machine, and nothing on it reaches the server.
 */
export const Route = createFileRoute("/dev/audio")({
  beforeLoad: () => {
    if (!import.meta.env.DEV) throw notFound();
  },
  // Drawn in the browser only, as the samples' controls are in a lesson: what they show depends on the device.
  ssr: false,
  component: AudioShowcase,
});

type TextInit = MessageInitShape<typeof TextSchema>;

/** both is a text alike in both locales, as one in the language taught. */
const both = (s: string) => ({ en: s, "zh-CN": s });
/** text builds a content text as the server sends it. */
const text = (init: TextInit) => create(TextSchema, init);
const en = (p: string) => `audio/english/${p}`;
const zh = (p: string) => `audio/chinese/${p}`;
/** MISSING is a recording that exists nowhere, which fails as a lost file or a broken network would. */
const MISSING = en("0000000000000000");

// Real samples from content/english and content/chinese. Those marked remote are only in R2: they fail on this machine.
const enPrompt = text({
  values: both("Hi, Tom! How are you?"),
  audio: { en: { paths: [en("db71dba067c2b7a5")] }, "zh-CN": { paths: [en("db71dba067c2b7a5")] } },
});
const enDevicePrompt = text({
  values: {
    en: "Which word is an adjective?\n\n> A heavy rain fell overnight.",
    "zh-CN": "哪个词是形容词？\n\n> A heavy rain fell overnight.",
  },
  speak: { en: "en-US", "zh-CN": "zh-CN" },
});
const zhDevicePrompt = text({
  values: both("葡萄架下，一串串紫色的葡萄又大又圆，像一颗颗亮晶晶的宝石。"),
  speak: both("zh-CN"),
});
const zhRemotePrompt = text({
  values: { en: "Listen and choose the tone you hear.", "zh-CN": "听录音，选出你听到的声调。" },
  audio: { en: { paths: [zh("3883852d9f66bdca")] }, "zh-CN": { paths: [zh("3883852d9f66bdca")] } },
});
const failingPrompt = text({
  values: both("A recording that cannot be loaded."),
  audio: { en: { paths: [MISSING] }, "zh-CN": { paths: [MISSING] } },
});

const choiceProblem = create(ProblemViewSchema, {
  prompt: enDevicePrompt,
  input: {
    kind: {
      case: "choice",
      value: { options: ["heavy", "overnight", "fell", "rain"].map((o) => ({ values: both(o), speak: both("en-US") })) },
    },
  },
});

const hearText = text({
  values: both(
    "Hi, I'm Maya, and I'm here to ask for one change: our school should make afternoon recess fifteen minutes longer.\n\nFirst, longer recess would help us pay attention in class.",
  ),
  speak: both("en-US"),
});

const sayEn = (audio: string, word: string) =>
  `<button type="button" class="say" data-audio="${en(audio)}" aria-label="Listen: ${word}"></button>`;
const sayZh = (audio: string, word: string) =>
  `<button type="button" class="say" data-audio="${zh(audio)}" aria-label="Listen: ${word}"></button>`;
const enExplanation = `- **generous**${sayEn("e957d7777d6e8103", "generous")}: happy to give or share\n- **stubborn**${sayEn("20e8b153185e6e6a", "stubborn")}: not willing to change your mind\n- **timid**${sayEn("2b16a538face0cda", "timid")}: shy and easily frightened`;
const zhExplanation = `- **勇敢**${sayZh("29ce867063d7d747", "勇敢")}：近义词 英勇，反义词 胆小\n- **诚实**${sayZh("f1a6b085edcde419", "诚实")}：近义词 老实，反义词 虚伪\n- **勤劳**${sayZh("f43f905f0cc1ae01", "勤劳")}：近义词 勤快，反义词 懒惰`;

const passages = {
  enRecorded: create(PassageSchema, {
    title: text({ values: { en: "Where Earth's Water Is", "zh-CN": "地球上的水在哪里" } }),
    body: "From space, Earth looks like a blue ball. That is because water covers most of its surface.\n\nOcean water is salty. People cannot drink it, and most farm plants cannot grow with it.",
    audio: en("8886344c225fdc6b"),
  }),
  enAccent: create(PassageSchema, {
    title: text({ values: { en: "Why We Forget", "zh-CN": "我们为什么会忘记" } }),
    body: "Have you ever studied hard for a test and then forgotten almost everything a week later? You are not alone.",
    audio: en("737fc10f27d5a61c"),
    accent: text({ values: { en: "Australian accent", "zh-CN": "澳大利亚口音" } }),
  }),
  zhDevice: create(PassageSchema, {
    title: text({ values: { en: "Laughter Fills Our Home", "zh-CN": "笑声满我家" } }),
    body: "太阳下山了，\n爸爸回到家。\n妈妈做好饭，\n奶奶端上茶。\n哥哥写完字，\n妹妹画完画。\n全家坐桌前，\n笑声满我家。",
    illustration: "illustrations/chinese/cover-chinese-reading-1-home",
    speak: "zh-CN",
  }),
  zhRemote: create(PassageSchema, {
    title: text({ values: { en: "Grandma on the Screen", "zh-CN": "电脑上的奶奶" } }),
    body: "每个星期天早上，我都在电脑上和奶奶说话。我这里是早上，奶奶那里已经是晚上了。",
    audio: zh("00fb4a92c8a33c71"),
  }),
};

const items = {
  enRecorded: create(ItemViewSchema, {
    text: "hello",
    gloss: text({ values: { en: "a word you say when you meet someone", "zh-CN": "你好（见面时说）" } }),
    details: text({ values: both('- When we meet, we say hello. When we go, we say goodbye.\n- The phone rings. "Hello? Who is it?"') }),
    audio: [en("3bdcc477d82dd559")],
    say: "hello",
    sayLang: "en-US",
  }),
  enDevice: create(ItemViewSchema, {
    text: "close",
    gloss: text({ values: { en: "to shut a door, a book or a box", "zh-CN": "关上；合上" } }),
    details: text({ values: both("- It's cold. Please close the door.\n- Close your eyes and go to sleep.") }),
    picture: "illustrations/english/word-close",
    say: "close",
    sayLang: "en-US",
  }),
  zhRecorded: create(ItemViewSchema, {
    text: "起床",
    reading: "qǐchuáng",
    gloss: text({ values: { en: "to get up", "zh-CN": "睡醒后离开被窝" } }),
    details: text({ values: both("早上七点，我按时**起床**，穿好衣服。") }),
    picture: "illustrations/chinese/word-8d77-5e8a",
    audio: [zh("50c033acb920e3aa")],
    say: "起床",
    sayLang: "zh-CN",
  }),
  zhDevice: create(ItemViewSchema, {
    text: "醒来",
    reading: "xǐnglái",
    gloss: text({ values: { en: "to wake up", "zh-CN": "睡觉后睁眼不睡了" } }),
    details: text({ values: both("早上我一**醒来**，就听见窗外的小鸟在唱歌。") }),
    picture: "illustrations/chinese/word-9192-6765",
    say: "醒来",
    sayLang: "zh-CN",
  }),
  zhCharacter: create(ItemViewSchema, {
    text: "你",
    reading: "nǐ",
    details: text({ values: both("你好、你们、你的") }),
    say: "你好",
    sayLang: "zh-CN",
  }),
  silent: create(ItemViewSchema, {
    text: "埃",
    reading: "āi",
    gloss: text({ values: { en: "dust (in old texts)", "zh-CN": "尘土" } }),
  }),
};

const spoken = {
  enRead: create(ProblemViewSchema, {
    prompt: text({ values: { en: "Read the sentence aloud.", "zh-CN": "大声朗读这个句子。" } }),
    input: { kind: { case: "speech", value: { language: "en-US", mode: "read", text: "Ten and four is fourteen.", maxSeconds: 10 } } },
  }),
  enRepeat: create(ProblemViewSchema, {
    prompt: text({ values: { en: "Listen, then say the word.", "zh-CN": "听录音，然后说出这个词。" } }),
    listen: [en("466f3a89ca068c36")],
    input: { kind: { case: "speech", value: { language: "en-US", mode: "repeat", text: "fourteen", maxSeconds: 5 } } },
  }),
  enSay: create(ProblemViewSchema, {
    prompt: text({
      values: {
        en: "Listen to the question, then answer it aloud in a full sentence with *China*.\n\n**Where are you from?**",
        "zh-CN": "听问题，然后用 *China* 完整地大声回答。\n\n**Where are you from?**",
      },
    }),
    input: { kind: { case: "speech", value: { language: "en-US", mode: "say", maxSeconds: 12 } } },
  }),
  zhRead: create(ProblemViewSchema, {
    prompt: text({ values: { en: "Read aloud:", "zh-CN": "朗读：" } }),
    input: {
      kind: {
        case: "speech",
        value: { language: "zh-CN", mode: "read", text: "葡萄架下，一串串紫色的葡萄又大又圆，像一颗颗亮晶晶的宝石。", maxSeconds: 17 },
      },
    },
  }),
  zhRepeat: create(ProblemViewSchema, {
    prompt: text({ values: { en: "Listen, then say it.", "zh-CN": "听录音，然后跟着说。" } }),
    listen: [zh("cc5a1054d7b13b44")],
    input: { kind: { case: "speech", value: { language: "zh-CN", mode: "repeat", text: "您好 nínhǎo", maxSeconds: 5 } } },
  }),
  zhSay: create(ProblemViewSchema, {
    prompt: text({
      values: {
        en: "Listen to the question, then answer it aloud in a whole sentence: **Noodles.**",
        "zh-CN": "听问题，然后用一个完整的句子大声回答：**面。**",
      },
    }),
    input: { kind: { case: "speech", value: { language: "zh-CN", mode: "say", maxSeconds: 10 } } },
  }),
};

/** words are the page's own texts, which describe the samples: the samples' texts come from the content and the app. */
const words = {
  en: {
    title: "Audio controls",
    intro:
      "Every button that plays or records sound in English and Chinese, in each of its states. Press them: the playing look shows while a sound plays. Samples marked remote have their recordings only in the cloud, so on this machine they fall into the failure state.",
    language: "中文",
    where: "Where: ",
    readAloud: "Read aloud (ReadAloud)",
    readAloudNote:
      "Under an explanation or a passage without a recording, and as a small button beside a prompt to read the question. It plays the recordings, or reads with the device's voice.",
    recorded: "With a recording",
    deviceEn: "Device voice, English",
    deviceZh: "Device voice, Chinese",
    compact: "Compact, beside each option of a choice",
    remote: "Recording in the cloud only (remote): fails here, plays when deployed",
    failing: "Recording that cannot load: press it to see the failure",
    whereLesson: "Lesson and review prompts, worked examples, explanations",
    whereChoice: "Choice questions whose options are in the language taught",
    hear: "Hear without seeing (Hear)",
    hearNote: "A speech the problem is about, read by the device and not shown. Without a voice on the device, the text shows instead.",
    hearOn: "The device has a voice",
    hearOff: "The device has no voice",
    whereHear: "Listening problems in English: following a speaker",
    sounds: "Rows of recordings (Sounds)",
    soundsNote: "After an answer, the word and its sentence; in a listening problem, what to listen to, as the step's main button. Only one plays at a time.",
    wordSentence: "English: a word and its sentence",
    phonics: "English phonics: the word and its sounds one at a time",
    many: "English: several words",
    zhWords: "Chinese: words and a character",
    listenOne: "Listening problem, one recording",
    listenTwo: "Listening problem, two recordings",
    zhListen: "Chinese listening problem",
    rowFailing: "A row with a recording that cannot load",
    whereSolution: "Feedback after an answer",
    whereListen: "Listening problems",
    inline: "Play buttons inside a text",
    inlineNote: "Beside a word of a lesson's explanation; one plays at a time, and pressing again stops it.",
    passages: "Reading passages",
    passagesNote: "A recording gets a player that can pause and seek; a passage without one, the read-aloud button.",
    enRecorded: "English, recorded",
    enAccent: "English, recorded in an accent",
    zhDevice: "Chinese, read by the device",
    zhRemote: "Chinese, recorded (remote)",
    whereReading: "Reading tasks",
    byHeart: "By Heart cards",
    byHeartNote:
      "The round button plays the item's recordings or says it with the device's voice; after an answer it plays once by itself.",
    itemEnRecorded: "English word, recorded, no picture",
    itemEnDevice: "English word, device voice, with picture",
    itemZhRecorded: "Chinese word, recorded, with picture",
    itemZhDevice: "Chinese word, device voice, with picture",
    itemZhCharacter: "Chinese character, device voice",
    itemSilent: "Nothing to hear: no button",
    whereByHeart: "By Heart sessions and the list of items",
    recorder: "Recorder",
    recorderNote: "Every spoken answer: speaking questions, spoken writing.",
    idle: "Ready",
    busy: "Ready, while busy",
    recording: "Recording, 3 s in",
    nearEnd: "Recording, quiet, near the limit",
    recordedState: "Recorded: listen back, record again or submit",
    sending: "Recorded, being sent",
    live: "Working recorder: records with your microphone; Submit only says how long it was",
    sent: (s: number) => `Recorded ${s.toFixed(1)} s, not sent anywhere.`,
    problems: "Microphone problems",
    insecure: "Not on a secure page",
    denied: "Permission denied",
    silent: "The microphone hears nothing",
    error: "Something else went wrong",
    serverAgain: "The server asks for another recording",
    short: "Nothing heard",
    unclear: "Words not made out",
    failed: "Could not be heard just now",
    speech: "Spoken questions",
    speechNote:
      'As a learner sees them: the prompt, what to say, the recorder, the time left and "Can\'t speak now", which here does nothing (in a lesson it turns speaking off for today).',
    enRead: "English, read aloud",
    enRepeat: "English, listen and repeat",
    enSay: "English, answer in your own words",
    zhRead: "Chinese, read aloud",
    zhRepeat: "Chinese, listen and repeat",
    zhSay: "Chinese, answer in your own words",
    writing: "Spoken writing",
    writingNote: "Where a young writer may say a piece instead of typing it.",
    writingSpoken: "Spoken",
    writingTyped: "Typed, after choosing to type what is said",
    talk: "Conversations",
    talkNote: "The microphone check before a conversation with the tutor, and how loud each side is while it goes on.",
    micOff: "Before the microphone is on",
    micOn: "Microphone on",
    micUnavailable: "Microphone on, conversation not available",
    liveTutor: "Live, the tutor speaking",
    liveYou: "Live, you speaking",
    whereTalk: "Conversations on the Learn path",
  },
  "zh-CN": {
    title: "音频按钮",
    intro:
      "英语和语文里所有播放或录制声音的按钮，逐一列出各种状态。点击即可试听，播放时会显示播放中的样子。标有“远端”的样例，录音只在云端，在本机会进入失败状态。",
    language: "English",
    where: "出现在：",
    readAloud: "朗读按钮（ReadAloud）",
    readAloudNote: "在讲解或没有录音的文章下方；在题目旁是读题的小按钮。有录音就播放录音，否则用设备语音朗读。",
    recorded: "有录音",
    deviceEn: "设备语音，英文",
    deviceZh: "设备语音，中文",
    compact: "紧凑样式，选择题每个选项旁",
    remote: "录音只在云端（远端）：本机失败，部署后可播放",
    failing: "无法加载的录音：点击查看失败状态",
    whereLesson: "课程和复习的题目、例题、讲解",
    whereChoice: "选项是所学语言的选择题",
    hear: "只听不看（Hear）",
    hearNote: "题目所问的讲话，由设备朗读、不显示文字。设备没有语音时，改为显示文字。",
    hearOn: "设备有语音",
    hearOff: "设备没有语音",
    whereHear: "英语听力题：听懂讲话者的观点",
    sounds: "录音按钮行（Sounds）",
    soundsNote: "答题后，播放词和例句；听力题里，是要听的录音，作为这一步的主按钮。同一时间只播放一个。",
    wordSentence: "英语：词和例句",
    phonics: "英语拼读：整词和逐个发音",
    many: "英语：多个词",
    zhWords: "语文：词语和单字",
    listenOne: "听力题，一段录音",
    listenTwo: "听力题，两段录音",
    zhListen: "语文听力题",
    rowFailing: "含有无法加载录音的一行",
    whereSolution: "答题后的反馈",
    whereListen: "听力题",
    inline: "文中的播放按钮",
    inlineNote: "在课程讲解的词语旁；同一时间只播放一个，再按一次停止。",
    passages: "阅读文章",
    passagesNote: "有录音的文章显示可暂停、可拖动的播放器；没有录音的显示朗读按钮。",
    enRecorded: "英语，有录音",
    enAccent: "英语，有口音的录音",
    zhDevice: "语文，设备朗读",
    zhRemote: "语文，有录音（远端）",
    whereReading: "阅读任务",
    byHeart: "熟记卡片",
    byHeartNote: "圆形按钮播放这一项的录音，或用设备语音读出；答题后会自动播放一次。",
    itemEnRecorded: "英语单词，有录音，无图",
    itemEnDevice: "英语单词，设备语音，有图",
    itemZhRecorded: "语文词语，有录音，有图",
    itemZhDevice: "语文词语，设备语音，有图",
    itemZhCharacter: "语文单字，设备语音",
    itemSilent: "没有可听的：不显示按钮",
    whereByHeart: "熟记练习和条目列表",
    recorder: "录音器",
    recorderNote: "所有口头作答：口语题、口头写作。",
    idle: "待录音",
    busy: "待录音，正忙",
    recording: "录音中，第 3 秒",
    nearEnd: "录音中，声音很小，接近上限",
    recordedState: "已录好：回放、重录或提交",
    sending: "已录好，正在发送",
    live: "可用的录音器：用你的麦克风录音；提交只显示时长",
    sent: (s: number) => `录了 ${s.toFixed(1)} 秒，没有发送到任何地方。`,
    problems: "麦克风问题",
    insecure: "不在安全页面上",
    denied: "权限被拒绝",
    silent: "麦克风没有声音",
    error: "其他错误",
    serverAgain: "服务器要求重录",
    short: "没有听到声音",
    unclear: "没听清",
    failed: "刚才没能听取",
    speech: "口语题",
    speechNote:
      "学生看到的完整样子：题目、要说的内容、录音器、剩余时间和“现在不方便说话”。这里的该按钮不起作用（在课程中会关闭今天的口语）。",
    enRead: "英语，朗读",
    enRepeat: "英语，听后跟读",
    enSay: "英语，自己回答",
    zhRead: "语文，朗读",
    zhRepeat: "语文，听后跟读",
    zhSay: "语文，自己回答",
    writing: "口头写作",
    writingNote: "低年级学生可以把一段话说出来，而不必打字。",
    writingSpoken: "口述",
    writingTyped: "选择打字后",
    talk: "口语对话",
    talkNote: "与老师对话前的麦克风检查，以及对话中双方的音量。",
    micOff: "开启麦克风前",
    micOn: "麦克风已开启",
    micUnavailable: "麦克风已开启，但对话不可用",
    liveTutor: "对话中，老师在说",
    liveYou: "对话中，你在说",
    whereTalk: "学习路径上的口语对话",
  },
} as const;

/** RECORD_* are the server's own requests for another recording (libs/api/src/speech.ts). */
const AGAIN = {
  short: { en: "We could not hear you. Press record, speak, then press stop.", "zh-CN": "我们没有听到声音。请按下录音，说完后再按停止。" },
  unclear: {
    en: "We could not make out the words. Find a quiet place, hold the device close, and try again.",
    "zh-CN": "我们没听清。请到安静的地方，把设备靠近一些，再试一次。",
  },
  failed: { en: "We could not hear that just now. Please try again.", "zh-CN": "刚才没能听取录音，请再试一次。" },
};

const noop = () => undefined;
/** still are the handlers of a recorder drawn in one state, which do nothing. */
const still = { onRecord: noop, onStop: noop, onPlay: noop, onSend: noop };

function AudioShowcase() {
  const { locale, setLocale, m, tx } = useI18n();
  const w = words[locale];
  const [choice, setChoice] = useState("");
  const [sent, setSent] = useState<number>();
  return (
    <div className="mx-auto max-w-3xl space-y-10 pb-24">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">{w.title}</h1>
          <Button variant="secondary" onClick={() => setLocale(locale === "en" ? "zh-CN" : "en")}>
            {w.language}
          </Button>
        </div>
        <p className="text-muted">{w.intro}</p>
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {(
            [
              ["read-aloud", w.readAloud],
              ["hear", w.hear],
              ["sounds", w.sounds],
              ["inline", w.inline],
              ["passages", w.passages],
              ["by-heart", w.byHeart],
              ["recorder", w.recorder],
              ["speech", w.speech],
              ["writing", w.writing],
              ["talk", w.talk],
            ] as const
          ).map(([id, label]) => (
            <a key={id} href={`#${id}`} className="text-accent hover:underline">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <Section id="read-aloud" title={w.readAloud} note={w.readAloudNote} where={`${w.where}${w.whereLesson}`}>
        <Sample label={w.recorded}>
          <Markdown source={tx(enPrompt)} />
          <ReadAloud text={enPrompt} />
        </Sample>
        <Sample label={w.deviceEn}>
          <Markdown source={tx(enDevicePrompt)} />
          <ReadAloud text={enDevicePrompt} />
        </Sample>
        <Sample label={w.deviceZh}>
          <Markdown source={tx(zhDevicePrompt)} />
          <ReadAloud text={zhDevicePrompt} />
        </Sample>
        <Sample label={`${w.compact} · ${w.where}${w.whereChoice}`}>
          <ProblemPrompt problem={choiceProblem} answering />
          <AnswerInput problem={choiceProblem} value={choice} onChange={setChoice} onSubmit={noop} disabled={false} />
        </Sample>
        <Sample label={w.remote}>
          <Markdown source={tx(zhRemotePrompt)} />
          <ReadAloud text={zhRemotePrompt} />
        </Sample>
        <Sample label={w.failing}>
          <ReadAloud text={failingPrompt} />
        </Sample>
      </Section>

      <Section id="hear" title={w.hear} note={w.hearNote} where={`${w.where}${w.whereHear}`}>
        <Sample label={w.hearOn}>
          <Hear text={hearText} />
        </Sample>
        <Sample label={w.hearOff}>
          <NoVoice text={tx(hearText)} />
        </Sample>
      </Section>

      <Section id="sounds" title={w.sounds} note={w.soundsNote} where={`${w.where}${w.whereSolution}; ${w.whereListen}`}>
        <Sample label={w.wordSentence}>
          <Sounds
            sounds={[
              { text: "hi", audio: en("6d9ee6a8b3a96cb2") },
              { text: "Hi, Tom! How are you?", audio: en("db71dba067c2b7a5") },
            ]}
          />
        </Sample>
        <Sample label={w.phonics}>
          <div className="space-y-2">
            <Sounds
              sounds={[
                { text: "shell", audio: en("f4cbb064549ab917") },
                { text: "sh-e-ll", audio: en("be8c1c982668da4a") },
              ]}
            />
            <Sounds
              sounds={[
                { text: "crab", audio: en("e623f9a6efe5ca3b") },
                { text: "c-r-a-b", audio: en("f949abbdc61c3641") },
              ]}
            />
          </div>
        </Sample>
        <Sample label={w.many}>
          <Sounds
            sounds={[
              { text: "tree", audio: en("6eea1604233b7cd9") },
              { text: "feet", audio: en("4665fd039856b675") },
              { text: "bag", audio: en("c3a6131a371ef76b") },
            ]}
          />
        </Sample>
        <Sample label={w.zhWords}>
          <Sounds
            sounds={[
              { text: "喜欢", audio: zh("ea1dba99572ce772") },
              { text: "起床", audio: zh("50c033acb920e3aa") },
              { text: "舒服", audio: zh("e082ef071a1b2f36") },
              { text: "埃", audio: zh("b2117b4ba9d6a5ee") },
            ]}
          />
        </Sample>
        <Sample label={w.listenOne}>
          <Sounds sounds={listenTo([en("466f3a89ca068c36")], m.listenRecording)} primary />
        </Sample>
        <Sample label={w.listenTwo}>
          <Sounds sounds={listenTo([en("f7df6b7b17eeb875"), en("ca2f7af4c997ccc4")], m.listenRecording)} primary />
        </Sample>
        <Sample label={w.zhListen}>
          <Sounds sounds={listenTo([zh("cc5a1054d7b13b44")], m.listenRecording)} primary />
        </Sample>
        <Sample label={w.rowFailing}>
          <Sounds
            sounds={[
              { text: "hi", audio: en("6d9ee6a8b3a96cb2") },
              { text: "lost", audio: MISSING },
            ]}
          />
        </Sample>
      </Section>

      <Section id="inline" title={w.inline} note={w.inlineNote} where={`${w.where}${w.whereLesson}`}>
        <Sample label="English">
          <Markdown source={enExplanation} />
        </Sample>
        <Sample label="语文">
          <Markdown source={zhExplanation} />
        </Sample>
      </Section>

      <Section id="passages" title={w.passages} note={w.passagesNote} where={`${w.where}${w.whereReading}`}>
        <Sample label={w.enRecorded} bare>
          <PassageCard passage={passages.enRecorded} />
        </Sample>
        <Sample label={w.enAccent} bare>
          <PassageCard passage={passages.enAccent} />
        </Sample>
        <Sample label={w.zhDevice} bare>
          <PassageCard passage={passages.zhDevice} />
        </Sample>
        <Sample label={w.zhRemote} bare>
          <PassageCard passage={passages.zhRemote} />
        </Sample>
      </Section>

      <Section id="by-heart" title={w.byHeart} note={w.byHeartNote} where={`${w.where}${w.whereByHeart}`}>
        <Sample label={w.itemEnRecorded} bare>
          <ItemCard item={items.enRecorded} />
        </Sample>
        <Sample label={w.itemEnDevice} bare>
          <ItemCard item={items.enDevice} />
        </Sample>
        <Sample label={w.itemZhRecorded} bare>
          <ItemCard item={items.zhRecorded} />
        </Sample>
        <Sample label={w.itemZhDevice} bare>
          <ItemCard item={items.zhDevice} />
        </Sample>
        <Sample label={w.itemZhCharacter} bare>
          <ItemCard item={items.zhCharacter} />
        </Sample>
        <Sample label={w.itemSilent} bare>
          <ItemCard item={items.silent} />
        </Sample>
      </Section>

      <Section id="recorder" title={w.recorder} note={w.recorderNote}>
        <Sample label={w.idle}>
          <RecorderView max={10} busy={false} state="idle" {...still} />
        </Sample>
        <Sample label={w.busy}>
          <RecorderView max={10} busy state="idle" {...still} />
        </Sample>
        <Sample label={w.recording}>
          <RecorderView max={10} busy={false} state="recording" seconds={3} level={0.55} {...still} />
        </Sample>
        <Sample label={w.nearEnd}>
          <RecorderView max={10} busy={false} state="recording" seconds={9} level={0.08} {...still} />
        </Sample>
        <Sample label={w.recordedState}>
          <RecorderView max={10} busy={false} state="recorded" {...still} />
          <p className="text-xs text-muted">{m.speechMinutesLeft(12)}</p>
        </Sample>
        <Sample label={w.sending}>
          <RecorderView max={10} busy state="recorded" {...still} />
        </Sample>
        <Sample label={w.live}>
          <Recorder max={10} busy={false} onStart={() => setSent(undefined)} onSend={(wav) => setSent((wav.byteLength - 44) / 32000)} />
          {sent !== undefined && <p className="text-sm text-good">{w.sent(sent)}</p>}
        </Sample>
        <h3 className="pt-2 text-sm font-semibold">{w.problems}</h3>
        <Sample label={w.insecure}>
          <RecorderView max={10} busy={false} state="idle" problem={m.micInsecure} {...still} />
        </Sample>
        <Sample label={w.denied}>
          <RecorderView max={10} busy={false} state="idle" problem={m.micDenied} {...still} />
        </Sample>
        <Sample label={w.silent}>
          <RecorderView
            max={10}
            busy={false}
            state="recording"
            seconds={4}
            level={0}
            problem={m.micSilent("MacBook Pro Microphone")}
            {...still}
          />
        </Sample>
        <Sample label={w.error}>
          <RecorderView max={10} busy={false} state="idle" problem={m.error} {...still} />
        </Sample>
        <h3 className="pt-2 text-sm font-semibold">{w.serverAgain}</h3>
        {(["short", "unclear", "failed"] as const).map((k) => (
          <Sample key={k} label={w[k]}>
            <RecorderView max={10} busy={false} state="idle" {...still} />
            <p className="text-sm text-bad">{AGAIN[k][locale]}</p>
          </Sample>
        ))}
      </Section>

      <Section id="speech" title={w.speech} note={w.speechNote}>
        {(
          [
            ["enRead", w.enRead],
            ["enRepeat", w.enRepeat],
            ["enSay", w.enSay],
            ["zhRead", w.zhRead],
            ["zhRepeat", w.zhRepeat],
            ["zhSay", w.zhSay],
          ] as const
        ).map(([k, label]) => {
          const problem = spoken[k];
          const input = problem.input?.kind.case === "speech" ? problem.input.kind.value : undefined;
          return (
            <Sample key={k} label={label} bare>
              <Card className="space-y-6">
                <ProblemPrompt problem={problem} answering />
                {input && (
                  <div className="space-y-4">
                    <SpokenText input={input} />
                    <RecorderView max={input.maxSeconds} busy={false} state="idle" {...still} />
                    <p className="text-xs text-muted">{m.speechMinutesLeft(12)}</p>
                    <CantSpeak onClick={noop} />
                  </div>
                )}
              </Card>
            </Sample>
          );
        })}
      </Section>

      <Section id="writing" title={w.writing} note={w.writingNote}>
        <Sample label={w.writingSpoken} bare>
          <Card className="space-y-3">
            <RecorderView max={120} busy={false} state="idle" {...still} />
          </Card>
        </Sample>
        <Sample label={w.writingTyped} bare>
          <Card className="space-y-3">
            <p className="text-sm text-muted">{m.typeWhatIsSaid}</p>
            <textarea
              aria-label={m.yourAnswer}
              rows={4}
              className="w-full resize-y rounded-lg border border-line bg-surface px-3 py-2 text-lg leading-relaxed outline-none focus:border-accent focus:ring-2 focus:ring-accent/25"
            />
          </Card>
        </Sample>
      </Section>

      <Section id="talk" title={w.talk} note={w.talkNote} where={`${w.where}${w.whereTalk}`}>
        <Sample label={w.micOff} bare>
          <MicCheck on={false} level={0} available onAllow={noop} onBegin={noop} />
        </Sample>
        <Sample label={w.micOn} bare>
          <MicCheck on level={0.4} available onAllow={noop} onBegin={noop} />
        </Sample>
        <Sample label={w.micUnavailable} bare>
          <MicCheck on level={0.25} available={false} note={m.speechTooShort} onAllow={noop} onBegin={noop} />
        </Sample>
        <Sample label={w.liveTutor} bare>
          <Card>
            <LiveLevels tutor={0.7} you={0.05} />
          </Card>
        </Sample>
        <Sample label={w.liveYou} bare>
          <Card>
            <LiveLevels tutor={0} you={0.6} />
          </Card>
        </Sample>
      </Section>
    </div>
  );
}

/** Section is one kind of control: its name, what it is for, where it appears, and its samples. */
function Section({ id, title, note, where, children }: { id: string; title: string; note: string; where?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 space-y-4">
      <div className="space-y-1 border-b border-line pb-2">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted">{note}</p>
        {where && <p className="text-xs text-muted">{where}</p>}
      </div>
      {children}
    </section>
  );
}

/** Sample is one state of a control with its name; bare, the control brings its own card. */
function Sample({ label, bare = false, children }: { label: string; bare?: boolean; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <div className="text-xs font-medium tracking-wide text-muted uppercase">{label}</div>
      {bare ? children : <Card className="space-y-3 p-4">{children}</Card>}
    </div>
  );
}
