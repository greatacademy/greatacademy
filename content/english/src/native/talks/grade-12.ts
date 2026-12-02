// Grade 12, SL.11-12.5: make strategic use of digital media (textual, graphical, audio, visual and interactive
// elements) in presentations to enhance understanding of findings, reasoning and evidence and to add interest. The
// learner presents findings about a risk, defines its key term and says what each slide shows and why it is there.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Present findings with digital media: what does a '100-year flood' really mean?",
    source:
      "Notes:\n- a 100-year flood is a flood with a 1 percent chance of happening in any given year\n- it does not mean the flood happens once every 100 years\n- over a 30-year period, the chance of at least one such flood is about 26 percent\nMedia you could show: a slide with the definition; a bar of 100 squares with one shaded; a chart of the chance over 30 years; a photo of a flooded street",
    model:
      "My presentation is about a term that misleads many homeowners: the 100-year flood. On my first slide, I show the definition, because everything depends on it. A 100-year flood is a flood with a one percent chance of happening in any given year. It does not mean it happens once a century. To make one percent concrete, my next slide shows a bar of one hundred squares with a single square shaded. That is the chance each year. But risk adds up. My chart shows how the chance grows over time. Over thirty years, the length of a typical home loan, the chance of at least one such flood is about twenty-six percent, roughly one in four. I end with a photo of a flooded street, not to frighten you, but to remind you that one in four is not rare.",
  },
  {
    task: "Present findings with digital media: how dangerous is texting while driving?",
    source:
      "Notes:\n- the US National Highway Traffic Safety Administration notes that reading or sending a text takes your eyes off the road for about 5 seconds\n- at 55 miles per hour (about 90 kilometers per hour), that is like driving the length of a football field with your eyes closed\n- distraction is a factor in thousands of deaths on US roads each year\nMedia you could show: an animation of a car moving the length of a field in 5 seconds; a timer counting 5 seconds; a short quote from the agency",
    model:
      "Today I want to show you exactly what five seconds means on the road. According to the US National Highway Traffic Safety Administration, reading or sending a text takes your eyes off the road for about five seconds. That sounds short, so I will make it visible. My first slide is a timer. Please watch it count five seconds in silence. That is how long a texting driver is not looking. Next, I show a short animation of a car crossing a football field. At fifty-five miles per hour, or about ninety kilometers per hour, five seconds is like driving the whole length of a field with your eyes closed. I chose an animation because distance is easier to feel when you see it. My last slide quotes the agency's finding that distraction is a factor in thousands of deaths every year.",
  },
  {
    task: "Present findings with digital media: why are doctors worried about antibiotic resistance?",
    source:
      "Notes:\n- antibiotic resistance happens when bacteria change so that antibiotics no longer kill them\n- the World Health Organization calls it one of the top global public health threats\n- using antibiotics when they are not needed, for example for viral colds, speeds it up\nMedia you could show: a slide with the definition; a simple animation of bacteria surviving and multiplying; a quote from the WHO; a list of what listeners can do",
    model:
      "My topic is antibiotic resistance, and I will start by defining it, because the term is often misunderstood. My first slide reads: antibiotic resistance happens when bacteria change so that antibiotics no longer kill them. Notice that it is the bacteria that become resistant, not people. To show how this happens, my next slide is a short animation. A population of bacteria is treated, most die, but a few resistant ones survive and multiply until they fill the screen. The animation shows in ten seconds what a paragraph struggles to explain. Then I show a quote: the World Health Organization calls resistance one of the top global public health threats. Finally, I list what we can do. Using antibiotics when they are not needed, for example for colds caused by viruses, speeds resistance up, so do not ask for them unless a doctor says they will help.",
  },
  {
    task: "Present findings with digital media: how much has the sea level risen?",
    source:
      "Notes:\n- global average sea level has risen about 20 centimeters since 1900\n- the rise has been getting faster in recent decades\n- causes include melting glaciers and ice sheets and warmer water expanding\n- a small rise makes storm floods reach farther inland\nMedia you could show: a line graph of sea level since 1900; a ruler showing 20 centimeters; a before-and-after map of a coastal town during a storm",
    model:
      "My presentation is about rising seas, and I will use three visuals to explain the findings. First, a line graph of global average sea level since 1900. The line climbs about twenty centimeters, and you can see it getting steeper in recent decades. That steepening is the most important finding, so I have marked it in red. Second, because twenty centimeters may sound small, I hold up a ruler of that length. Many people expect a dramatic number, so I want you to see the real one. Third, I show why a small rise matters. A before-and-after map of a coastal town shows how far a storm flood reaches with and without that extra twenty centimeters. The difference is several streets. The causes are melting glaciers and ice sheets, and warmer water expanding. A small rise in the average becomes a big change during a storm.",
  },
  {
    task: "Present findings with digital media: how many people breathe polluted air?",
    source:
      "Notes:\n- fine particles, called PM2.5, are particles smaller than 2.5 micrometers, small enough to reach deep into the lungs\n- in 2022 the World Health Organization reported that 99 percent of the world's population lives where air quality exceeds its guideline limits\n- pollution is often worst in fast-growing cities\nMedia you could show: an image comparing a PM2.5 particle with a human hair; a world map of pollution levels; a live air quality index for your city",
    model:
      "My topic is air pollution, and specifically the tiny particles called PM2.5. Let me define the term with an image. On this slide, a single human hair is shown next to a PM2.5 particle, which is smaller than 2.5 micrometers. The particle is a tiny dot beside the hair. That is why it matters: it is small enough to reach deep into the lungs. Next, my main finding. In 2022, the World Health Organization reported that 99 percent of the world's population lives where air quality exceeds its guideline limits. To show where it is worst, I use a world map colored by pollution level. You can see the darkest areas around fast-growing cities. Finally, I open a live air quality index for our own city, because a global finding means more when you see today's number for the air you are breathing.",
  },
  {
    task: "Present findings with digital media: can headphones damage hearing?",
    source:
      "Notes:\n- the World Health Organization estimated in 2022 that over 1 billion young people are at risk of hearing loss from unsafe listening\n- the risk depends on both how loud and how long\n- hearing damage from noise is permanent\n- many phones can show how loud and how long you have been listening\nMedia you could show: a chart of safe listening time at different volumes; a short audio clip of muffled speech; a screenshot of a phone's hearing settings",
    model:
      "Over one billion young people may be at risk of hearing loss. That is the estimate the World Health Organization published in 2022, and it is why I chose this topic. The key idea is that risk depends on two things together: how loud and how long. My chart shows this clearly. As the volume rises, the safe listening time drops sharply, from hours to minutes. A chart works here because the relationship is a curve, and a curve is hard to describe in words. Next, I play a short audio clip of speech as a person with noise damage might hear it, muffled and unclear. I use audio because hearing loss is about sound, and the clip makes it real. Hearing damage from noise is permanent. Finally, a screenshot shows where your phone tracks your listening, so you can check your own numbers today.",
  },
  {
    task: "Present findings with digital media: why do doctors aim for 95 percent measles vaccination?",
    source:
      "Notes:\n- measles is one of the most contagious diseases; one person can infect many others who are not immune\n- herd immunity means enough people are immune that the disease cannot spread easily, protecting those who cannot be vaccinated\n- for measles, about 95 percent of people need to be immune\n- measles cases rise when vaccination rates fall\nMedia you could show: a slide with the definition of herd immunity; an interactive simulation of a disease spreading through dots at different vaccination levels; a graph of cases and vaccination rates",
    model:
      "My presentation explains why public health experts aim for about ninety-five percent measles vaccination. First, I define the key term on a slide. Herd immunity means enough people are immune that a disease cannot spread easily, which protects people who cannot be vaccinated, such as very young babies. Measles is one of the most contagious diseases known, so the bar is very high: about ninety-five percent. To show why, I use an interactive simulation. Each dot is a person. At eighty percent vaccination, the infection spreads across the screen. At ninety-five percent, it stops after a few dots. I chose a simulation because you can watch the threshold work instead of taking my word for it. My last slide is a graph showing that measles cases rise when vaccination rates fall. The visuals all make one point: a few percent makes a large difference.",
  },
  {
    task: "Present findings with digital media: could we stop an asteroid from hitting Earth?",
    source:
      "Notes:\n- in 2022, NASA's DART spacecraft deliberately crashed into a small asteroid moon called Dimorphos\n- the impact shortened Dimorphos's orbit around its larger asteroid by about 32 minutes\n- Dimorphos posed no danger to Earth; it was a test\n- the method, called kinetic impact, works best with years of warning\nMedia you could show: the final images DART sent before impact; a diagram of the orbit before and after; a timeline of the mission",
    model:
      "Could we stop an asteroid from hitting Earth? In 2022, NASA tested one answer. I will start with the most striking media I have: the final images the DART spacecraft sent back as it approached a small asteroid moon called Dimorphos. You can watch the rocky surface grow until the images stop. That is the moment of impact. I should make one thing clear: Dimorphos posed no danger to Earth. It was a test. To show what the test achieved, I use a diagram of Dimorphos's orbit around its larger asteroid, before and after. The impact shortened the orbit by about thirty-two minutes. The diagram helps because a change in an orbit is invisible in photos. This method is called kinetic impact, and my last slide, a timeline, shows its limit. It works best with years of warning, so finding asteroids early is just as important.",
  },
  {
    task: "Present findings with digital media: why is radon a hidden risk at home?",
    source:
      "Notes:\n- radon is a radioactive gas with no color, smell or taste that comes from the natural breakdown of uranium in soil and rock\n- the US Environmental Protection Agency says radon is the second leading cause of lung cancer in the United States, after smoking\n- the only way to know the level in a home is to test\n- simple test kits are inexpensive\nMedia you could show: a cutaway diagram of radon entering a house; a map of radon zones; a photo of a test kit",
    model:
      "My topic is a risk you cannot see, smell or taste: radon. First, a definition. Radon is a radioactive gas that comes from the natural breakdown of uranium in soil and rock. Since you cannot see it, I use a cutaway diagram of a house. Arrows show radon rising from the ground and entering through cracks in the floor and basement walls. The diagram turns an invisible risk into one you can picture. Now, why it matters. According to the US Environmental Protection Agency, radon is the second leading cause of lung cancer in the United States, after smoking. My next slide is a map of radon zones, which shows that levels vary by region. But the map cannot tell you about your house. The only way to know is to test. My final slide is a photo of a simple, inexpensive test kit.",
  },
  {
    task: "Present findings with digital media: what made the 2004 Indian Ocean tsunami so deadly?",
    source:
      "Notes:\n- on December 26, 2004, an earthquake off Sumatra caused a tsunami that killed about 230,000 people in over a dozen countries\n- there was no warning system for the Indian Ocean at the time\n- a tsunami is a series of waves caused by a sudden movement of the sea floor\n- an Indian Ocean warning system began operating in 2006\nMedia you could show: an animated map of the waves spreading across the ocean, hour by hour; a timeline; a diagram of how an earthquake moves the sea floor",
    model:
      "On December 26, 2004, an earthquake off Sumatra caused a tsunami that killed about 230,000 people in more than a dozen countries. My presentation asks why it was so deadly. First, a definition, with a diagram. A tsunami is a series of waves caused by a sudden movement of the sea floor. The diagram shows the sea floor jumping and lifting the whole column of water above it. Next, the most important visual: an animated map of the waves spreading across the ocean, hour by hour. Watch the clock in the corner. The waves took hours to reach some coasts. That is the key finding. There was time to warn people, but there was no warning system for the Indian Ocean. My last slide is a timeline ending in 2006, when a warning system began operating. The animation shows exactly what that system is for.",
  },
  {
    task: "Present findings with digital media: how far can lightning strike?",
    source:
      "Notes:\n- the US National Weather Service says lightning can strike as far as about 10 miles (16 kilometers) from a storm\n- if you can hear thunder, you are close enough to be struck\n- a safe shelter is a closed building or a hard-topped car\n- the advice is to wait 30 minutes after the last thunder before going back outside\nMedia you could show: a diagram of a storm with a circle showing 10 miles; a sound clip of distant thunder; a checklist slide",
    model:
      "Many people think lightning only strikes right under the storm. My findings show otherwise. According to the US National Weather Service, lightning can strike as far as about ten miles, or sixteen kilometers, from a storm. To make that distance visible, I show a diagram of a storm cloud with a circle around it reaching ten miles. You can see that the sky above much of the circle looks clear. That is why people get caught outside. Next, I play a sound clip of distant thunder, quiet and far away. I chose sound for a reason. If you can hear thunder, even like this, you are close enough to be struck. My final slide is a checklist. Go inside a closed building or a hard-topped car. Then wait thirty minutes after the last thunder before going back outside.",
  },
  {
    task: "Present findings with digital media: what should you know about phishing?",
    source:
      "Notes:\n- phishing is a message that pretends to come from a trusted source in order to steal passwords, money or personal data\n- warning signs include urgent demands, unexpected links and addresses that are slightly wrong\n- turning on two-factor authentication makes a stolen password much less useful\nMedia you could show: a slide with the definition; an annotated screenshot of a fake message with the warning signs circled; a short screen recording of turning on two-factor authentication",
    model:
      "My topic is phishing, one of the most common online risks. First, a definition on a slide: phishing is a message that pretends to come from a trusted source in order to steal passwords, money or personal data. Next, rather than listing warning signs, I show them. This is a screenshot of a fake message, made for this talk, with the signs circled in red. Look at the urgent demand: your account will be closed today. Look at the link, which goes somewhere unexpected. And look at the sender's address, which is spelled slightly wrong. An annotated example teaches people to look, which a list cannot. Finally, I play a short screen recording of turning on two-factor authentication. I chose a recording because the steps are easier to follow when you see them. With it on, a stolen password is much less useful.",
  },
  {
    task: "Present findings with digital media: what does it mean when a risk is 'doubled'?",
    source:
      "Notes:\n- relative risk compares two risks: 'twice as likely'\n- absolute risk is the actual chance: '2 in 10,000'\n- a headline that a risk has doubled may mean it went from 1 in 10,000 to 2 in 10,000\n- both numbers are needed to judge a risk\nMedia you could show: two grids of 10,000 dots, one with 1 dot colored and one with 2; a fake headline; a slide with both definitions",
    model:
      "Headlines often say that something doubles your risk. My presentation explains why that word alone can mislead you. I begin with a headline on the screen, made up for this talk: new study finds habit doubles risk. It sounds alarming. Next, two definitions on a slide. Relative risk compares two risks, as in twice as likely. Absolute risk is the actual chance, as in two in ten thousand. Now for the key visual. I show two grids of ten thousand dots each. In the first, one dot is colored. In the second, two dots are colored. That is a doubled risk, and you can barely find the colored dots. I chose these grids because they show both numbers at once. The relative risk did double, but the absolute risk stayed tiny. To judge any risk, ask for both numbers.",
  },
  {
    task: "Present findings with digital media: how can people stay safe in extreme heat?",
    source:
      "Notes:\n- heat stroke is a medical emergency in which the body can no longer control its temperature\n- older adults, young children and people working outdoors are at greater risk\n- humidity makes heat more dangerous because sweat evaporates less\n- cooling centers, water and shade lower the risk\nMedia you could show: a heat index chart that combines temperature and humidity; a slide comparing signs of heat exhaustion and heat stroke; a map of local cooling centers",
    model:
      "My topic is extreme heat, which is more dangerous than many people think. First, I define the most serious risk: heat stroke is a medical emergency in which the body can no longer control its temperature. To show why heat is not only about temperature, I use a heat index chart. Temperature runs along one side and humidity along the other, and the colors show how hot it feels. You can see that a hot, humid day is far more dangerous than a hot, dry one, because sweat evaporates less. A chart shows this combination better than any sentence. Next, a two-column slide compares the signs of heat exhaustion with the signs of heat stroke, so you can tell them apart. Older adults, young children and outdoor workers are at greatest risk. Finally, a map shows where our city's cooling centers are.",
  },
  {
    task: "Present findings with digital media: why should young athletes take concussions seriously?",
    source:
      "Notes:\n- a concussion is a brain injury caused by a blow or jolt that makes the brain move quickly inside the skull\n- most people who get a concussion do not lose consciousness\n- a second blow before the brain has healed can be more serious\n- guidelines say an athlete with a suspected concussion should stop playing that day\nMedia you could show: an animation of the brain moving inside the skull; a symptoms checklist; a short video clip of a coach removing a player",
    model:
      "My presentation is about concussions, and why young athletes should take them seriously. I start with a definition and an animation. A concussion is a brain injury caused by a blow or jolt that makes the brain move quickly inside the skull. The animation shows a head stopping suddenly while the brain keeps moving and strikes the inside of the skull. I use it because people often imagine a concussion as a bump on the outside. Next, an important finding: most people who get a concussion do not lose consciousness. So my checklist slide lists the signs that matter, such as headache, dizziness and confusion. Then a second finding. A second blow before the brain has healed can be more serious. That is why the guidelines say a player with a suspected concussion should stop playing that day. My final clip shows a coach doing exactly that.",
  },
  {
    task: "Present findings with digital media: how can people prepare for an earthquake?",
    source:
      "Notes:\n- earthquakes cannot be predicted to the day\n- most injuries come from falling objects and furniture, not from buildings collapsing\n- the recommended action during shaking is drop, cover and hold on\n- securing heavy furniture to walls lowers the risk\nMedia you could show: a map of earthquake risk; a short video demonstrating drop, cover and hold on; a photo of a bookcase strapped to a wall",
    model:
      "My topic is earthquake preparedness. I begin with a map of earthquake risk, so you can see that our region is in a higher risk zone. But I need to be clear about one point: earthquakes cannot be predicted to the day. That is why preparation matters more than prediction. Here is the finding that surprises most people. Most injuries in earthquakes come from falling objects and furniture, not from buildings collapsing. So my next visual is a photo of a bookcase strapped to a wall. It shows a simple, cheap step that lowers the risk. Finally, I play a short video demonstrating the recommended action during shaking: drop, cover and hold on. I chose video because the action is physical, and seeing it done once teaches it better than describing it. Please practice it once this week.",
  },
  {
    task: "Present findings with digital media: what is anaphylaxis, and how is it treated?",
    source:
      "Notes:\n- anaphylaxis is a severe, fast allergic reaction that can affect breathing and blood pressure\n- common triggers include some foods, insect stings and medicines\n- the first treatment is an injection of epinephrine, usually with an auto-injector\n- after using it, people should call emergency services\nMedia you could show: a slide with the definition; an image of an auto-injector with the steps labeled; a flowchart of what to do",
    model:
      "My presentation is about anaphylaxis, something every student should be able to recognize. First, the definition, on its own slide so you can read it while I speak. Anaphylaxis is a severe, fast allergic reaction that can affect breathing and blood pressure. Common triggers include some foods, insect stings and medicines. The first treatment is an injection of epinephrine, usually with an auto-injector. Many people have never seen one, so my next image shows an auto-injector with each step labeled: remove the safety cap, press it firmly against the outer thigh, and hold. A labeled image matters here because in an emergency there is no time to work it out. My last visual is a simple flowchart: recognize the signs, use the auto-injector, call emergency services. I chose a flowchart because the order of the steps is the whole point.",
  },
  {
    task: "Present findings with digital media: how dangerous is the sun to your skin?",
    source:
      "Notes:\n- ultraviolet, or UV, radiation from the sun can damage skin cells\n- the UV index is a scale that shows how strong UV radiation is on a given day; higher numbers mean faster damage\n- UV can be strong on cloudy days\n- protection includes shade, clothing, hats and sunscreen\nMedia you could show: a color-coded UV index scale; today's UV forecast; a photo comparing skin under ultraviolet light",
    model:
      "My topic is the sun and your skin. First, the key term. The UV index is a scale that shows how strong ultraviolet radiation from the sun is on a given day. On my slide, the scale is color-coded, from green for low to purple for extreme, because colors let you read the risk at a glance. Higher numbers mean skin damage happens faster. Next, I show today's UV forecast for our city. Notice that the sky is cloudy, yet the index is still moderate. That is an important finding: UV can be strong on cloudy days. Then a striking image. A photo of a face under ultraviolet light shows sun damage that is invisible in normal light. I chose it because it shows harm you cannot see in the mirror. My last slide lists protection: shade, clothing, hats and sunscreen.",
  },
  {
    task: "Present findings with digital media: why is wildfire smoke a health risk far from the fire?",
    source:
      "Notes:\n- wildfire smoke contains fine particles that can travel hundreds or even thousands of kilometers\n- in June 2023, smoke from fires in Canada brought some of the worst air quality on record to New York City\n- fine particles can irritate the lungs and worsen asthma\n- staying indoors with windows closed and using air filters lowers exposure\nMedia you could show: satellite images of smoke drifting across a continent; a photo of the orange New York sky; an air quality chart for that week",
    model:
      "Wildfire smoke can be a health risk even hundreds of kilometers from the fire. My first visual proves it. These satellite images show smoke from fires in Canada in June 2023, drifting south across much of North America. You can see the gray cloud spread day by day. Next, a photo of New York City that week, with an orange sky. At the time, the city had some of the worst air quality on record. I put the satellite images and the photo together on purpose: one shows the scale, and the other shows what people saw from the ground. My chart of air quality for that week shows the levels rising far above normal. The danger comes from fine particles, which can irritate the lungs and worsen asthma. During smoke events, stay indoors, close the windows and use an air filter.",
  },
  {
    task: "Present findings with digital media: why is drowsy driving so dangerous?",
    source:
      "Notes:\n- drowsy driving means driving while too tired to stay fully alert\n- a microsleep is a brief lapse into sleep that can last a few seconds, often without the person noticing\n- research has found that going without sleep for about 18 hours impairs driving in ways similar to having alcohol in the blood\n- young drivers and shift workers are at greater risk\nMedia you could show: a slide defining microsleep; a driving simulator clip; a comparison chart of sleeplessness and alcohol",
    model:
      "My presentation is about drowsy driving, which means driving while too tired to stay fully alert. The most important term is microsleep, so it gets its own slide. A microsleep is a brief lapse into sleep that can last a few seconds, often without the person even noticing. To show what that means, I play a short clip from a driving simulator. The screen goes dark for three seconds, and when it returns, the car has drifted out of its lane. I chose a simulator clip because a microsleep is impossible to film safely in real life. Next, a comparison chart. Research has found that going without sleep for about eighteen hours impairs driving in ways similar to having alcohol in the blood. The chart puts the two side by side. Young drivers and shift workers are at greatest risk.",
  },
];

/** talkGrade12 is the talk of grade 12: presenting with digital media. */
export const talkGrade12: TalkSpec = {
  id: "presenting-with-digital-media",
  title: t("Presenting with Digital Media", "借助数字媒体演讲"),
  summary: t(
    "Present findings about a risk aloud, define its key term, and use digital media on purpose: say what each slide, chart, clip or image shows and why it helps the audience understand.",
    "开口汇报关于某种风险的发现，界定关键术语，并有目的地使用数字媒体：说出每张幻灯片、图表、片段或图片展示了什么，以及它为什么能帮助听众理解。",
  ),
  intro: t(
    "Amara presents: *My topic is rip currents. First, the definition on this slide: a rip current is a narrow, fast current flowing away from the shore. Next, a short drone video, because from the beach a rip looks like calm water, but from above you can see the gap in the waves. Finally, this diagram shows how to escape: swim parallel to the shore.* She **defines** the key term, and for each piece of **media** she says **what it shows** and **why she chose it**. Now you will present findings with digital media.",
    "阿玛拉汇报：*My topic is rip currents. First, the definition on this slide: a rip current is a narrow, fast current flowing away from the shore. Next, a short drone video, because from the beach a rip looks like calm water, but from above you can see the gap in the waves. Finally, this diagram shows how to escape: swim parallel to the shore.* 她**界定**了关键术语，对每一种**媒体**都说出**它展示了什么**以及**为什么选它**。现在你来借助数字媒体汇报发现。",
  ),
  prerequisites: ["explaining-a-risk-clearly", "defining-a-term-in-an-argument"],
  criteria: ["talk-g12-findings", "talk-g12-media", "talk-g12-media-purpose", "talk-g12-audience"],
  kp: {
    id: "media-with-a-purpose",
    title: t("Media with a Purpose", "有目的地使用媒体"),
    explanation: t(
      "Choose each piece of media for a job words do poorly. A chart shows a trend or a curve; a map shows where; an animation shows a process; an audio clip shows a sound; a labeled image shows steps. As you present, tell the audience what to look at: *Notice the line getting steeper here.* Say briefly why the media is there, so it supports your reasoning instead of decorating it. Put a key definition on a slide so listeners can read it while you explain it. When you explain a risk, show the actual chance as well as the change: *from 1 in 10,000 to 2 in 10,000.*\n\n> **Watch out.** Media that only repeats your words, or that you never mention, adds nothing. If a slide could be removed without changing what the audience understands, remove it.",
      "每一种媒体都要选来做文字做不好的事。图表展示趋势或曲线；地图展示位置；动画展示过程；音频展示声音；标注过的图片展示步骤。讲的时候告诉听众看哪里：*Notice the line getting steeper here.* 简短说明这个媒体为什么在这里，让它支撑你的推理，而不只是装饰。把关键定义放在幻灯片上，让听众边看边听你解释。解释风险时，除了变化，也要给出实际的概率：*from 1 in 10,000 to 2 in 10,000.*\n\n> **注意。** 只是重复你的话、或者你从来没提到的媒体，什么也没增加。如果去掉一张幻灯片并不改变听众的理解，那就去掉它。",
    ),
  },
  question: t(
    "Present the findings aloud in English: define the key term, and for each piece of media you would show, say what it shows and why it helps.",
    "用英语开口汇报这些发现：界定关键术语，对你要展示的每一种媒体，说出它展示了什么、为什么有帮助。",
  ),
  bank,
  limits: talkLimits(120, 120),
  check: [
    "Did you report the findings and define the key term, tell the audience what each piece of media shows, and say why each one helps them understand?",
    "你汇报了发现并界定了关键术语吗？告诉听众每种媒体展示了什么吗？说明了每一种为什么能帮助他们理解吗？",
  ],
  anchor: "explaining-a-risk-clearly",
};
