---
layout: post
title: 'AI Forecasting and Simulation 101: A Primer'
date: '2026-12-30'
permalink: /drafts/ai-forecasting-gzqglguo/
noindex: true
sitemap: false
toc:
- id: what-is-forecasting
  t: 1. Forecasting
- id: what-is-simulation
  t: 2. Simulation
- id: why-forecasting-matters
  t: 3. Why it matters
- id: forecasting-vs-simulation
  t: 4. How they differ
- id: brier-score
  t: 5. Scoring
- id: calibration
  t: 6. Calibration
- id: human-forecasters
  t: 7. Human forecasters
- id: prediction-markets
  t: 8. Prediction markets
- id: how-ai-forecasting-works
  t: 9. The AI pipeline
- id: asking-the-question
  t: 10. The question
- id: finding-evidence
  t: 11. Evidence
- id: combining-forecasts
  t: 12. Combining
- id: training-a-forecaster
  t: 13. Training
- id: testing-a-forecaster
  t: 14. Fair tests
- id: ai-vs-humans
  t: 15. AI vs humans
- id: ai-vs-market
  t: 16. AI vs the market
- id: who-builds-forecasting
  t: 17. Forecasting firms
- id: how-simulation-works
  t: 18. The sim pipeline
- id: building-the-people
  t: 19. Building people
- id: agents-interacting
  t: 20. Agents talking
- id: checking-a-simulation
  t: 21. Checking it
- id: how-good-is-simulation
  t: 22. How good is it?
- id: who-builds-simulation
  t: 23. Simulation firms
- id: forecast-or-simulate
  t: 24. Which to use
- id: getting-started
  t: 25. Getting started
- id: open-problems
  t: 26. Open problems
- id: glossary
  t: Glossary
- id: faq
  t: Common questions
- id: references
  t: References
extra: fc101
---

<p style="border:1px solid var(--line);border-radius:6px;background:var(--surface);padding:.6em .9em"><strong>Draft for review. Please don't share.</strong></p>

Updated 30 December 2026. About 87 minutes to read in full; the index is there so you don't have to.
{: .fc-meta}

This is a primer on two ways of using AI to look ahead: asking a model for the odds of an event, and building a crowd of AI people to see what they do. I am Nikhil, one of the co-founders of [Agara](https://app.agara.xyz), and I wrote the page I wanted to read when I started: basics first, plain words, and a source next to every number.

## The short version {#short-version}

- **AI forecasting** means a model researches a question and gives you a probability. **Agent simulation** means many AI agents play people, and you read off what the crowd does.
- A forecast is a claim that the future will mark. A simulation is a method, and somebody has to go and check it.
- On short questions with clear answers, the best AI systems can no longer be clearly told apart from the best human forecasters. "Superhuman" is not shown.
- Nobody has convincingly shown an AI beating busy prediction markets live, after costs. The evidence looks better in new, quiet markets, and most of it comes from one vendor's own test.
- Simulated people are decent at telling you which way an effect goes. They are poor at how big it is, at how much people differ, and at copying one particular person.
- Most simulations are still marked against answers that already existed. Tests locked in beforehand are new and few, and many are run by the people who sell or build the tool.

Here is one question put to both kinds of machine. Look at what comes out of each side.

{% include fc101/one-question-two-ways.html %}

The left machine returns a single number, 30%. The right one returns 100 simulated customers, of whom 30 switch. (The numbers are made up.) They look like the same answer, and they aren't: the first says how likely an event is, the second says how many people in a crowd did something. Most of this page is about that difference.

<details open id="contents"><summary>Contents</summary>
<div>
<div><p class="fc-part">Part A. The basics</p><ol>
<li><a href="#what-is-forecasting">1. What is forecasting?</a></li>
<li><a href="#what-is-simulation">2. What is simulation?</a></li>
<li><a href="#why-forecasting-matters">3. Why does forecasting matter?</a></li>
<li><a href="#forecasting-vs-simulation">4. Forecasting vs simulation: what is the difference?</a></li>
</ol></div>
<div><p class="fc-part">Part B. What a good forecast looks like</p><ol>
<li><a href="#brier-score">5. How do you score a forecast?</a></li>
<li><a href="#calibration">6. What is calibration?</a></li>
<li><a href="#human-forecasters">7. How good are people at forecasting?</a></li>
<li><a href="#prediction-markets">8. How does a prediction market make a forecast?</a></li>
</ol></div>
<div><p class="fc-part">Part C. Building an AI forecaster</p><ol>
<li><a href="#how-ai-forecasting-works">9. How does an AI forecasting system work?</a></li>
<li><a href="#asking-the-question">10. Asking the right question</a></li>
<li><a href="#finding-evidence">11. Finding the evidence</a></li>
<li><a href="#combining-forecasts">12. Turning many forecasts into one</a></li>
<li><a href="#training-a-forecaster">13. Can you train a model to forecast?</a></li>
<li><a href="#testing-a-forecaster">14. How do you test a forecaster fairly?</a></li>
<li><a href="#ai-vs-humans">15. Is AI as good as the best human forecasters?</a></li>
<li><a href="#ai-vs-market">16. Can AI beat the market?</a></li>
<li><a href="#who-builds-forecasting">17. Who builds and uses AI forecasting?</a></li>
</ol></div>
<div><p class="fc-part">Part D. Building a simulation</p><ol>
<li><a href="#how-simulation-works">18. How does an AI simulation work?</a></li>
<li><a href="#building-the-people">19. Building the people</a></li>
<li><a href="#agents-interacting">20. What happens when agents talk to each other?</a></li>
<li><a href="#checking-a-simulation">21. How do you check a simulation?</a></li>
<li><a href="#how-good-is-simulation">22. How good are simulations today?</a></li>
<li><a href="#who-builds-simulation">23. Who builds and uses simulation?</a></li>
</ol></div>
<div><p class="fc-part">Part E. Putting them together</p><ol>
<li><a href="#forecast-or-simulate">24. Forecast, simulate, or both?</a></li>
<li><a href="#getting-started">25. How do you get started?</a></li>
<li><a href="#open-problems">26. What is still unsolved?</a></li>
</ol></div>
<div><p class="fc-part">At the end</p><ol>
<li><a href="#glossary">Glossary</a></li>
<li><a href="#faq">Common questions</a></li>
<li><a href="#timeline">Timeline</a></li>
<li><a href="#references">References</a></li>
</ol></div>
</div>
</details>

<p class="fc-part">Part A. The basics</p>

## 1. What is forecasting? {#what-is-forecasting}

Forecasting means saying what you think will happen before it happens, clearly enough that somebody can check later. On this page a <dfn>forecast</dfn> is a probability on a dated event: "there is a 30% chance that this law passes by 30 June".

That sentence has three parts, and you need all of them. There is an event (the law passes), a deadline (30 June) and a number (30%). Drop the deadline and you can never be wrong. Drop the number and nobody knows what you meant. "It might well pass" can be claimed as a win either way.

### Forecasts, goals and plans

These three get mixed up at work all the time. The [standard open textbook](https://otexts.com/fpp3/judgmental.html) on forecasting keeps them apart:

- A **forecast** is what you think will happen.
- A **goal** is what you want to happen.
- A **plan** is what you will do about it.

"We will sell 10,000 units" is usually a goal dressed up as a forecast. A quick test is to ask the person for their odds of missing it.

### Statistical and judgmental forecasting

<dfn>Statistical forecasting</dfn> works when you have [numbers about the past and some reason to think the pattern continues](https://otexts.com/fpp3/data-methods.html). Electricity demand, monthly sales, temperature. You fit a model to the series and read off the next points. (Textbooks call it *quantitative* forecasting.)

AI has arrived here too. Models such as [Google's TimesFM](https://arxiv.org/abs/2310.10688) and [Amazon's Chronos](https://arxiv.org/abs/2403.07815) learn from billions of past data points and then extend a series they have never seen. The newest usually beat simple methods on average, but most of that evidence comes from their makers. [One independent test](https://arxiv.org/abs/2610.00589) found that neither the AI models nor the classical ones won everywhere.

<dfn>Judgmental forecasting</dfn> is what you do when that history doesn't exist: [a new product, a new competitor, a new policy](https://otexts.com/fpp3/judgmental.html). The textbook's example is Australia's 2012 law that put cigarettes in plain packaging. No country had done it before, so there was no series to fit. Somebody had to think it through: how do smokers choose a brand, what happened with earlier restrictions, how will the companies respond?

This primer is about the second kind. Will this leader still be in office in June? Will this company ship its product this year? You research, you reason about knock-on effects, and then you commit to a number. The border isn't perfectly clean, because people also use judgment to adjust statistical forecasts, but it is good enough for what follows.

### What does "70%" mean?

A 70% forecast means that if you made many forecasts like it, about 70 in every 100 should come true. It does not mean "yes". Three times in ten, the thing you called 70% likely won't happen, and you won't have made a mistake.

This is why one result tells you almost nothing about a forecaster. If I say 70% and it doesn't happen, I may be bad at this, or it may just be one of the three. You need many forecasts, and a way to add them up. Chapters 5 and 6 are about that.

**Key idea.** A forecast is an event, a deadline and a probability. If any of the three is missing, it can't be scored.
{: .fc-key}

## 2. What is simulation? {#what-is-simulation}

Simulation means building a small working copy of a situation, letting it run, and watching what happens. In this primer the thing being copied is people: you build a crowd of agents, put them in a situation, and read off what the crowd does.

An <dfn>agent</dfn> here is one simulated person (or household, or company) that looks at its situation and does something in response.

### Rules written by hand

The classic example is Thomas Schelling's [1971 model of segregation](https://www.stat.berkeley.edu/~aldous/157/Papers/Schelling_Seg_Models.pdf). Two groups live on a grid. Each person has one rule: if too few of my neighbours are like me, I move. That is the whole model.

Try it below. The grid is 16 by 16 with 10% of the homes empty, and the slider sets how many similar neighbours each person wants. It starts at 30%, which is a mild wish: people are happy to be outnumbered.

{% include fc101/schelling.html %}

Nobody asks for more than 30% similar neighbours, and the town ends up at 71%, from 49% at the start. (Those figures belong to this small toy, not to a real city.) No agent wanted that. It came out of many small moves, and you would have had a hard time guessing it from the rule alone. This is what simulation is for.

Models like this are called <dfn>agent-based models</dfn>. Later ones did the same for whole economies and for [stock markets](https://sites.santafe.edu/~wbarthur/Papers/Artif_Mkt.pdf) with bubbles and crashes. Their strength is that you can see exactly why something happened.

Their weakness is that somebody has to type in the behaviour. Imperial College's [March 2020 Covid model](https://www.imperial.ac.uk/media/imperial-college/medicine/sph/ide/gida-fellowships/Imperial-College-COVID19-NPI-modelling-16-03-2020.pdf) had to be told that 70% of households would comply with isolating at home, and that doing so would cut their contacts outside the household by 75%. If those guesses are off, so is everything after them.

### Agents that are language models

A <dfn>language model</dfn> (the technology behind ChatGPT and Claude, usually shortened to LLM) removes the typing-in step. You describe a person, show them a headline, an advert or a new price, and ask what they do. Nobody wrote a rule for that advert. The model reacts anyway, because it has read an enormous amount of text by and about people.

You pay for this. With Schelling's grid you can point at the rule that caused the result. With a language model you can't say why the agent did what it did, and it brings along whatever biases were in its training text. Two researchers in Amsterdam argue that this makes the old problem of checking a simulation [worse, not better](https://arxiv.org/abs/2504.03274).

### Weather models are simulations too

Your weather app runs on a simulation. It copies the atmosphere instead of people, and it is [checked against the real weather all the time](https://www.ecmwf.int/en/forecasts/quality-our-forecasts). So there is nothing about simulation that makes it untestable. Simulations of people are just younger, harder to check, and checked less often.

**Key idea.** In a simulation you don't state the outcome. You build the people, and the outcome is whatever they do.
{: .fc-key}

## 3. Why does forecasting matter? {#why-forecasting-matters}

Forecasting matters because most decisions are forecasts in disguise. A government choosing a policy is betting on what the policy will do. A company selling a chocolate bar with 10% more chocolate is betting on how customers will react. A better forecast means a better bet, and it is usually cheaper than finding out the hard way.

For stock prices the value is obvious. For everything else it is less obvious, so here is who already uses forecasts of the judgmental kind. All of these are human forecasts; the AI versions come later.

### Companies

Google, Ford and a large materials company each ran internal prediction markets, where staff traded on questions such as demand and deadlines. (Chapter 8 explains how such a market works.) The markets [beat the companies' own expert forecasts](https://business.columbia.edu/sites/default/files-efs/pubfiles/25925/CowgillCorporatePredictionMarkets.pdf) at all three. The largest gain, 25% lower squared error on Ford's weekly car sales, was not statistically significant, so treat it as a good sign and not a law.

The same study has a useful warning. Google's staff were too optimistic about Google, at least at first, and Ford's markets on which new car features would be popular were biased as well. People inside a company want things to be true.

### Governments

Virginia's health department worked with Metaculus, a forecasting platform, during Covid. Over 2021 and 2022, 224 forecasters made 14,937 forecasts on 86 questions. By Metaculus's own account, [they informed](https://www.metaculus.com/notebooks/11162/the-keep-virginia-safe-tournament-202122-project-summary/) staffing and planning for vaccination, testing and contact tracing, including how to run school screening.

Picture the person using it. You have a testing budget, and you must decide in October what to buy for January. "Cases may rise" is no help. A range of case numbers with odds attached is something you can plan around.

### Grants and research

Coefficient Giving, a large funder that used to be called Open Philanthropy, asked 15 professional forecasters 10 questions about TB vaccines, vaccine patches and gene-drive mosquitoes. The project's page says the answers [may help to support](https://www.metaculus.com/notebooks/43979/frontiers-in-disease-prevention-findings/) its funding decisions. That is careful wording, and it is still the closest thing I found to a forecast moving money outside finance.

### The case against

I looked for a credible figure for what judgmental forecasting is worth and did not find one. There is decent evidence that organisations pay for forecasts, and that good methods beat in-house guesses. There is very little public evidence of money made or lives saved because of one.

There is also a fair objection from a former UK Treasury adviser: forecasters often answer questions that [decision-makers haven't asked](https://www.lesswrong.com/posts/KrN8er2mALEJa83vw/why-forecasting-fails-decision-makers). A minister doesn't want to know the odds that inflation passes 4%. They want to know what happens to it if they do this and not that. Keep this objection in mind. It is the reason simulation gets half of this page.

**Key idea.** Every decision contains a forecast. The question is whether anyone wrote it down.
{: .fc-key}

## 4. Forecasting vs simulation: what is the difference? {#forecasting-vs-simulation}

A forecast is a claim about an outcome, and a simulation is a method for producing behaviour. People mix them up because both promise to tell you about the future.

Take one business question: **will people switch to a competitor if we raise the price by 10%?**

- *Asked as a forecast:* "What is the probability that we lose more than 5% of our customers within three months of raising the price?" You get one number. In three months you find out whether it was a good one.
- *Asked as a simulation:* "Here are 1,000 simulated customers. Show each of them the new price. What do they do?" You get a spread of behaviour. Some leave, some grumble and stay, some don't notice. You can then try 5% instead of 10%, or add a loyalty discount, and run it again.

### A map of the field

The map below has the two halves side by side. Forecasting is always green on this page and simulation is always orange.

{% include fc101/field-map.html %}

One half predicts the event and the other half copies the people, and each has its own methods, its own tests and its own companies. Part C of this primer walks through the green half and Part D through the orange one. Don't worry about the unfamiliar words on the map; each gets its own chapter.

The next picture lines up five differences. The one to look at is "who marks it".

{% include fc101/forecast-vs-simulate.html %}

Reading it across: forecasting asks what will happen, simulation asks what people would do if something changed. Forecasting models the event, simulation models the people. One gives a probability, the other a spread of answers. They also fail differently. A bad forecast is overconfident, or no better than the market price. A bad simulation makes people too average and too agreeable, and makes effects too big.

### Who marks the answer?

"Will this law pass by June?" marks itself. June arrives and everyone can see who was right.

"What would customers do if we raised the price?" does not, because only one version of the world happens. If you raise the price, you never see the world where you didn't. The way round this is an experiment: show the new price to a random half of your customers. That gives you the average effect across many people. It still can't show you both outcomes for one country or one launch.

It is tempting to conclude that forecasting is tested against reality and simulation isn't. That goes too far. Simulated people are scored often, but mostly against surveys and experiments whose answers already existed. Tests where the prediction is locked in before the answer is known do exist, for elections, surveys, interest-rate decisions and one film weekend among others. They are new and few, and many are run by the people who sell or build the tool.

The gap is widest where agents talk to each other: in [a review of 35 such papers](https://arxiv.org/abs/2504.03274) up to March 2025, 15 were checked only by somebody's judgment of whether the result looked right.

The two can be joined. A simulation becomes a forecast once you fix its output, put a date on it, and say what would prove it wrong. Chapter 24 is about when that is worth doing.

**Key idea.** Forecasters get graded when the future arrives. Simulators get graded only when somebody runs the matching survey or experiment.
{: .fc-key}

<p class="fc-part">Part B. What a good forecast looks like</p>

## 5. How do you score a forecast? {#brier-score}

You score a forecast by comparing the probability you gave with what happened, and the standard way to do it is the <dfn>Brier score</dfn>. It was invented in [1950 for weather forecasts](https://journals.ametsoc.org/view/journals/mwre/78/1/1520-0493_1950_078_0001_vofeit_2_0_co_2.xml). Lower is better, and 0 is perfect.

### The Brier score

[The sum](https://en.wikipedia.org/wiki/Brier_score) is short enough to do by hand. Take your probability, subtract what happened (1 for yes, 0 for no), and square the result.

Say you give a 75% chance of rain tomorrow.

- It rains: (0.75 − 1)² = **0.0625**. A small penalty, because you leaned the right way.
- It stays dry: (0.75 − 0)² = **0.5625**. Nine times worse.

With many forecasts, you average the scores.

The squaring is the clever part. Small misses cost little and big misses cost a lot. Move the slider below and watch the two curves: one is your score if the event happens, the other if it doesn't.

{% include fc101/brier-score.html %}

At 50% you score 0.25 whatever happens. As you move towards 0% or 100%, the reward for being right shrinks while the price of being wrong climbs towards 1. You also can't game it by exaggerating: the number that gives you the best expected score is the one you really believe. Statisticians call a score with this property <dfn>proper</dfn>.

### What is a good score?

Always saying 50% gets you 0.25, so that is the line to beat. If your average over many yes/no questions is above 0.25, a coin would have done better.

Past that, there is no fixed "good", because it depends on how hard the questions were. As a rough guide, ForecastBench, a benchmark you will meet in chapter 15, gave expert human forecasters a difficulty-adjusted [0.086 in March 2026, against 0.103 for the best AI](https://forecastingresearch.substack.com/p/introducing-the-brier-index). But 0.086 would be a poor score for predicting whether the sun will rise.

Some people find it odd that lower is better, so ForecastBench now reports a <dfn>Brier Index</dfn>. It takes one minus the square root of the Brier score and shows it as a percentage. Always saying 50% gives 50, and perfect foresight gives 100. It looks like "percent of questions right", and it isn't.

### Two traps

**Different questions.** You can only compare two forecasters on the same questions. In one early tournament, people were asked whether there would be a deadly clash in the South or East China Sea by the end of 2011. A Chinese fisherman killed a South Korean coastguard officer that December, and even the trained teams [averaged a dreadful 1.44 out of 2](https://escholarship.org/content/qt4rg4n9vr/qt4rg4n9vr_noSplash_4ff67e56b3dac616e0163b75090705e6.pdf). Skip that question and you look like a genius.

**Different scales.** Older papers, including most of the famous research on human forecasters, use the original version that runs from 0 to 2. For yes/no questions it is exactly double. That is why the 1.44 above is "out of 2". Unless I say otherwise, every Brier score on this page is on the 0 to 1 scale.

**Key idea.** 0 is perfect, 0.25 is a shrug, and being confident and wrong is the most expensive thing you can do.
{: .fc-key}

## 6. What is calibration? {#calibration}

Calibration means your percentages match reality: of all the things you call 70% likely, about 70% happen. If you are <dfn>calibrated</dfn>, other people can take your numbers at face value.

You can check it with a pen. Write down 100 forecasts. When they have all resolved, put your 10% calls in one pile, your 30% calls in another, and so on. Then count how many came true in each pile. Plot what you said along the bottom against what happened up the side, and you have a calibration curve.

### Too timid, too sure

The first panel below draws three invented forecasters, and the second draws real people. In both, the diagonal is perfect calibration, so look at which way each line bends away from it.

{% include fc101/calibration.html %}

Start with the invented ones, which show the shapes. All three said 10%, 30%, 50%, 70% and 90%.

- **Calibrated.** Those things happened 10, 30, 50, 70 and 90% of the time.
- **Too timid.** They happened 0, 25, 50, 75 and 100% of the time. This person knew more than they dared to say. Their 90% calls always came true.
- **Too sure.** They happened 26, 38, 50, 62 and 74% of the time. When this person said 90%, it was closer to three in four.

Both mistakes can be repaired after the fact. If you know that somebody's 90% really means 74%, you can translate. Many AI systems do exactly this to their own numbers, and chapter 12 shows how much it helps.

The second panel is real. In July 2024, ForecastBench put the same questions to 500 members of the public and to superforecasters (40 accounts in the data), and 162 of those questions have resolved. The public's line is a clear case of "too sure", and the superforecasters stay close to the diagonal.

When the public said about 95%, it happened 57% of the time. When the superforecasters said about 97%, it happened 91% of the time. (My calculation from [ForecastBench's published files](https://www.forecastbench.org/datasets/). Many forecasts were about the same events, so don't read much into small differences.)

Weather forecasters have a reputation for being the best calibrated of all. A [two-year check of 734 US weather stations](https://utw10181.utweb.utexas.edu/Papers/NWS_Calibration.pdf) was less kind: most of the National Weather Service's rain probabilities failed a strict calibration test. And when The Weather Channel said 70%, it rained 84% of the time. That is "too timid" in real life.

### Calibrated but useless

Calibration isn't enough by itself. Suppose it rains on 30% of days where you live. If you say "30% chance of rain" every single day, you are perfectly calibrated and no use to anyone. Nobody can decide whether to carry an umbrella.

What is missing is <dfn>resolution</dfn>: saying high numbers for the things that happen and low numbers for the things that don't. A good forecaster has both. The Brier score [rewards both at once](https://journals.ametsoc.org/view/journals/apme/12/4/1520-0450_1973_012_0595_anvpot_2_0_co_2.xml): it gets worse as calibration slips, and better as you separate the yes days from the no days.

The best human forecasters do beat others on both. In the main study of them, their [calibration error was 0.01 against 0.04](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf) for ordinary participants, and their resolution was 0.40 against 0.32.

**Key idea.** Calibration tells you whether you can trust the number. Resolution tells you whether the number is worth having.
{: .fc-key}

## 7. How good are people at forecasting? {#human-forecasters}

Most people, including most experts, are not very good at forecasting world events, but a small number are reliably good and the skill can be partly taught. That small group is the bar every AI system is measured against, so it is worth knowing where it comes from.

### Tetlock's experts

Philip Tetlock, a psychologist, spent about twenty years collecting [tens of thousands of predictions](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2014---forecasting-tournaments-tools-for-increasing-transparency-and-improving-debate.pdf) from 284 political experts. This is the origin of the dart-throwing chimpanzee: on many of his questions, the average expert did about as well as chance.

He has since said people take that too far. Experts [beat chance most easily about a year out](https://www.abebooks.com/9780804136693/Superforecasting-Art-Science-Prediction-Tetlock-0804136696/plp), and sank towards the chimp at three to five years.

The average also hid a spread. Tetlock borrowed two animals to describe it. Hedgehogs know one big thing and apply it everywhere. Foxes know many small things and distrust grand theories. The foxes did better, and the hedgehogs did [worse inside their own specialty](https://www.newyorker.com/magazine/2005/12/05/everybodys-an-expert).

### Superforecasters

From 2011 to 2015 IARPA, the research arm of the US intelligence community, ran a forecasting tournament. [Five research teams](https://escholarship.org/content/qt4rg4n9vr/qt4rg4n9vr_noSplash_4ff67e56b3dac616e0163b75090705e6.pdf) competed over [about 500 questions](https://freakonomics.com/podcast/how-to-be-less-terrible-at-predicting-the-future/). Tetlock's team was the Good Judgment Project, with a few thousand volunteers a year, mostly not professional analysts.

After the first year, the project took the top five from each of its 12 experimental groups, 60 people in all, and called them <dfn>superforecasters</dfn>. The usual shorthand is the top 2%. They [stayed clearly ahead](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf) in years two and three. Some of that is teamwork, because they were put into elite teams at the same moment.

The project's other result gets less attention and matters more for AI. How you *combine* people can matter more than who they are. In the chart below, look at the gap between the simple average and the best algorithm. Both used the same volunteers.

{% include fc101/crowd-vs-analysts.html %}

These are [Brier scores on the older 0 to 2 scale](https://goodjudgment.com/wp-content/uploads/2020/11/Goldstein-et-al-GJP-vs-ICPM.pdf), on 139 unclassified questions that both sides answered. A simple average of the volunteers scored 0.32. A prediction market of intelligence analysts with security clearances scored 0.23, and a market of volunteers 0.21, which is not a significant difference.

The project's best algorithm scored 0.15. It gave more weight to better forecasters and then pushed the result away from 50%. One caution: that algorithm was picked afterwards, from 20 candidates.

You will often read that superforecasters beat those analysts by 30%. I could not find a solid source for that. The public study tested the project's methods, not the superforecasters as a group.

### Three forecasters

**Bill Flack** is retired from the US Department of Agriculture and lives in Nebraska. He had [no background in foreign policy](https://freakonomics.com/podcast/how-to-be-less-terrible-at-predicting-the-future/), and he reckoned the work paid about twenty cents an hour. One of his questions was whether tests would find elevated polonium, a radioactive poison, in Yasser Arafat's remains.

As [this summary of the book *Superforecasting*](https://commoncog.com/how-the-superforecasters-do-it) tells it, he didn't start with Middle East politics. He first asked whether polonium could even be detected years after a death. Then he listed every way the answer could turn out to be yes, including contamination after the event.

**Mary Simpson** has an economics PhD and worked at a Californian power company. She joined after missing the 2007-08 crash. Her rule is about not walking away: answer once and never look again, and ["you're not going to be a very good forecaster"](https://freakonomics.com/podcast/how-to-be-less-terrible-at-predicting-the-future/).

**Sergio and Adonis** are usernames on Metaculus, which runs a seasonal contest called the Metaculus Cup. They finished [first and second](https://www.metaculus.com/tournament/metaculus-cup-summer-2025/) in the summer 2025 cup, then [second and first](https://www.metaculus.com/tournament/metaculus-cup-fall-2025/) in the next one. That is hard to do on luck.

### What good forecasters do

- **They update often, in small steps.** Superforecasters made [2.77 forecasts per question](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf) in the first year, against 1.47 for others. Weaker forecasters stuck to their first view or made [rare, large jumps](https://faculty.wharton.upenn.edu/wp-content/uploads/2022/03/1-s2.0-S0749597819300949-main.pdf).
- **They start from base rates.** A <dfn>base rate</dfn> is how often this kind of thing usually happens. Of the reasoning habits the project taught, this was [the one clearly linked to better scores](https://sjdm.org/~baron/journal/16/16511/jdm16511.html). People reported their own habits, so it is a correlation.
- **They mean their numbers.** Rounding a superforecaster's numbers to the nearest 10% made them [measurably worse](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf). For everyone else it made no difference.
- **They break questions up.** This is standard advice from Tetlock and it is what Flack did, though I found no clean test of the habit on its own.

It can be taught, a bit. Under an hour of training improved scores by [6 to 11%](https://sjdm.org/~baron/journal/16/16511/jdm16511.html).

Look at that list again as a set of instructions for a computer. Look up the base rate, split the question, check the news every day, never get bored. A machine should be able to do this, and that is where Part C starts.

**Key idea.** Good forecasting is mostly a set of habits, plus a good way of combining people.
{: .fc-key}

## 8. How does a prediction market make a forecast? {#prediction-markets}

A <dfn>prediction market</dfn> makes a forecast by letting people trade contracts that pay out if an event happens, so that the price settles near what the traders, together, think the chance is. Polymarket and Kalshi are the two big ones.

### A price is a probability

A contract on "Will this law pass by 30 June?" pays $1 if it does and nothing if it doesn't. Suppose it trades at 62 cents.

If you think the true chance is 75%, the contract is worth 75 cents to you on average, so 62 is cheap and you buy. If you think it is 50%, you sell. Buying pushes the price up and selling pushes it down. It settles where neither side sees a bargain any more. So you can read 62 cents as ["about 62%"](https://users.nber.org/~jwolfers/papers/Predictionmarkets.pdf).

Say you buy at 62 and hold. If the law passes you make 38 cents. If it doesn't you lose 62. You break even if you are right 62% of the time, which is another way of seeing that the price is a probability.

That "about" is doing some work. The number on the screen is a convention: [Polymarket shows the midpoint](https://docs.polymarket.com/concepts/prices-orderbook.md) between the best buying and selling offers (or the last trade, if they are more than 10 cents apart), so a market showing 37% may cost you 40 cents to buy. Fees, and money locked up until the event is settled, pull prices away from true odds as well.

Are the prices any good? Mostly, yes. Here are 1,694 resolved Polymarket questions from July 2024 to December 2026, each counted once at the price when it entered ForecastBench's question set.

| Price | Average price | How often it happened | Markets |
|---|---|---|---|
| Under 10 cents | 2.5 | 1.7% | 824 |
| 20 to 30 cents | 24.9 | 33.0% | 112 |
| 50 to 60 cents | 55.1 | 54.4% | 68 |
| 70 to 80 cents | 75.0 | 78.9% | 76 |
| Over 90 cents | 95.2 | 97.6% | 123 |

Five of the ten price bands, calculated from [ForecastBench's data](https://www.forecastbench.org/datasets/) (CC BY-SA 4.0). These are busy markets, with more than $25,000 on offer. Another 394 had not settled and are left out.
{: .fc-asof}

This is the calibration check from chapter 6, run on a market, and it holds up well. Beware of a different claim, that a market is "95% accurate". That usually counts how often the favourite won. On a site where most questions end in "no", always saying no would score well too.

### Why volume matters

<dfn>Volume</dfn> is how much has been traded, and <dfn>liquidity</dfn> is how easily you can trade without moving the price. Together they tell you how seriously to take a price.

When a market has just opened, the price may be one person's guess. There is little reward for correcting it, because hardly anyone will take the other side. Once a lot of money is at stake, a wrong price is an opportunity for whoever notices, so people go looking.

The numbers fit, up to a point. In [a study of 491,202 Polymarket markets](https://arxiv.org/abs/2612.15568), prices a week before the end were off by more than 3 points on average in the quietest quarter of markets, and by less than 1 in the busiest.

But older studies, such as [one on sports markets](https://business.columbia.edu/sites/default/files-efs/pubfiles/3098/Tetlock_SSRN_Liquidity_and_Efficiency.pdf), found that heavy trading did not make prices better calibrated. My reading is that very thin markets are clearly worse, and that past a modest volume more trading doesn't reliably help. Treat volume as a minimum check.

Prediction markets have grown a lot. Kalshi and Polymarket together did about $2 billion of volume in July 2025 and [$53 billion in July 2026](https://www.pewresearch.org/short-reads/2026/09/23/prediction-markets-trading-volume-doubled-between-may-and-july-largely-driven-by-sports/). That is notional volume: every contract counts as $1, whatever the buyer paid, so the cash at stake is much lower.

About 79% of it that July was sports, by my arithmetic on Pew's numbers, in a month that included the football World Cup. Short-term crypto bets are a [growing second](https://defirate.com/news/kalshis-crypto-trading-volume-hits-16-91-billion-overtaking-sports/).

I wrote about [who uses these markets](https://rnikhil.com/2024/12/18/prediction-market-crypto) two years ago, and argued that there was little demand outside sports and elections. For this primer, what matters is that there are now enough markets on enough topics to test a machine against.

### Where markets go wrong

**Long shots.** People overpay for unlikely outcomes, much as they do for lottery tickets. On Kalshi, contracts priced at 10 cents or less [lost over 60% on average](https://www.karlwhelan.com/Papers/Kalshi.pdf), after fees. The evidence for Polymarket is mixed, so don't assume that every market does this.

**Distant dates.** Prices for far-off events tend to huddle too close to 50%. One reason is that few people want to lock up money for months to earn a small gain. It shows up closer in, too: by [one model of Kalshi's prices](https://arxiv.org/abs/2602.19520), a political contract at 70 cents a week before the end behaves more like 83%.

**Quiet markets.** As above. A handful of small trades is a weak signal.

**Manipulation.** Somebody with enough money can shove a price. In October 2004 a trader pushed George W. Bush's chances on one site [from 54 to 10 in three minutes](https://conference.nber.org/confer/2006/daes06/rhode.pdf). It was back within the hour. In small markets a shove can last. When researchers [nudged 817 markets](https://arxiv.org/abs/2503.03312) on Manifold, which mostly uses play money, only 44% of the push had been undone after 60 days.

**The wording.** You can be right about the world and lose on the rules. Chapter 10 has the story of a $242 million argument about a suit.

**Key idea.** A price is a forecast with money behind it. Before you trust one, check how much has been traded, how far off the date is, and whether it is a long shot.
{: .fc-key}

<p class="fc-part">Part C. Building an AI forecaster</p>

## 9. How does an AI forecasting system work? {#how-ai-forecasting-works}

An AI forecasting system takes a question with a deadline, researches it, makes several forecasts, and combines them into one probability. The language model is one part. The code around it, which decides what the model does in which order and gives it tools, is called the <dfn>scaffold</dfn>.

If you only ask a chatbot "what are the odds of X?", you are using one step out of seven. The other six have done a lot of the work of making AI forecasts better.

### The seven steps

1. **Pin down the question.** What exactly has to happen, by when, and who decides?
2. **Break it up.** Which few smaller questions decide the big one, and how often does this kind of thing happen?
3. **Research.** Search the news, past cases and data.
4. **Forecast several times.** Run the same model again, or run different models.
5. **Combine.** Usually this just means taking the average.
6. **Correct.** Fix the system's known habits, such as being too timid.
7. **Score.** Wait for the outcome, and work out the Brier score.

Not every system has all seven, and some shuffle the order. Training the model on past questions is an optional extra on top, and it has its own chapter (13).

### One question, start to finish {#one-question}

Let's follow one question through all seven. The Apple question in the figure is real in kind, but **its evidence and every number in it are invented** to show the mechanics. It is not a forecast about Apple. The strip underneath it is a real forecast, which I'll come to next.

{% include fc101/forecast-walkthrough.html %}

The Apple case in words:

1. *Question.* "Will a court fine Apple more than $500M by 31 December 2027?"
2. *Sub-questions.* How often do cases like this end in a fine that big? Say 10% of the time; that is the starting point. Can the court rule before the deadline? Could the two sides settle first?
3. *Research.* The system reads the filings, the judge's past decisions and the news, including how long appeals take.
4. *Several forecasts.* Five separate runs come back with 14, 18, 22, 16 and 20%.
5. *Combine.* The average is 18%.
6. *Correct.* In the past, when this system said 18%, it happened about 15% of the time. So the final answer is 15%.
7. *Score.* If there is no such fine by the deadline, the Brier score is 0.15² = 0.0225. If there is one, it is 0.85² = 0.7225.

### A real one

In summer 2026 a bot called laertes, which you will meet again in chapter 15, was asked a real question on Metaculus: [would the Lincoln Memorial Reflecting Pool in Washington be fully repaired before September 2026?](https://www.metaculus.com/questions/44396/) Its [whole working](https://www.metaculus.com/questions/44396/#comment-926296) is public, dated 1 July 2026.

- **Research.** The repairs had been declared finished on 5 June, but algae came back within days, and peeling was in the news soon after. A $34 million rebuild in 2010 to 2012 had also had algae within weeks.
- **Sub-questions.** Will the work be done by about 24 August? 60 to 65%. If so, will nobody be reporting more trouble on 1 September? 40 to 45%. Multiplied, that is about 24 to 29%.
- **Several forecasts.** One forecaster started at 21%. A critic argued for 28%, and it moved to 26%. A second, starting from the pool's own history, said 22%.
- **Final number.** 24%.
- **Outcome.** No. A new repair contract was awarded in late August. The Brier score is 0.24² = 0.058.

I picked this one because the steps are easy to see, and it was not the best forecast that day: FutureSearch's bot said 9%. laertes also has clear misses. It gave [14%](https://www.metaculus.com/questions/43890/#comment-894222) to Shakira's 2026 World Cup song charting higher than "Waka Waka" had. It did, for a painful Brier score of 0.740.

The next five chapters open these boxes one at a time. The Apple question comes along.

**Key idea.** The model is one part of the machine. Search, repetition and correction do much of the work.
{: .fc-key}

## 10. Asking the right question {#asking-the-question}

A good forecasting question is one that two strangers would settle the same way when the deadline arrives. If they could argue about it, the score is worthless, however clever the forecaster is.

### What makes a question answerable?

Start with the version you would say out loud: *"Will Apple get in trouble?"* Nobody can score that. In trouble with whom? Is a lawsuit enough? By when?

Now tighten it, one fix at a time:

- "Will Apple be **fined**?" Better. A fine is a fact.
- "Will **a court** fine Apple **more than $500M**?" Now there is a threshold, and we know who has to act.
- "Will a court fine Apple more than $500M **by 31 December 2027**?" Now there is a deadline.

Even this one has holes. Does a fine from a regulator count, when no court was involved? What if the fine is announced and then cut on appeal? What about a settlement? A careful question-writer answers those before anyone forecasts, and names the source that will decide.

Here is a checklist, put together from [Metaculus's guide for question writers](https://www.metaculus.com/question-writing/) and the rules of the big markets:

1. **Define every key word.** You can't be too pedantic.
2. **Name the source that decides,** and a backup.
3. **Fix the dates,** with a time zone.
4. **Decide the odd cases in advance.**
5. **Imagine someone who can see the future.** Could they answer without asking what you meant?

What happens if you skip this? In May 2025 Polymarket opened a market on whether Ukraine's president, Volodymyr Zelenskyy, would wear a suit before July. [The rules](https://gamma-api.polymarket.com/events?slug=will-zelenskyy-wear-a-suit-before-july) relied on a consensus of credible reporting and never said what a suit was. On 24 June he wore [a black jacket, a collared shirt and matching trousers](https://decrypt.co/329210/polymarket-rules-no-237m-bet-zelenskyy-suit) to a NATO summit.

Several outlets called it a suit. After repeated disputes, holders of a crypto token voted, and the answer was "No". About $242 million had been traded on it.

### Breaking it into sub-questions

Once the question is clear, you look for the few smaller questions that decide it. This is what Bill Flack did with the polonium. For the Apple case: is there a case that could end in time, would this court go that high, and would a settlement come first?

If you can put odds on each step, you can multiply them. Say there is a 60% chance that a case is decided in time, a 50% chance that Apple loses it, and a 40% chance that the fine is above $500M if it does. Then 0.6 × 0.5 × 0.4 = 12%. (Invented numbers again.)

The sum isn't the point. It shows you which step you know least about, and that is where to spend your research.

Does it work for machines? A little. FutureSearch, a company that sells AI forecasts, [tested it on 500 questions](https://arxiv.org/abs/2601.22444). Researching three to five sub-questions first moved the Brier score from 0.141 to 0.132. The gain fell just short of the usual test for significance, and the sub-question research ran two days later than the rest, which may have helped it.

### Starting from the base rate

The base rate is your answer before you know anything special about this case. If one in ten similar cases ends in a huge fine, start at 10% and make the news argue you away from it. The usual mistake is the other way round: you read a dramatic article, start at 60%, and never come back.

The hard part is choosing what counts as "similar". All lawsuits against Apple? All cases against big technology firms? All cases before this judge? Each gives a different number. I don't know of a rule that settles this, so try two or three and see how far apart they are.

Telling a model to "think about base rates" does much less than you would hope. A study with Tetlock among its authors tried [38 prompts](https://arxiv.org/abs/2506.01578). In the main analysis none helped and two hurt, including telling the model to "reason like a Bayesian", meaning to update its odds step by step as evidence comes in.

A simpler second analysis found small gains for three prompts, and one of those asks for the base rate first.

Working the base rate out from data, and giving the model that number to adjust, looks more promising. [One live study](https://arxiv.org/abs/2609.05905) did this on 831 questions and reported beating the prices on two prediction markets with one of its models.

I found no significance test in it, a second model did worse than one of the markets, and it tests a whole system, so I can't tell you how much of the result is the base rate.

**Key idea.** Write the question so that strangers would agree on the answer, then start from how often such things happen.
{: .fc-key}

## 11. Finding the evidence {#finding-evidence}

Finding the evidence means searching for news, data and past cases and putting them in front of the model before it forecasts. The technical word is <dfn>retrieval</dfn>. Of all the parts of a forecasting system, this is the one with the best evidence that it helps.

A language model's knowledge stops at the date its training ended. Ask it about a court case and it may not know that the judge was replaced last month. No amount of clever reasoning fixes that.

### Search

For the Apple question, three searches do most of the work:

1. *Which cases are open, and when is each one due?* This can settle the question alone. If nothing can finish before the deadline, you are nearly done.
2. *What did similar cases end in?* This gives the base rate.
3. *What has happened in the last month?* Hearings, settlement talks, a new filing.

A fourth search for opinion pieces about Apple would mostly add noise.

In a [2024 system from Berkeley](https://arxiv.org/abs/2402.18563), taking search away from the basic model made its Brier score worse by 0.020, from 0.186 to 0.206. The extra training they gave the model was worth about 0.007. Search can also hurt, when [most of what is written about a topic is hype](https://arxiv.org/abs/2607.14051).

### Research agents

Early systems searched once, collected some articles and forecast. Newer ones let the model decide what to look up next, based on what it just read. It finds the case, sees the judge's name, looks up that judge's past fines, and carries on until it stops learning. This is what people mean by a research agent.

The quality of the search tool matters more than I expected. In [ForecastGym](https://arxiv.org/abs/2611.23045), a test bed from Carnegie Mellon and Jilin University, changing the search tool moved scores more than changing the model did.

Agents can also be fooled. In a controlled test, [one fake article](https://arxiv.org/abs/2611.15102) reversed 74 to 82% of opposing forecasts when the model read it. If your forecaster reads the open web, somebody can write something for it to read.

### Seeing only the past

If you want to test a forecaster on old questions, it must see only what existed at the time. That is harder than it sounds, because web pages get edited and search engines know what happened later.

Some teams keep their own dated copies. Mantic, a London forecasting company, says it holds a [1.32 TB copy of Wikipedia's revision history](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/), so that an agent sees each page as it stood on a given day. Chapter 14 shows what happens when this goes wrong.

### Updating when news arrives

A forecast is not finished when you make it. If the judge in the Apple case steps down, the number should move the same day.

This is a weak spot. In one test, small open models usually [moved less on new information](https://arxiv.org/abs/2509.23936) than the crowd on Metaculus did. In a test on the 2026 US midterm elections, models that were shown the market price [closed only 27% of the gap](https://arxiv.org/abs/2612.17741) between their own number and the market's, on average. Frequent, small updating is what the best human forecasters do well, so there is room here.

**Key idea.** Good research beats clever thinking about old facts. Search has some of the strongest evidence behind it of any step.
{: .fc-key}

## 12. Turning many forecasts into one {#combining-forecasts}

You turn many forecasts into one by averaging them and then correcting the average for known bad habits. It sounds too simple, and it is hard to beat. A group of forecasts combined this way is called an <dfn>ensemble</dfn>.

### Averaging

Ask the same model the Apple question five times and you get five answers: 14, 18, 22, 16 and 20%. Each run weighed the evidence a little differently. Some of that spread is just noise. Average the five and part of the noise cancels, leaving 18%.

This is the same idea as in chapter 7, where the best algorithm was a weighted average of volunteers with a correction on top.

### Mixing models

Different models help more than repeated runs, because they make different mistakes. If one is too gloomy about courts and another too cheerful, the average lands nearer the middle.

There is a limit. The errors of models from OpenAI, Anthropic and Google are [still strongly related](https://arxiv.org/abs/2605.00844), with a correlation of about 0.77, where 1 would mean they all miss in the same direction by the same proportion. They read much of the same internet. In a simulated market where ten small models answered trivia, shared mistakes made the ten worth about [1.4 independent ones](https://arxiv.org/abs/2606.26583).

### Debate

You can also have the models argue before they answer. The evidence for this is mixed. In [one study](https://arxiv.org/abs/2512.22625), debate helped in one of four set-ups, where different models shared the same information. Among copies of a single model it showed no clear gain. Copies tend to agree with themselves.

### Correcting the final number

Models are often too timid. Their 80% should have been 88%. So many systems stretch the final number away from 50%, using past questions to work out how far. You will see this called <dfn>extremizing</dfn> or Platt scaling. It is what moved our Apple forecast from 18% to 15%.

The hedge fund Bridgewater published [what each step added](https://arxiv.org/abs/2511.07678) in its own system. In the chart below, follow the two branches that leave the average of ten runs. They are alternatives, not a ladder.

{% include fc101/what-each-step-adds.html %}

One run scored 0.1182. The mean of ten runs scored 0.1140. From there, adding a supervisor agent, which looks for disagreements and searches again, gave 0.1125. Correcting the calibration instead gave 0.1076, the bigger gain, for almost no computing. All of this is Bridgewater's own test of its own system.

The correction has to be worked out again for every model. A year later the same lab found that the same setting made a newer model [1.7% worse](https://arxiv.org/abs/2611.17735).

And not every model is timid. In ForecastBench's 2024 files, one model from that year had numbers that were too high through most of the middle: when it said about 43%, it happened 16% of the time. (My calculation from [the published data](https://www.forecastbench.org/datasets/), and only 31 forecasts.) Pushing every number away from 50% would not have fixed that.

**Key idea.** Average several runs, mix models if you can, then correct the number using that model's own past mistakes.
{: .fc-key}

## 13. Can you train a model to forecast? {#training-a-forecaster}

Yes. You can train a language model to forecast by giving it questions whose answers are already known, letting it forecast, and rewarding it when its probabilities score well. It brings small, cheap models up a long way. It adds less to a system that already has good research.

### The outcome is the label

To teach a model to recognise cats, you need people to label pictures. Forecasting has labels for free, because the future supplies them. Every question that has resolved comes with its answer.

The usual method is <dfn>reinforcement learning</dfn>, or RL: the model tries something, gets a reward, and shifts towards whatever earned more. For forecasting it goes like this:

1. Take a question that has resolved, such as "Will the court rule against Apple by March?"
2. Show the model only what was known before the outcome.
3. Let it reason and give a probability.
4. Reward it with a scoring rule such as the Brier score. If the answer was no, 10% earns more than 40%.
5. Repeat, thousands of times.

The Brier score suits this well, because the model can't gain by exaggerating. Its best strategy is to say what it believes.

### What training adds

Lightning Rod Labs, a small US company, trained a 14-billion-parameter open model on [110,000 questions](https://arxiv.org/abs/2505.17989) with the Brier score as the reward. The model's score improved from 0.215 to 0.190. The market price on the same questions scored 0.151, so it was better and still behind.

In March 2026 Mantic and Thinking Machines trained a larger open model, gpt-oss-120b, on [about 10,000 questions](https://thinkingmachines.ai/news/training-llms-to-predict-world-events/). On a Metaculus scoring scale where higher is better, it went from 38.6 to 45.8. That was marginally above the <dfn>frontier models</dfn> (the strongest general ones) of the time. The test used old questions, from the second quarter of 2025.

The same post has the more useful finding. Without Mantic's research and tools, the trained model never caught up with the *untrained* one that had them. So if you can do only one thing, build the research.

The strongest argument for training is cost. In November 2026 the same two companies reported a trained small model [roughly as accurate as a frontier one](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/) at a fifteenth of the cost per forecast, on 200 questions. All these results are self-reported, and Thinking Machines is [an investor in Mantic](https://blog.mantic.com/p/mantic-raises-25mn-to-scale-superhuman).

### Why good questions run out

You would think there are plenty of resolved questions. About 848,000 numerical ones resolved on Metaculus, Polymarket and Kalshi in 2026. After removing duplicates, sports, weather, crypto and low-quality ones, Mantic was left with [about 3,900](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/). So it had a model write 45,000 new ones instead.

There are two more problems. A single outcome is a noisy teacher: if you said 70% and it didn't happen, you may still have been right to say 70%. And naive training goes wrong in strange ways. In the Lightning Rod work, one version pushed [39% of its forecasts to the extremes](https://arxiv.org/abs/2505.17989), many of them to exactly 0 or 1.

**Key idea.** The future labels the data for free, so models can learn to forecast. Good questions are the scarce part.
{: .fc-key}

## 14. How do you test a forecaster fairly? {#testing-a-forecaster}

You test a forecaster fairly by asking it about things that haven't happened yet, and scoring it when they do. Every quicker method has a way of leaking the answer, and several famous claims fell over because of it.

### Backtests

A <dfn>backtest</dfn> runs a system on old questions and pretends it doesn't know what happened. It is popular because it is fast. You can test 1,000 questions tonight and not wait six months.

The trouble is that you have to hide the future from a machine that may already have read about it. This hiding fails more often than people expect, and each failure is called <dfn>leakage</dfn>.

### How the answer leaks

Imagine testing the question "Will this minister resign by the end of June?" with a search tool told to return only pages from before 1 June. One result is an article first published in May.

Its page was updated in July, and there is a new line at the top: "The minister has since resigned." The date filter let it through. (An invented example, but that is the kind of thing that happens.)

The picture shows the slip on a timeline. Then look at the squares: each one is one question in a hundred.

{% include fc101/backtest-leak.html %}

In [one audit](https://arxiv.org/abs/2602.00758) of 393 questions, using Google's own date filter, the search results revealed the answer on 41% of them. With DuckDuckGo's filter it was 55%. In a separate check on 93 questions, a model given the leaky pages scored 0.10. Without them it scored 0.24, about as good as always saying 50%.

There are other leaks:

- **The model already knows.** Its training may have included the outcome. Telling it to pretend it is an earlier date [closes only about half the gap](https://arxiv.org/abs/2601.13717).
- **The question gives it away.** Some questions are only asked because something happened. At least 3.8% of the questions in the Berkeley set and 10% of another [gave away the answer](https://arxiv.org/abs/2506.00723) in this way.
- **Copying.** If the system can see a market price or a crowd forecast, it may just be repeating it.

The best-known casualty came in September 2024, when the Center for AI Safety announced that [language models were superhuman forecasters](https://safe.ai/blog/forecasting). The lead was 0.0934 against the crowd's 0.0952. It appeared only after a calibration step, and it came from a backtest. [FutureSearch objected](https://www.lesswrong.com/posts/uGkRcHqatmPkvpGLq/) that later information had got into the search results. (It sells forecasting, and said so.)

### Live benchmarks

A <dfn>benchmark</dfn> is a shared set of questions used to rank systems. A live one asks only about the future, so the answer cannot leak. [ForecastBench](https://arxiv.org/abs/2409.19839) works this way, and so do the Metaculus tournaments. You enter, you wait, you get a score.

Live tests have weaknesses too. They are slow and small: a season might have about 100 questions, and with that few the luck doesn't wash out. In 2024, the median of 12 models scored [0.20 against 0.19 for 925 people](https://arxiv.org/abs/2402.19379) on 31 questions. The test found no clear difference. With 31 questions, it would have been hard to find one.

When somebody shows you an accuracy number, ask four things:

1. Was it live or a backtest?
2. How many questions?
3. Could the system see a market price?
4. Who did the scoring?

**Key idea.** If the answer already existed when the test was run, assume it leaked until somebody shows you it didn't.
{: .fc-key}

## 15. Is AI as good as the best human forecasters? {#ai-vs-humans}

On short questions with clear answers, yes, about as good: tests can no longer clearly separate the best AI systems from elite human forecasters. AI has not been shown to be better, and on long-range or "what if" questions nobody has good evidence either way.

It got there quickly. In 2022, the best model on a set of tournament questions got [65% of the true-or-false ones right](https://arxiv.org/abs/2206.15474), against 92% for the human crowd. In 2023, GPT-4 without search was entered in [a live tournament](https://arxiv.org/abs/2310.13014) of 23 questions and could not be told apart from always answering 50%. In 2024 the Berkeley system scored [0.179 against the crowd's 0.149](https://arxiv.org/abs/2402.18563) on 914 questions, in a backtest.

Since then there have been two independent live tests. They use different questions and different humans, and they agree.

### ForecastBench

ForecastBench is run by the Forecasting Research Institute (FRI), where Tetlock is chief scientist. Every two weeks it asks 500 new questions, half from data series and half from prediction markets. It reports the Brier Index from chapter 5, where 50 means always saying 50% and 100 is perfect.

| Forecaster | Brier Index |
|---|---|
| Best AI system (NeuroFusion) | 68.0 |
| Superforecasters, median | 67.3 |
| Google DeepMind entry | 67.2 |
| Best plain model with web search (Claude Opus 5.5) | 66.1 |
| General public, median | 62.2 |

As of 30 December 2026, from the [leaderboard](https://www.forecastbench.org/leaderboards/). The top two are too close to separate: their 95% ranges are 66.8 to 69.4 and 66.0 to 68.9.
{: .fc-asof}

In July 2026 FRI said models had [likely reached parity](https://forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity) with superforecasters, and that the evidence fits parity better than AI being ahead.

There is a catch. The superforecasters answered once, in July 2024. Their forecasts never changed, but in the [published data](https://github.com/forecastingresearch/forecastbench-datasets) their score slid from 70.6 in March to 67.3 in December as the difficulty adjustments moved. The best AI stayed between about 68 and 70.

So by my reading, part of the crossover is the human bar being re-measured. Good Judgment, which sells human superforecasts, [makes a related complaint](https://goodjudgment.substack.com/p/what-forecastbench-doesnt-measure): one old session, little teamwork, and models that may be copying prices.

FRI has published a new question set for humans, with an October 2026 deadline. The results aren't out yet, and that is the number I am waiting for.

### Professionals against bots

Metaculus puts professional forecasters against a team of the best bots, ten a side in recent seasons, [on the same questions](https://www.metaculus.com/notebooks/46787/futureeval-summer-2026-results/). In the chart, zero is a tie and below zero means the professionals did better. Watch the jump between 2025 and 2026.

{% include fc101/pros-vs-bots.html %}

| Season | Bots, points per question | 95% range | Questions |
|---|---|---|---|
| Q3 2024 | −11.3 | −21.8 to −0.7 | 113 |
| Q4 2024 | −8.9 | −18.8 to 1.0 | 96 |
| Q1 2025 | −17.7 | −28.3 to −7.0 | 96 |
| Q2 2025 | −20.0 | −28.6 to −11.4 | 93 |
| Fall 2025 | not run | | |
| Spring 2026 | −1.25 | −4.87 to 2.37 | 99 |
| Summer 2026 | −0.26 | −6.47 to 5.96 | 97 |

The bots were 20 points behind in the second quarter of 2025 and close to even a year later. Neither 2026 gap is statistically significant. That does not prove the two sides are equal, only that the professionals no longer have a clear lead. (The 2024 teams were smaller: nine bots, then a single one.) As individuals, though, professionals still took the top four places in summer 2026. They are allowed to use AI themselves, so "human against machine" is getting blurry.

It is *systems* that have caught up, not bare models. When Metaculus gives a model [a single prompt](https://www.metaculus.com/futureeval/), the best one listed scores about 16, the community 24 and the professionals 34. The newest models aren't on that board.

### The Metaculus Cup

The Cup is open to everyone, with bots competing next to people. The chart divides each score by the community's, so 1.0 is the crowd's combined forecast.

{% include fc101/metaculus-cup.html %}

When bots first entered in summer 2024, the best scored close to zero. It was 0.09 that autumn, 0.17 early in 2025, and about 0.3 by the cup that closed in March 2025. Mantic reached 0.87 that summer. The up-to-2025 points, which cover up to 30 top humans and 5 top bots per cup, come from [Mantic and Thinking Machines](https://thinkingmachines.ai/news/training-llms-to-predict-world-events/); the later ratios are my arithmetic from the final boards:

| Cup | Best bot | Bot | Top human |
|---|---|---|---|
| [Fall 2025](https://www.metaculus.com/tournament/metaculus-cup-fall-2025/) | Mantic, 4th | 1.03 | 1.28 |
| [Spring 2026](https://www.metaculus.com/tournament/metaculus-cup-spring-2026/) | Preseen, 3rd | 1.10 | 1.20 |
| [Summer 2026](https://www.metaculus.com/tournament/metaculus-cup-summer-2026/) | laertes, 1st | 1.18 | 1.14 |

In summer 2026 [a bot won the cup for the first time](https://www.metaculus.com/notebooks/45734/announcing-the-metaculus-cup-summer-2026-winners/). It is called laertes, and a hobbyist built it, not a lab. Mantic came second and FutureSearch fifth. It was a thin win: Metaculus's own estimate of laertes's true rank runs from 1 to 17. Scores also add up over questions and time, so a bot that never sleeps has an advantage.

As of 30 December 2026, a human [was leading](https://www.metaculus.com/tournament/metaculus-cup-fall-2026/) the fall cup, with laertes second. Forecasting ends on 1 January and the cup closes on 4 January, so this may change.
{: .fc-asof}

### People working with AI

The best evidence is a [randomised trial with 991 people](https://arxiv.org/abs/2402.07862) from 2024, with Tetlock among the authors. Everyone got a chatbot, so it says nothing about people working alone. Those given a good one made 24 to 28% smaller errors than those given a weaker one that was told not to forecast. It covered only six questions. Oddly, a chatbot that was made overconfident on purpose helped about as much, so good advice may not be what did it.

Does a person plus an AI beat the AI alone? I found no convincing live, randomised test that shows it. In the summer 2026 cup, [two people steering Preseen's bot](https://blog.preseen.com/p/symbiosis-human-ai-forecasting) scored 932 and the bot by itself 918, which its makers call inconclusive. Outside forecasting, a [review of 106 experiments](https://www.nature.com/articles/s41562-024-02024-1) found that human and AI pairs did worse on average than the better of the two alone. Treat "the two together are best" as a hope for now.

### Where AI still fails

- **Long horizons.** I found almost no scored evidence beyond six months. It is untested, not shown to be bad.
- **What-if questions.** FRI lists [conditional, causal and rare-event questions](https://forecastingresearch.substack.com/p/notes-on-the-ai-forecasting-agenda) as the open areas.
- **Rare events.** In FRI's simulated worlds, outcomes that models gave a one-in-four chance [happened 56% of the time](https://forecastingresearch.substack.com/p/notes-on-the-ai-forecasting-agenda). These were extreme values, and the newest models weren't tested.
- **Shared mistakes.** In the 2026 midterm test, seven different models [leaned the same way](https://arxiv.org/abs/2612.17741) in the competitive races.

**Key idea.** "About as good as the best people on short, clear questions" is well supported. "Superhuman" is not.
{: .fc-key}

## 16. Can AI beat the market? {#ai-vs-market}

Not convincingly, if you mean a busy market, live, and after costs. In new and quiet markets the evidence is more encouraging, though most of it comes from one company testing itself.

This is a separate question from the last chapter, and people mix the two up. "AI matches superforecasters" is about right. "AI beats the market" is not shown.

### Quiet markets

Mantic published a [backtest against Polymarket](https://blog.mantic.com/p/backtesting-against-polymarket) in September 2026. It replayed its system on 817 resolved events from February to August and compared it with the price at different points in each market's life.

Follow one market through it. On the day it opens, almost nobody has traded, and the price may be little more than one person's opening guess. By the time $100,000 has changed hands, more people have usually done their homework and argued with their money. Move the slider between those two moments.

{% include fc101/model-vs-market.html %}

The model was closer to the outcome than the price in 84% of markets at the open, 72% once $1,000 had traded and 62% at $10,000. From $100,000 there was no significant difference.

The figure also shows how much weight to give each side if you blend them. At the open and at $1,000, the best mix was 100% model. At $10,000 it was 96%. At $100,000 it was about half and half, and in its own test the blend beat both.

Read this with care. Mantic is grading its own system on past questions, and the system can see the Polymarket price when it forecasts. One [small independent study](https://arxiv.org/abs/2604.04220) points the same way: its model did better near a market's opening and worse near its close.

The pattern makes sense to me. The model is best where markets are worst: new questions where nobody has done the work yet.

### Busy markets

The cleanest recent test is [SwingState](https://arxiv.org/abs/2612.17741). It ran seven models live on 506 US midterm races in 2026, before the votes were counted. Every one did worse than Polymarket. The best model scored 0.044 and the market 0.035. (Most races are easy to call, which is why all the scores look tiny.)

In its own backtest, Bridgewater's system also trailed busy markets, [0.126 against 0.111](https://arxiv.org/abs/2511.07678). One other live study reports [beating both Polymarket and Kalshi](https://arxiv.org/abs/2609.05905) with one of its models. That is the AuditForecast study from chapter 10, with the caveats given there: no significance test that I could find, and a second model that lost to Kalshi.

### Being right and making money

These are different things. A model can be more accurate than the price on average and still lose, because it has to pay the gap between the buying and selling price, plus fees, and because the trades it wants most may be the ones where it is wrong.

Mantic's backtest shows how fast the profit shrinks. Betting one share on every disagreement gained 15 points at the displayed price. On only the gaps wide enough to trade, at real buying and selling prices, it gained 3.8. That is still before fees.

With real money it has looked worse. In [Prediction Arena](https://arxiv.org/abs/2604.07355), six models traded their own accounts on Kalshi for 57 days. All six lost, between 16% and 31%.

**Key idea.** The less trading there has been, the more a model can add. Against a busy market, start by assuming the price is better.
{: .fc-key}

## 17. Who builds and uses AI forecasting? {#who-builds-forecasting}

AI forecasting is built by a handful of small companies, a few large labs, a couple of hedge funds that publish, and hobbyists who sometimes beat all of them. This chapter will date faster than the others.

As of 30 December 2026. Scores marked "own test" were produced by the company itself.
{: .fc-asof}

### Companies

- **[Mantic](https://blog.mantic.com/p/mantic-raises-25mn-to-scale-superhuman)** (London) sells forecasts to firms and governments. It raised $25M in September 2026, led by Radical Ventures. It came second in the summer 2026 Metaculus Cup.
- **[FutureSearch](https://futuresearch.ai/about)** sells a forecasting app and an API, so other software can call it. It came fifth in that cup, and second of 282 bots in Metaculus's summer bot tournament.
- **[Lightning Rod Labs](https://www.lightningrod.ai/about)** trains forecasting models on resolved questions. Its ForecastBench score, about 63.9, is well below the superforecasters'.
- **[Preseen](https://www.southparkcommons.com/news/preseen-why-we-invested)** was the best bot in the spring 2026 cup, and came third in the summer bot tournament.
- **[Cassi](https://mishcon.com/news/mishcon-de-reya-advises-ai-strategy-startup-cassi-on-pre-seed-funding-round)** (UK) does forecasting for strategy teams. It had the top AI entry on ForecastBench in July 2026.
- **Bridgewater** built the [AIA Forecaster](https://arxiv.org/abs/2511.07678) in-house. Its paper reports being level with superforecasters and behind busy markets (own test, mostly a backtest).

### Labs and referees

Google DeepMind has 25 entries on ForecastBench under codenames, with no description of what is behind them. xAI submits its own Grok entries. I found none submitted by OpenAI or Anthropic, though FRI runs their models.

The referees are [Metaculus](https://www.metaculus.com/futureeval/), which runs the main live tournaments, and [FRI](https://forecastingresearch.org/), which runs the main benchmark. [Good Judgment](https://goodjudgment.com/services/), the company that came out of Tetlock's project, sells human superforecasts and is a regular critic of the parity claims.

### What does it cost?

Running one AI forecast costs somewhere between less than a cent and about $5. In the one study I can price, a superforecaster cost about $50 a question in guaranteed pay.

| Who | Cost per question | Where the number comes from |
|---|---|---|
| [Simple template bot](https://abstraction.substack.com/p/deploying-a-forecasting-bot) | $0.004 to $0.11 | Measured by its maker |
| [One research agent](https://arxiv.org/abs/2604.26106) | $0.24 to $0.55 | Measured by FutureSearch |
| [FutureSearch's best system](https://arxiv.org/abs/2604.26106) | $1.68 | Measured by FutureSearch |
| [laertes](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/), the cup winner | $3 to $5 | Its maker's estimate |
| [One superforecaster](https://arxiv.org/abs/2409.19839) | About $50 | My arithmetic: $1,000 for 20 questions, before bonuses |

These are not like for like, so don't divide one by the other. The AI figures leave out the maker's time, and the human figure rests on one study and buys nine days of a person's reasoning and discussion.

### Who is buying?

Mostly finance, as far as anyone will say in public. I found no named customer who acted on an AI judgmental forecast and published what happened.

What exists is vendors and funds reporting on themselves. Mantic says its [Q3 2026 earnings forecasts](https://blog.mantic.com/p/putting-mantics-earnings-forecasts) for over 400 companies, made four weeks ahead, had 20% lower error on earnings per share than the analyst consensus. Its odds of a company *beating* consensus were significantly better than the historical rate for revenue, but not for earnings per share.

Balyasny, a hedge fund firm, reported a model that judged [whether a merger would turn out well or badly for shareholders](https://arxiv.org/abs/2607.09921) better than the odds implied by market prices, in its own backtest of 404 deals.

Suppose you are the buyer and two vendors come in. One says "we beat the crowd by 20%". The other says "we came fifth in a public tournament". The first sounds better. The second is worth more, because somebody else kept the score. Ask the first vendor the four questions from chapter 14.

**Key idea.** Benchmark results are public. Customer results mostly aren't, so weigh a public tournament above a private percentage.
{: .fc-key}

<p class="fc-part">Part D. Building a simulation</p>

## 18. How does an AI simulation work? {#how-simulation-works}

An AI simulation works by building a crowd of agents that resemble a real population, showing each one the same situation, and adding up what they do. Where a forecasting system thinks about the event, a simulation thinks about nobody but the people.

### The six steps

The pipeline is the mirror image of the one in chapter 9. Follow it from left to right, and notice that the last step needs real people.

{% include fc101/simulation-pipeline.html %}

1. **Choose the population.** Who are we copying? All adults in one country, or our own customers?
2. **Describe each person.** Age, town and income at the least. Past answers or an interview if you have them.
3. **Show the situation.** The new price, the advert, the ballot question.
4. **Collect the answers.** One reply per agent, or a whole conversation between agents.
5. **Add them up.** Count the replies, and weight them so the crowd matches the real population.
6. **Check against real people.** Without this step you have a story, not a measurement.

Take our price rise from chapter 4. You would describe 1,000 customers, show each one the price going up by 10%, ask what they do, and count. If 300 say they would leave, the simulation says 30%. (Invented numbers.) You would then run a small real test to see whether 30% is anywhere near the truth.

### One study, start to finish

Here is a real one. In 2026, researchers at Johns Hopkins used simulated residents to [predict a survey of Baltimore](https://arxiv.org/abs/2611.31532) before it was carried out.

1. *Population.* 1,271 real people who had answered the 2025 Baltimore survey. One simulated person was built for each.
2. *Description.* Each person's profile and their answers to 258 questions from the year before.
3. *Situation.* The prompt told the model it was a resident of Baltimore answering a local survey. Then came the new questions with their answer options.
4. *Answers.* The model, GPT-4.1, was asked once per simulated person.
5. *Total.* The answers were averaged with the survey's own weights. The predictions were [uploaded on 8 July 2026](https://osf.io/42cem/overview?view_only=34b11ac21c6941598b3e38c7cea75e3f).
6. *Check.* 1,161 real residents then answered.

One question went very well. On satisfaction with local businesses, scored from 0 to 1, the simulated average was 0.55 and the real one was 0.55.

One went badly. Asked how often they walk to get from place to place, 85% of the simulated residents said "a few times a week". Among the real ones it was 16%. The model produced a reasonable-sounding resident, over and over, and real residents are far more varied than that.

Across all 22 questions it got the *order* roughly right, with a rank correlation of 0.62 as filed (1 is perfect) and 0.71 after a disclosed fix, against about 0.2 for the simple baselines. The fix was to a coding error that had thrown away some valid simulated answers. It used no real 2026 answers, and it didn't touch the two questions above. Ten of the 22 had been asked in 2024, though it did at least as well on the other 12. The authors were testing their own method.

### What the answers look like up close

The Baltimore study doesn't publish what each simulated person said. A Columbia dataset called [Twin-2K-500](https://huggingface.co/datasets/LLM-Digital-Twin/Twin-2K-500) does, for about 2,000 Americans and their digital copies. One question was whether they support a law that makes companies provide paid family leave. Here are the first four people in the file, not hand-picked:

| Person | The twin said | The real person said |
|---|---|---|
| Man, 18 to 29, Republican | Somewhat support | Somewhat support |
| Woman, 50 to 64, Democrat | Strongly support | Strongly support |
| Woman, 50 to 64, Republican | Neither | Somewhat oppose |
| Woman, 30 to 49, Independent | Strongly support | Strongly support |

Three out of four looks great. Across everyone, twins matched their person 52.2% of the time, and always guessing "strongly support" would have matched 52.3%.

The total was better: 83.8% of twins supported the law, against 78.8% of real people. Then there is the question on health vouchers for seniors, where 3.1% of twins were in favour, against 53.9% of people. (My count from the public file. These answers already existed when the twins were built, so this is not a forecast.)

A few rows of believable answers prove very little. Look at the total, look at the individual matches, and look for the question that went wrong.

### Silicon samples, digital twins, simulated societies

These three names cover most of the field.

- <dfn>Silicon samples</dfn> are made-up respondents. The model answers a survey while playing many people, each described by things like age, state and party. In [one of the early papers](https://arxiv.org/abs/2209.06899), GPT-3 was given the backstories of real survey respondents and asked how they voted. Agreement was 0.85 to 0.89 across three US elections. But the backstories included the person's party. For true independents in 2020, agreement fell to 0.53.
- <dfn>Digital twins</dfn> are copies of particular real people, each built from an interview, survey answers or past behaviour. The Baltimore residents are twins.
- <dfn>Simulated societies</dfn> let agents talk, post, trade and vote with each other, and you watch what emerges.

The first two ask people one at a time, like a survey. The third lets them influence each other, like a town. Chapter 19 is about the first two and chapter 20 is about the third.

**Key idea.** Choose the people, describe them, show them something, count, and then check. The last step is the one that gets skipped.
{: .fc-key}

## 19. Building the people {#building-the-people}

Building the people means deciding who is in your crowd and how much each agent knows about the person it stands for. Both choices matter, and the obvious ones (a big crowd, a lot of data) help less than you would expect.

### Who is in the crowd?

The crowd has to look like the population you care about. If two thirds of your simulated customers are under 30 and two thirds of your real ones are over 50, the total will be wrong even if every single agent is perfect.

The method pollsters use has four steps, and it works for simulated people too:

1. **Say exactly who the population is.** "All citizens" and "people who will vote" are different crowds.
2. **Find its real make-up, in combinations.** Not only how many women and how many graduates, but how many women over 75 with a degree. A census usually has this.
3. **Copy real people, or draw descriptions in those proportions.** Don't let the model invent them. In [one study](https://arxiv.org/abs/2503.16527) of about a million made-up personas, the more the model wrote, the further left the crowd drifted, until every US state voted Democratic in 2024.
4. **Count each group at its real size, then check.** This is called <dfn>weighting</dfn>. If a group is 10% of the country and 2% of your crowd, each of its members counts five times.

(The full version, which estimates each small group by borrowing from similar people before adding up, is called multilevel regression and poststratification, or MRP.)

Weighting can change the answer, in both directions. In a [test on Swiss referendums](https://arxiv.org/abs/2612.41197), the crowd was built from 654 real social-media accounts, 85% of them men. On limits to fireworks, the raw crowd said 41.4% yes. Weighted (with weights that were changed shortly before the results), it said 58.4%, and the real result was 59.8%.

On a tax rise for pensions, the raw crowd said 38.5% and the weighted one 52.5%. That one failed, with 44.8%. So weighting fixed the winner on one ballot and broke it on the other.

It fixes a lopsided crowd. It can't fix a model that gives the wrong answers for the people in it.

### How much must you know about someone?

Take one shopper. You could know her by her age and town. You could have her answers to a long survey. Or you could have sat with her for two hours. How much better does the copy get each time?

Joon Sung Park, then at Stanford, ran the best test of this I know of. His team gave [1,052 Americans](https://arxiv.org/abs/2411.10109) a two-hour interview led by an AI, surveyed them twice, two weeks apart, and built agents from different amounts of that data. The score covers 150 survey questions: how often did the agent give exactly the answer the person gave? Look at where the line starts, not only at who comes first.

{% include fc101/twin-recipes.html %}

| What the agent knows | Exact match |
|---|---|
| Nothing, always guesses the most common answer | 59.3% |
| Demographics | 60.4% |
| The person's other survey answers | 69.3% |
| A two-hour interview | 69.4% |
| Interview and survey answers | 72.8% |
| *The person, asked again two weeks later* | *79.5%* |

The first row is the one to remember. You get 59.3% for free, by giving everyone the most common answer. A tool that claims 60% on this kind of test has learned almost nothing about the individual.

The last row is the other half of the story. People don't agree with *themselves* all the time. Asked again after two weeks, they gave the same answer 79.5% of the time. This is called the <dfn>retest</dfn> score, and it is a sensible ceiling. So the real race runs from 59.3 to 79.5, and the best recipe covers about two thirds of it.

You may have seen this study quoted as "85% accurate". That comes from its 2024 version. It meant that agents matched people 85% as well as people matched themselves. It didn't mean 85% of answers were right, and the November 2026 version drops the headline.

### What makes a good twin?

Knowing age, sex and region barely helps. Interviews and surveys are worth about the same, and together they add about three points.

More data is not always better, though. A Columbia group built [open data on about 2,000 Americans](https://arxiv.org/abs/2505.17479), with around 500 questions each, and then tested twins made from it on 19 *new* studies. The paper is called [Digital Twins are Funhouse Mirrors](https://arxiv.org/abs/2509.19088). The correlation between a twin and its person was about 0.20. Knowing 500 answers about someone was barely better than knowing their demographics.

Why does rich data help in one study and not the other? My reading is that what counts is having information *close to the question*. If you want to know whether she will buy oat milk, one question about what she puts in her coffee beats 500 about politics.

A [third study](https://arxiv.org/abs/2609.13995) of 3,063 people fits this: demographics alone gave a correlation of 0.08 with people's attitudes, and adding their answers to related questions took it to 0.57.

And for games played with real money in Park's study, the richer data gave no gain at all. What people say and what they do are different things to copy.

### What does a simulated person cost?

Very little to run. Park's study gives both sides. With the two-hour interview included in the prompt, one simulated person cost about $0.72 for the whole set of questions, against $30 for a real participant taking the second survey. (The $0.72 is the model's list price for the text it processed. It leaves out the interview: people were paid $60 for that and the first survey.)

Cheap answers are not the same as information, though. Ask a simulator a thousand times and you get its one opinion, a thousand times. [One comparison](https://arxiv.org/abs/2611.38214) of 16 models worked out how many real people each was worth. On new polls the answer was between 7 and 49, depending on the model.

Those models were asked for the overall percentage directly and did not play personas, but the lesson carries over: a bigger crowd reduces random wobble, not the model's own bias.

**Key idea.** Always ask what you would score by giving everyone the most common answer. And one relevant fact beats a hundred irrelevant ones.
{: .fc-key}

## 20. What happens when agents talk to each other? {#agents-interacting}

When agents talk to each other they produce lifelike behaviour: news spreads, groups form, prices move. In the tests I found, it has not made the results more accurate overall.

It is easy to see why people want it. Fashion, panic and gossip don't come from people answering alone. If you want to know how a rumour spreads, you need agents who can pass it on.

### Small towns and social networks

The demo everyone remembers is [Generative Agents](https://arxiv.org/abs/2304.03442), from Park and his Stanford colleagues in 2023. They put 25 agents in a small game town, each with a memory, time to reflect, and plans for the day. One agent was given the idea of throwing a Valentine's party. The invitations went round by word of mouth, and the news reached 13 of the 25.

Nobody scripted that. It is a lovely result, and it was scored on whether the agents were *believable*, not on whether 25 real people would have done the same.

Later projects went bigger. [OASIS](https://arxiv.org/abs/2411.11581) cloned X and Reddit with up to a million agents. When it replayed 198 real rumours, the error was about 30%, and the simulated rumours didn't spread deep enough. [AgentSociety](https://arxiv.org/abs/2502.08691), from Tsinghua University, ran more than 10,000 agents in a city. Its best check against reality was people's movements during a hurricane, with 1,000 agents, and the match was judged by eye.

### Economies

Agents can also run households, trade shares and set interest rates. In [one study](https://arxiv.org/abs/2310.10436), 100 simulated households reproduced the usual link between inflation and unemployment over 20 simulated years. That sounds impressive until you learn how weak this kind of evidence is. In [another](https://arxiv.org/abs/2510.12189), the typical patterns of a stock market appeared with no language-model traders in it at all.

The most careful check I found is a [simulated Fed committee](https://conference.nber.org/conf_papers/f244384.pdf), tested on 218 real interest-rate meetings. Agents played the members, discussed, and set a rate. The average error was 8.3 basis points (hundredths of a percentage point). Always assuming no change gave 12.6. So the simulation did carry information. But the model could recall 97% of the real decisions when asked, so it may partly have been remembering.

The same team also made forecasts before some 2026 meetings. By its own count it missed April and June. It got October right, in line with what markets expected.

### Does talking help?

The Fed study ran the obvious test: take out the discussion. The error went from 8.3 to 8.0. So the talking added nothing overall. (On the 74 meetings where the rate moved, the version with discussion did slightly beat a third method, which combined the opinions by formula: 12.8 against 13.6.)

Two more tests point the same way:

- [MiroFish](https://github.com/666ghj/MiroFish), whose tagline is "Predicting Anything", went viral in 2026. In an [independent test](https://arxiv.org/abs/2608.04009) on five real events in disguise, it scored 63.1 out of 100. The plain model it runs on scored 63.4.
- In [a test of simulated group discussion](https://arxiv.org/abs/2612.12613), the error was 1.135. Assuming that nobody changes their mind gave 0.745.

Three tests are not many, and somebody may find the setting where interaction earns its keep. Rumours and fashions would be my first guess. For now, if someone shows you a beautiful animated town, ask what it scored with the talking switched off.

**Key idea.** Interaction makes the best demos. Where it has been tested, it hasn't bought accuracy overall.
{: .fc-key}

## 21. How do you check a simulation? {#checking-a-simulation}

You check a simulation by comparing it with real people facing the same situation, ideally with the simulation's answer locked away before the real one exists. An experiment is to a simulation what the outcome is to a forecast.

### Against surveys and experiments

The usual test takes a survey or an experiment that has already been run, simulates the same people answering the same questions, and compares.

Four comparisons are worth asking for:

- **Against real answers.** How many points off is it?
- **Against people's own retest.** People don't agree with themselves all the time (chapter 19), so 100% is not the target.
- **Against a dumb baseline.** Everyone gives the most common answer, or nothing changes. A simulation that loses to this is worthless.
- **Against just asking the model.** Skip the people and ask, "What will the survey say?" If that does as well, the crowd was decoration.

The weak point is the same as with backtests. If the survey was published before the model was trained, the model may simply remember it.

### Against the future

Elections are the best public test, because the date is fixed and the count is official. In 2026 Verasight, a company that sells surveys of real people, [froze simulated polls](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms) for 14 US Senate races about a month before the vote. Then it waited.

Measured against the count on 5 November, the simulated polls missed the winning margin by 8.3 points on average. Real polls from the same dates missed by 6.4, and the final polls by 4.9. The simulation picked 9 of the 14 winners.

Here are the other locked-in tests I trust most:

- **US president, 2024.** The best success I found. [PoSSUM](https://arxiv.org/abs/2503.05529), from two academics, had a model read the posts of about 1,000 real X users and fill in a survey for each, then weighted the results. Its final report, public on 31 October, got 50 of 51 states right. (Its national figure had Harris slightly ahead, and Trump won.) Of the six published AI forecasts of that election, though, four pointed to Harris.
- **Swiss referendums, November 2026.** In a [pre-registered test](https://arxiv.org/abs/2612.41197), three models typically missed by 5, 8 and 17 points. Polls missed by 2 to 4. The weighting was changed shortly before the results. With the weights registered first, the misses were 9, 11 and 17.
- **Baltimore, 2026.** The study in chapter 18. Good on order, poor on some levels.
- **Moral judgments, 2023.** Researchers asked an older model, GPT-3, to rate 60 short stories for how right or wrong they were, [filed its answers](https://osf.io/6pf3x), then asked 940 people. The [order matched almost perfectly](https://www.nature.com/articles/s41598-025-24700-6), a correlation of 0.98. Yet 53 of the 60 ratings were significantly off, because the model was too extreme. (It rated the stories directly, without playing people.)
- **One big experiment, 26 teams.** In the [Silicon Sample Benchmark](https://janpfander.github.io/llm_predictions_megastudy/), teams predicted how 16 messages would change people's trust in climate scientists. They could not see the results from 21,602 real people, which had been collected but not published. Chapter 22 has the scores.
- **[Social Simulation Arena](https://social-simulation-arena.com)**, led from MIT, is the first live public scoreboard I have found. Entries are locked 48 hours before the real numbers come out. On its scale 0 means repeating the last known value and 100 is perfect. The best entries are at about 22, and the results are preliminary. Entrants forecast public numbers and don't have to simulate anyone.

The pattern I see most often is the right order with the wrong numbers. In elections, simulated voters usually pick most of the winners, because most races are safe, and usually lose to polls on the margin.

Outside elections and surveys it gets thin. The clearest product case I found is a [public list of locked forecasts](https://github.com/minds-ai-co/forecast-ledger) kept by Minds, a company that sells synthetic audiences. (It isn't clear that individual people are being simulated underneath.) For the weekend of 6 to 8 November 2026 in US and Canadian cinemas, it gave *The Cat in the Hat* 35.3% of ticket revenue and *Godzilla Minus Zero* 20.0%. The real figures were 16.5% and 25.3%, so it picked the wrong winner. Minds locks forecasts of weekly music and film charts too.

Credit to them for publishing it. By the company's own count, its average error was 0.026 on what people say they intend to do and 0.191 on what they actually do. (Treat that as a hint: the second group is mostly entertainment charts, which are a different kind of question.) It marks its own work, and only a coded fingerprint of each forecast is public beforehand, so outsiders can't confirm that the numbers shown later are the ones that were locked.

Policy is thinner still. In December 2026 [12 simulated Fed members](https://github.com/vanderbilt-ai-studies/shadow-fomc), in a student project, correctly called a quarter-point rise the day before. Markets already put about 95% on it, and one plain call to an AI model passed the same tests for about an eighth of the cost.

And that was a policy *decision*. I found nobody who has publicly predicted a new policy's *effect* on people with a simulation and then checked it. Outside entertainment, I also found no such test for the sales of a new product, the clicks on an advert, the effect of a price, or the numbers from an A/B test (showing two versions to two random groups). That means I looked and didn't find one, not that none exists.

### What a fair test looks like

<dfn>Pre-registered</dfn> means the plan and the predictions were published before the result was known. A fair test of a simulation has five parts:

1. The population, the prompt and the model are written down first.
2. The prediction is stored somewhere public with a date on it.
3. Real people then face the same situation.
4. The score is compared with a poll, a simple baseline and the plain model.
5. Misses get published along with hits.

None of this is difficult. A company could do it with its next product launch.

**Key idea.** Ask when the prediction was locked. If the answer is "after", you are looking at a fit and not a test.
{: .fc-key}

## 22. How good are simulations today? {#how-good-is-simulation}

Simulations today are decent at the direction of an effect, and poor at its size, at how much people vary, and at individuals. They are useful for sorting ideas, and risky for deciding how much of something to buy.

Most of the scores in this chapter come from surveys and experiments whose results already existed. The few tests locked in beforehand are in [chapter 21](#checking-a-simulation).

### Direction, size and spread

These are three different questions, and one simulation can pass the first and fail the other two. Suppose you test a new label. *Direction:* does it raise sales or lower them? *Size:* by 1% or by 10%? *Spread:* does everybody like it a little, or do a few people love it while the rest shrug?

**Direction is the good part.** A [2026 paper in *Nature*](https://www.nature.com/articles/s41586-026-10742-x) asked GPT-4 to predict 469 effects from 70 US survey experiments. The predictions had a correlation of 0.85 with the real effects. (Correlation runs up to 1 and says whether two things move together, even if the sizes are off.)

Keep one number next to it: the pooled guesses of ordinary people scored 0.84. The model also did clearly worse on 15 bigger studies that tested many treatments at once.

In [a re-run of 156 experiments](https://arxiv.org/abs/2409.00128), 73 to 81% of the main effects came out the same way. The catch is that the models also "found" effects in most of the studies where there was none.

**Size is poor.** An <dfn>effect size</dfn> is how much difference the change made. In the *Nature* paper the predicted effects were about twice too large. In five experiments that Park's team ran, they were nearly five times too large.

**Spread is poor too.** Simulated people are too alike. In the Columbia study, twins varied less than real people on 154 of 164 outcomes. An average can hide this. In [one replication](https://doi.org/10.1017/pan.2024.5) of a real survey the averages looked fine, but 48% of the relationships between answers were different.

### Who gets misread?

Some groups more than others. Pew Research Center built twins of its own panel members and [missed by 12 points on average](https://www.pewresearch.org/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/). The errors were largest for Republicans, Black adults and people without a degree.

An [earlier study](https://arxiv.org/abs/2303.17548) compared models' opinions with those of 60 groups of Americans. The gap was about as wide as the one between Democrats and Republicans on climate change, and telling the model who to be didn't close it.

If your customers are well-off, online and talkative, the crowd may resemble them. If they aren't, it is more likely to be wrong, and about exactly the people you know least.

### Asking beats acting

You can use a model in two ways here. You can have it *play* 1,000 people and count, or you can just *ask* it what 1,000 people would do. In [a benchmark of 30 classic human effects](https://arxiv.org/abs/2611.28854), models scored 0.85 when asked what would happen and 0.45 when made to act it out.

The contest with 26 teams gives a second look. Each square below is one entry. Count the filled ones: those beat a prediction that the messages would do nothing at all.

{% include fc101/ask-vs-act.html %}

Only 1 of the 35 entries that simulated people had a smaller error than predicting "no effect", against 22 of the 31 that asked a model directly. These are my calculations from the project's public scores, and it is one experiment.

On getting the *order* of the messages right, the gap is less certain. The direct entries had a typical correlation of 0.56 against 0.42. But five teams tried both methods and got about the same correlation from each, so that part may be about the teams.

This doesn't make simulation pointless. A direct answer gives you a number, and a crowd gives you reasons, objections and people to look at more closely. It does mean the crowd should have to beat the simple question before you pay for it.

**Key idea.** Trust a simulation on "which of these two?", doubt it on "by how much?", and don't use it on "what will this person do?"
{: .fc-key}

## 23. Who builds and uses simulation? {#who-builds-simulation}

Simulation is sold mostly by young, well-funded companies to brands, banks and market researchers. I found no accuracy claim from any of them that has been independently verified. Their percentages also measure different things, so don't compare them.

As of 30 December 2026. Accuracy figures below are the companies' own.
{: .fc-asof}

### Companies

- **[Simile](https://www.simile.ai/blog/series-b)** is Joon Sung Park's company, founded with Michael Bernstein, Percy Liang and Lainie Yallen. It has raised [about $300M](https://finance.yahoo.com/technology/ai/articles/ai-startup-raised-300-million-040101685.html), most recently at a $2B valuation. You define a population, ask a question, and get a spread of answers. [Gallup](https://news.gallup.com/opinion/methodology/709373/gallup-begins-research-simulated-responses.aspx) became a partner in December, and says simulated answers will not feed its official estimates.
- **[Aaru](https://www.redpoint.com/content-hub/written/a-step-towards-predicting-the-future-our-investment-in-aaru-/)** (New York) raised an $80M Series A led by Redpoint. Before the 2024 election it [publicly favoured Harris](https://www.semafor.com/article/11/04/2024/an-ai-polling-startup-polls-bots-predicts-harris-will-win) in four of the seven swing states, and Trump won all seven, though its odds were close to even. Its best evidence is newer: it says it [ordered 92% of 340 brand pairs correctly](https://aaru.com/stories/population-simulation-at-the-replication-floor-summary) by real card spending, against 78% for a survey measure. That is on past data.
- **[Electric Twin](https://www.electrictwin.com/accuracy)** (London) sells synthetic audiences.
- **[Artificial Societies](https://societies.io/eval)** (London) simulates networks of people who influence each other.
- **[Synthetic Users](https://outcomes.syntheticusers.com/posts/us-midterms-2026-first-count/)** sells simulated interviews, and publishes its election misses as well as its hits.
- **[Fairgen](https://www.fairgen.ai)** (Israel) boosts small survey samples. It is unusually candid: in its own test, its twins were off by 8.1 points, against 5.1 for 200 real people.
- **The incumbents.** Qualtrics, Toluna and YouGov now offer synthetic panels as well.

The pollsters' association is wary. Its May 2026 report called synthetic answers [the riskiest use of AI](https://aapor.org/wp-content/uploads/2026/05/Responsible-AI-Integration-In-Survey-Research.pdf) it had looked at.

### What does it cost?

The model is cheap and the product isn't. [Synthetic Users](https://www.syntheticusers.com/pricing) starts at $12,500 a year. [Electric Twin](https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud/services/763372757220010) lists £50,000 to £150,000 a year in the UK government's catalogue. I found no public price for Aaru, or a reliable one for Simile.

For comparison, [Verasight](https://www.verasight.io/pricing) charges $3.50 for each finished survey by a real American adult, at 30 to 39 questions. Survey prices vary about tenfold depending on how people are recruited, so there is no single "price of a survey".

### Reading a vendor's accuracy claim

Take "85% accurate" from chapter 19. It sounded like 85 right answers in 100. It was really a ratio: agents matched people 69% of the time, people matched themselves 81% of the time, and 69 divided by 81 is 0.85. Both numbers were honest. The headline just wasn't about what you thought.

The same thing happens with the others. By its own account, Electric Twin's "96%" means answers are off by about four points on average. A "90%" quoted for Aaru's work with EY was [a rank correlation with an existing survey](https://www.ey.com/en_us/insights/wealth-asset-management/how-ai-simulation-accelerates-growth-in-wealth-and-asset-management), where the typical error was 7.1 points. Simile's head of product has [quoted "85% to 99%"](https://www.thestar.com.my/tech/tech-news/2026/07/31/to-know-what-your-customers-think-just-ask-their-ai-twins) without saying what was measured.

So when you see a percentage, ask:

1. **Percent of what?** Right answers, a ratio, a correlation, or 100 minus the error?
2. **Compared with what?** What would "everyone gives the most common answer" have scored?
3. **Locked in when?** Before the real result, or after?
4. **Checked by whom?**

There is a better kind of claim. Simile has published a second model that [estimates how far to trust each answer](https://www.simile.ai/blog/confidence). On its own test, answers marked "High" met the company's quality bar 95% of the time, and those marked "Low" 38%.

That bar was set by 14 of its staff, so it isn't proof. But a tool that says when it doesn't know is more useful than one that is always 90% accurate.

**Key idea.** An accuracy percentage without a baseline and a date is an advert.
{: .fc-key}

<p class="fc-part">Part E. Putting them together</p>

## 24. Forecast, simulate, or both? {#forecast-or-simulate}

Forecast when you need the odds of something with a clear outcome. Simulate when you need to compare options or find out why people react. Use both when a decision depends on how people respond, and check one against the other.

### Which one do you need?

Say you are launching a product. You have several questions, and they don't all want the same tool.

| Your question | Use | Why |
|---|---|---|
| Will a rival launch before us? | Forecast | One event, a date, public evidence |
| Will the regulator approve it by March? | Forecast | It marks itself in March |
| Which of these three slogans works best? | Simulate, then test the top two | You are comparing options, and direction is the strong side |
| What will annoy people about it? | Simulate | You want reasons, not odds |
| How many will we sell in the first year? | Neither alone | Size is where simulation is weakest; start from the sales of similar launches |
| Should we launch at $10 or $12? | Small real experiment | If you can test it on real people, do that |

Be most careful with sales, prices and advert clicks. Outside entertainment, I found no simulation that predicted any of them publicly beforehand and was then checked ([chapter 21](#checking-a-simulation)).

The last row is easy to forget. Both tools are substitutes for finding out, and sometimes finding out is cheap.

### Model plus market

A model and a market price can be blended, and sometimes the blend beats both. Go back to [the slider in chapter 16](#v-model-vs-market) and read it as a recipe this time: how much weight should the model get? Nearly all of it when nobody has traded, and about half at $100,000.

The evidence is thin, and most of it looks backwards:

- In Mantic's backtest, the blend beat both at $100,000 of trading, on events kept out of choosing the weight.
- In [Bridgewater's](https://arxiv.org/abs/2511.07678), the blend scored 0.106 against 0.111 for the market alone, with about a third of the weight on the model. I found no significance test.
- In [ForecastGym](https://arxiv.org/abs/2611.23045), a blend did *worse* than the market.

The first two are companies testing their own systems on old questions. I looked for a live test, with the weight fixed in advance, that shows a blend beating the market, and found none. The nearest live result is on ForecastBench's market questions, where an entry that mixes in the crowd's view [scored 68.5](https://raw.githubusercontent.com/forecastingresearch/forecastbench-datasets/main/leaderboards/csv/leaderboard_tournament.csv). Its twin without the crowd scored 66.2, and simply copying the price scored 68.9. The ranges on those scores overlap, so this shows neither a win nor a tie.

### Simulation plus forecast

The obvious idea is to simulate the people first and hand the result to the forecaster. So far it mostly hasn't helped. In [a test on the European Central Bank's survey of forecasters](https://arxiv.org/abs/2511.02458), giving the model 2,368 different personas made no measurable difference. In [a study of policy decisions](https://arxiv.org/abs/2609.03553), one prompt that covered all the actors beat a separate agent for each.

I found no large test, with predictions locked in beforehand, of an agent society against market prices.

There is a stranger combination that works by design. If the *world* is simulated, you can run it again from the same point [about a thousand times](https://arxiv.org/abs/2611.35160) and count how often an event happens. That gives you a very good estimate of the probability inside that world, which reality never does. FRI uses game worlds this way to grade forecasters.

### What-if questions

"If we do X, will Y happen?" is what decision-makers want to know, and it needs a bit of both halves. It is hard to score, because X may never happen.

The best precedent is from Covid. The [Scenario Modeling Hub](https://www.nature.com/articles/s41467-023-42680-x) published what-if projections and went back later to score them, checking two things separately: did the "if" come true, and was the "then" right? It beat a naive model, and did worse than ordinary four-week forecasts, which had fresher data.

You can copy that. Write "if we raise the price by 10%, we lose more than 5% of customers within three months: 30%". If you do raise the price, score it. If you don't, throw it away. After a couple of years you have a record on the only questions you really cared about.

**Key idea.** Forecast events, simulate reactions, and run a real test whenever you can afford one.
{: .fc-key}

## 25. How do you get started? {#getting-started}

The best way to start is to make ten forecasts of your own, by hand, before you touch any AI. It takes an hour, and it teaches you more about probability than this page can. Here is a first week that a beginner can really do.

### Forecast ten questions yourself

**Warm up.** [Quantified Intuitions](https://www.quantifiedintuitions.org/pastcasting) lets you forecast real past questions, with search limited to what was known then. You get feedback in minutes and not months.

**Day 1.** Pick eight questions that will resolve within a month. [Good Judgment Open](https://www.gjopen.com/challenges) and [Metaculus](https://www.metaculus.com/tournament/metaculus-cup-spring-2027/) (its spring cup opens on 4 January) are free and have plenty of well-written ones. Add two from your own work ("Will the supplier deliver by the 15th?"), written so that a stranger could settle them. Don't look at what the crowd says yet.

**Day 2.** For each, write down the base rate first, then two or three sub-questions, then your number. Use the whole range. If everything on your list is between 40 and 60%, you are hiding.

**All month.** Look at the list for five minutes every few days and move the numbers a little when something changes.

**At the end.** Work out ten Brier scores and average them. Always saying 50% would have got you 0.25. With only ten questions, luck will play a big part, so don't frame the result. Notice instead which misses surprised you. 

Watch the scales. The ones here run from 0 to 1. Good Judgment Open [uses the older 0 to 2 scale](https://www.gjopen.com/faq), so 70% on something that happens scores 0.18 there and 0.09 here: halve its scores to compare. Metaculus gives you points of its own, where higher is better, so work out the Brier score yourself.

### Score a model against yourself

Take the same ten questions, on the same day, to any AI model with web search. Give it this:

> Here is a question with a deadline and a rule for how it will be settled. Search for recent news and for similar past cases. State the base rate first. Then give your probability that the answer is yes, as a single number from 1 to 99.

Ask five times in five fresh chats, and take the average. Write it down *before* you compare it with your own number. At the end of the month you have three scores: yours, the model's, and the average of the two. I would bet on the average, though not with much confidence on ten questions.

Use only questions that have no answer yet, because the model may already know the old ones. If you want to go further, Metaculus has a [free bot template](https://github.com/Metaculus/metac-bot-template) that needs no code for the default version. Set a spending limit on your model account first: once switched on, it runs every 20 minutes.

### Run a small simulation

Start without any AI. [Parable of the Polygons](https://ncase.me/polygons/) is a playable version of Schelling's town, and ten minutes with it will teach you what a simulation is.

Then try one with a chatbot. Pick something you can check. A question you already asked your customers is ideal, or a question from a published survey that came out after the model was trained.

1. Write 20 short descriptions of people who look like the real group. Vary age, income, place and habits.
2. For each one, start a fresh chat: "You are this person. Here is the question. Answer as they would."
3. Count the answers.
4. In another fresh chat, just ask the model what percentage of such people would say yes.
5. Compare both with the real result, and with "everyone gives the most common answer".

If you know a little Python, [EDSL](https://github.com/expectedparrot/edsl) is a free library that does the same thing properly. With a cheap model, forty simulated answers should cost less than ten cents.

Look at how alike your 20 people sound. That is the spread problem from chapter 22, and seeing it once is worth more than reading about it.

### What to read

If you read five things, read these:

- [*Superforecasting*](https://www.abebooks.com/9780804136693/Superforecasting-Art-Science-Prediction-Tetlock-0804136696/plp) by Tetlock and Gardner, on the human side.
- [Ten Commandments for Aspiring Superforecasters](https://goodjudgment.com/philip-tetlocks-10-commandments-of-superforecasting/), if you have ten minutes and not a week.
- [Approaching Human-Level Forecasting with Language Models](https://arxiv.org/abs/2402.18563), for a complete AI system described step by step.
- [AI simulations of 1,000 people](https://arxiv.org/abs/2411.10109), Park's paper, in its latest version.
- [Digital Twins are Funhouse Mirrors](https://arxiv.org/abs/2509.19088), for what goes wrong.

**Key idea.** Keep score from the first day. Ten written-down forecasts beat a hundred opinions.
{: .fc-key}

## 26. What is still unsolved? {#open-problems}

The big open question in forecasting is whether AI can beat busy markets and handle long, "what if" questions. In simulation, it is whether simulating people adds anything beyond asking a good model.

### In forecasting

- **Beating a busy market, live, after costs.** I found nobody who has convincingly shown it.
- **A fresh human benchmark.** ForecastBench's claim of parity rests on forecasts that people made in July 2024.
- **Long horizons.** Almost nothing beyond six months has been scored.
- **What-if questions.** These are the ones decisions need, and only one branch ever happens.
- **Good training questions.** Out of 848,000 numerical ones, Mantic's filters kept about 3,900.
- **Knowing what to ask.** A perfect answer to a question nobody has is worth nothing.

### In simulation

- **Does it add anything?** When does a simulated crowd beat the plain model, or a market price? In the one blind contest I found, it mostly didn't.
- **Tests locked in beforehand.** They exist for votes, surveys, interest-rate decisions, weekly charts and a film weekend, and many are run by the sellers. Outside entertainment, I found none for a new product's sales, advert clicks, prices, an A/B test, or a policy's effect on people.
- **Spread.** Getting the average right is the easy half. Real people disagree with each other more.
- **Size.** Effects come out two to five times too big.
- **Real stakes.** Knowing more about a person helps an agent copy what they say. In Park's paid games it didn't help copy what they do.
- **Models are drifting away from people.** [Ordinary chatbot training seems to make models less human](https://arxiv.org/abs/2605.07632), and the gap grows with newer ones. One answer is to train on human behaviour directly: [Centaur](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12390832/), published in *Nature* in 2025, learned from over 10 million choices in 160 experiments.
- **Consent.** Whose permission do you need to build a copy of a real person? The pollsters' association has raised it, and I haven't seen a settled answer.

### What would change my mind

I would call AI better than the best humans if it beat a *fresh* group of superforecasters, on the same questions at the same time, by more than the margin of error. FRI's new round could show that.

I would believe AI beats markets if somebody published a year of live trades on busy markets, after costs, with an outside party keeping the record.

I would trust simulation for decisions if somebody took a policy that no one had tried, simulated its effect on people, published the answer with a date, and then let the world mark it. And then did it again, twenty times.

Take the government from chapter 3, choosing between two policies. It simulates both, locks the numbers, picks one, and comes back a year later to check. As far as I can find, nobody has done this in public. A contest called the [AI & Social Science Prediction League](https://www.drivendata.org/competitions/317/ai-social-science-prediction-league/), with more than 300 registered trials, has its first deadline on 1 March 2027, and could be a start.

I expect the two halves of this page to grow towards each other. Forecasting has the scoreboard and struggles with the "if". Simulation is built for the "if" and has a young scoreboard. If someone joins them properly, the government with its policy and the company with its bigger chocolate bar will both get an answer they can check.

**Key idea.** Whoever makes the claim, ask when it was locked in and who kept the score.
{: .fc-key}

## Glossary {#glossary}

Agent
: One simulated person, household or company that looks at its situation and does something in response. In forecasting, "agent" also means a model that chooses its own next step, such as what to search for. [Chapter 2](#what-is-simulation)

Agent-based model
: A simulation in which many agents follow rules, usually written by hand, and the result comes out of their combined behaviour. [Chapter 2](#what-is-simulation)

Backtest
: Running a system on questions that have already resolved, while trying to hide the answers from it. [Chapter 14](#testing-a-forecaster)

Base rate
: How often this kind of thing usually happens. The place to start before looking at what is special about the case. [Chapter 10](#asking-the-question)

Benchmark
: A shared set of questions used to rank different systems. [Chapter 14](#testing-a-forecaster)

Brier score
: The average squared gap between the probability you gave and what happened. 0 is perfect, and always saying 50% gives 0.25. [Chapter 5](#brier-score)

Calibration
: Whether your percentages match reality: of the things you call 70% likely, about 70% should happen. [Chapter 6](#calibration)

Digital twin
: A simulated copy of one particular real person, built from an interview, survey answers or past behaviour. [Chapter 18](#how-simulation-works)

Effect size
: How much difference a change made, as opposed to which way it went. [Chapter 22](#how-good-is-simulation)

Ensemble
: Several forecasts combined into one, usually by averaging. [Chapter 12](#combining-forecasts)

Judgmental forecasting
: Forecasting by research and reasoning, for events with no useful history of numbers to extend. [Chapter 1](#what-is-forecasting)

Leakage
: Information from after the event getting into a test that was supposed to know only the past. [Chapter 14](#testing-a-forecaster)

Liquidity
: How easily you can buy or sell in a market without moving the price. A busy market with many traders is liquid, a quiet one is thin. [Chapter 8](#prediction-markets)

Prediction market
: A market where people trade contracts that pay out if an event happens, so that the price works as a forecast. [Chapter 8](#prediction-markets)

Reinforcement learning (RL)
: Training a model by letting it try, rewarding good results and repeating. In forecasting the reward is a score such as the Brier score. [Chapter 13](#training-a-forecaster)

Resolution
: Two meanings. In scoring, it is how well your numbers separate what happens from what doesn't. For a question or a market, it is the moment the answer is settled. [Chapter 6](#calibration)

Retest
: Asking the same people the same questions again later. How often they agree with themselves is a sensible ceiling for a digital twin. [Chapter 19](#building-the-people)

Retrieval
: Searching for news, data and documents and putting them in front of a model before it answers. [Chapter 11](#finding-evidence)

Scaffold
: The code around a model that decides what it does in which order and gives it tools. [Chapter 9](#how-ai-forecasting-works)

Silicon sample
: A set of simulated survey respondents, each described by things like age, region and politics. [Chapter 18](#how-simulation-works)

Simulated society
: A simulation in which the agents talk, trade or vote with each other. [Chapter 20](#agents-interacting)

Superforecaster
: One of the people the Good Judgment Project picked as its most accurate forecasters, roughly the top 2%. [Chapter 7](#human-forecasters)

## Common questions {#faq}

<details markdown="1"><summary>What is AI forecasting?</summary>

AI forecasting means using an AI system to put a probability on a future event, such as "there is a 15% chance that a court fines this company by December". The system breaks up the question, searches for evidence, makes several forecasts and combines them. It is scored once the outcome is known. [Chapter 9](#how-ai-forecasting-works) walks through one.

</details>

<details markdown="1"><summary>Can AI predict the future?</summary>

AI can't tell you what will happen, but it can give useful odds. On short questions with clear answers, the best AI systems are about as accurate as the best human forecasters. For events more than about six months away there is almost no scored evidence, so treat confident claims about the distant future with suspicion.

</details>

<details markdown="1"><summary>Is AI better than superforecasters?</summary>

On short, clear questions the two can no longer be clearly separated, and AI has not been shown to be better. On ForecastBench on 30 December 2026, the best AI system scored 68.0 and the superforecaster median was 67.3, which is too close to separate. The human forecasts date from July 2024, and a fresh human round has not been published yet. See [chapter 15](#ai-vs-humans).

</details>

<details markdown="1"><summary>Can ChatGPT or Claude forecast events?</summary>

ChatGPT and Claude will give you a probability if you ask, and with web search the number can be sensible. A model given one prompt does clearly worse than a full system, though. On Metaculus's single-prompt test the best listed model scores about 16, against 34 for professional forecasters. Turn on search, ask several times, and average the answers.

</details>

<details markdown="1"><summary>Can AI beat prediction markets?</summary>

AI has not convincingly beaten busy prediction markets live and after costs. In a live test on 506 US midterm races, all seven models did worse than Polymarket. In new markets with little trading, one company's own backtest, in which the model could see the price, found its model closer to the outcome than the price in 84% of cases at the open. See [chapter 16](#ai-vs-market).

</details>

<details markdown="1"><summary>What is a good Brier score?</summary>

A good Brier score is one that beats other forecasters on the same questions. On the usual 0 to 1 scale, 0 is perfect and always saying 50% gives 0.25, so anything above 0.25 is worse than a shrug. Hard questions push everybody's score up. Some older papers use a 0 to 2 scale, which doubles the number for yes/no questions.

</details>

<details markdown="1"><summary>What is a digital twin of a person?</summary>

A digital twin of a person is an AI agent built to answer as that person would, using an interview, their survey answers or their past behaviour. In the best study I found, twins gave a person's exact survey answer 72.8% of the time. Always guessing the most common answer got 59.3%, and people matched themselves 79.5% of the time.

</details>

<details markdown="1"><summary>Are synthetic survey respondents accurate?</summary>

Synthetic survey respondents are useful for the direction of an effect, and much weaker on exact percentages, on how much people differ and on individuals. When Pew Research Center copied its own panel members, the simulated answers missed by 12 points on average. The pollsters' association calls them the riskiest use of AI it has reviewed. Most accuracy scores come from surveys that had already been run. Tests locked in beforehand are new and few, and outside entertainment I found none for a new product's sales, advert clicks, prices, an A/B test or a policy's effect on people. See [chapter 22](#how-good-is-simulation).

</details>

## Timeline {#timeline}

The history of both halves in one table. Forecasting and simulation grew up separately, and only recently started using the same models.

| Year | Half | What happened |
|---|---|---|
| 1950 | Forecasting | Glenn Brier publishes his [score for weather forecasts](https://journals.ametsoc.org/view/journals/mwre/78/1/1520-0493_1950_078_0001_vofeit_2_0_co_2.xml) |
| 1971 | Simulation | Thomas Schelling's [segregation model](https://www.stat.berkeley.edu/~aldous/157/Papers/Schelling_Seg_Models.pdf) |
| 1996 | Simulation | An artificial [stock market](https://sites.santafe.edu/~wbarthur/Papers/Artif_Mkt.pdf) at the Santa Fe Institute, with bubbles and crashes |
| 2005 | Forecasting | Tetlock publishes his [twenty-year study of political experts](https://www.newyorker.com/magazine/2005/12/05/everybodys-an-expert) |
| 2011 to 2015 | Forecasting | The IARPA tournament, and the first [superforecasters](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf) |
| 2022 | Forecasting | [Autocast](https://arxiv.org/abs/2206.15474): on true-or-false questions, the best model gets 65% right, the human crowd 92% |
| 2022 to 2023 | Simulation | [Out of One, Many](https://arxiv.org/abs/2209.06899) and [Homo Silicus](https://arxiv.org/abs/2301.07543): language models stand in for survey respondents and for people in economics experiments |
| April 2023 | Simulation | [Generative Agents](https://arxiv.org/abs/2304.03442): 25 agents and a Valentine's party |
| October 2023 | Forecasting | [GPT-4 enters a live tournament](https://arxiv.org/abs/2310.13014) and does no better than always saying 50% |
| February 2024 | Forecasting | The [Berkeley system](https://arxiv.org/abs/2402.18563) with search comes close to the crowd, in a backtest |
| September 2024 | Forecasting | A ["superhuman" claim](https://safe.ai/blog/forecasting), quickly disputed; [ForecastBench](https://arxiv.org/abs/2409.19839) is launched, asking only about the future |
| November 2024 | Simulation | Park's [1,052 interviewed Americans](https://arxiv.org/abs/2411.10109), and the "85%" headline |
| May 2025 | Forecasting | Lightning Rod Labs trains a small model on [110,000 resolved questions](https://arxiv.org/abs/2505.17989) |
| July 2025 | Simulation | [Centaur](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12390832/), a model trained on over 10 million human choices |
| September 2025 | Simulation | [Digital Twins are Funhouse Mirrors](https://arxiv.org/abs/2509.19088): 500 answers per person add almost nothing on new studies |
| July 2026 | Both | FRI says AI has [likely reached parity](https://forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity) with superforecasters; the [*Nature* paper](https://www.nature.com/articles/s41586-026-10742-x) on predicting experiments; Simile raises money at a [$2B valuation](https://www.simile.ai/blog/series-b) |
| Summer 2026 | Forecasting | [A bot wins the Metaculus Cup](https://www.metaculus.com/notebooks/45734/announcing-the-metaculus-cup-summer-2026-winners/) for the first time |
| November 2026 | Simulation | [Simulated polls lose to real ones](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms) on margin in the US midterms; the [Baltimore test](https://arxiv.org/abs/2611.31532) is published |
| December 2026 | Forecasting | [SwingState](https://arxiv.org/abs/2612.17741): seven models, 506 races, all behind Polymarket |

## References {#references}

### Human forecasting

- Brier (1950), [Verification of forecasts expressed in terms of probability](https://journals.ametsoc.org/view/journals/mwre/78/1/1520-0493_1950_078_0001_vofeit_2_0_co_2.xml)
- Tetlock and Gardner (2015), *Superforecasting* ([publisher's excerpt](https://www.abebooks.com/9780804136693/Superforecasting-Art-Science-Prediction-Tetlock-0804136696/plp))
- Tetlock et al. (2014), [Forecasting tournaments: tools for increasing transparency and improving debate](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2014---forecasting-tournaments-tools-for-increasing-transparency-and-improving-debate.pdf)
- Mellers et al. (2014), [the first results of the IARPA tournament](https://escholarship.org/content/qt4rg4n9vr/qt4rg4n9vr_noSplash_4ff67e56b3dac616e0163b75090705e6.pdf)
- Mellers et al. (2015), [the superforecasters paper](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf)
- Goldstein, Hartman, Comstock and Baumgarten (2015), [Good Judgment Project vs the intelligence community's prediction market](https://goodjudgment.com/wp-content/uploads/2020/11/Goldstein-et-al-GJP-vs-ICPM.pdf)
- Chang et al. (2016), [forecasting training and what it changed](https://sjdm.org/~baron/journal/16/16511/jdm16511.html)
- Atanasov et al. (2020), [on small, frequent updates](https://faculty.wharton.upenn.edu/wp-content/uploads/2022/03/1-s2.0-S0749597819300949-main.pdf)
- Menand (2005), [Everybody's an Expert](https://www.newyorker.com/magazine/2005/12/05/everybodys-an-expert), The New Yorker
- Freakonomics, [How to Be Less Terrible at Predicting the Future](https://freakonomics.com/podcast/how-to-be-less-terrible-at-predicting-the-future/)
- Hyndman and Athanasopoulos, *Forecasting: Principles and Practice*, [chapter 1](https://otexts.com/fpp3/data-methods.html) and [chapter 6](https://otexts.com/fpp3/judgmental.html)
- Cowgill and Zitzewitz (2013), [Corporate Prediction Markets](https://business.columbia.edu/sites/default/files-efs/pubfiles/25925/CowgillCorporatePredictionMarkets.pdf)
- Pew Research Center (September 2026), [prediction market trading volume](https://www.pewresearch.org/short-reads/2026/09/23/prediction-markets-trading-volume-doubled-between-may-and-july-largely-driven-by-sports/)

### Prediction markets and calibration

- Wolfers and Zitzewitz (2004), [Prediction Markets](https://users.nber.org/~jwolfers/papers/Predictionmarkets.pdf)
- Rhode and Strumpf (2006 draft), [on attempts to manipulate markets](https://conference.nber.org/confer/2006/daes06/rhode.pdf)
- Paul Tetlock (2008), [on liquidity and efficiency](https://business.columbia.edu/sites/default/files-efs/pubfiles/3098/Tetlock_SSRN_Liquidity_and_Efficiency.pdf)
- Bickel, Floehr and Kim (2011), [on the calibration of US rain forecasts](https://utw10181.utweb.utexas.edu/Papers/NWS_Calibration.pdf)
- Rasooly and Rozzi (2025), [a field test of market manipulation](https://arxiv.org/abs/2503.03312)
- Bürgi, Deng and Whelan, [on Kalshi's prices](https://www.karlwhelan.com/Papers/Kalshi.pdf)
- Le (2026), [on Kalshi and Polymarket prices far from the end date](https://arxiv.org/abs/2602.19520)
- Kampakis et al. (2026), [on 491,202 Polymarket markets](https://arxiv.org/abs/2612.15568)
- Metaculus, [guide to writing questions](https://www.metaculus.com/question-writing/)

### AI forecasting

- Zou et al. (2022), [Forecasting Future World Events with Neural Networks](https://arxiv.org/abs/2206.15474) (Autocast)
- Schoenegger and Park (2023), [GPT-4 in a real-world forecasting tournament](https://arxiv.org/abs/2310.13014)
- Schoenegger, Park, Karger, Trott and Tetlock (2024), [AI-augmented predictions](https://arxiv.org/abs/2402.07862)
- Halawi, Zhang, Yueh-Han and Steinhardt (2024), [Approaching Human-Level Forecasting with Language Models](https://arxiv.org/abs/2402.18563)
- Schoenegger, Tuminauskaite, Park and Tetlock (2024), [Wisdom of the Silicon Crowd](https://arxiv.org/abs/2402.19379)
- Phan, Khoja, Mazeika and Hendrycks (2024), [LLMs are superhuman forecasters](https://safe.ai/blog/forecasting), and [FutureSearch's reply](https://www.lesswrong.com/posts/uGkRcHqatmPkvpGLq/)
- Karger et al. (2024), [ForecastBench](https://arxiv.org/abs/2409.19839)
- Turtel et al. (2025), [reinforcement learning on outcomes](https://arxiv.org/abs/2505.17989)
- Paleka, Goel, Geiping and Tramèr (2025), [Pitfalls in evaluating language model forecasters](https://arxiv.org/abs/2506.00723)
- Schoenegger, Jones, Tetlock and Mellers (2025), [on prompting for forecasts](https://arxiv.org/abs/2506.01578)
- Alur, Stadie, Kang et al. (2025), [AIA Forecaster](https://arxiv.org/abs/2511.07678), Bridgewater
- Schneider and Schramm (2025), [on debate between models](https://arxiv.org/abs/2512.22625)
- Bosse et al. (2026), [on researching sub-questions first](https://arxiv.org/abs/2601.22444), FutureSearch
- Mantic and Thinking Machines (March 2026), [Training LLMs to Predict World Events](https://thinkingmachines.ai/news/training-llms-to-predict-world-events/)
- Zhang et al. (2026), [Prediction Arena](https://arxiv.org/abs/2604.07355)
- Mantic (September 2026), [Backtesting against Polymarket](https://blog.mantic.com/p/backtesting-against-polymarket)
- Mantic and Thinking Machines (November 2026), [Training a scalable forecasting agent](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/)
- Tao, Li and Fan (2026), [ForecastGym](https://arxiv.org/abs/2611.23045)
- Watson, Cho, Huyen, Jabarian and Mireshghallah (2026), [SwingState](https://arxiv.org/abs/2612.17741)
- FRI (July 2026), [AI models have likely reached parity](https://forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity)
- Good Judgment (2026), [What ForecastBench Doesn't Measure (Yet)](https://goodjudgment.substack.com/p/what-forecastbench-doesnt-measure) and [Not So Fast](https://goodjudgment.substack.com/p/not-so-fast)
- Metaculus (2026), [summer pros vs bots results](https://www.metaculus.com/notebooks/46787/futureeval-summer-2026-results/), [summer cup winners](https://www.metaculus.com/notebooks/45734/announcing-the-metaculus-cup-summer-2026-winners/) and [What 11 analyses say](https://www.metaculus.com/notebooks/43363/ai-forecasting-in-2026/)

### Agent simulation

- Schelling (1971), [Dynamic Models of Segregation](https://www.stat.berkeley.edu/~aldous/157/Papers/Schelling_Seg_Models.pdf)
- Epstein (2008), [Why Model?](https://www.jasss.org/11/4/12.html)
- Park et al. (2022), [Social Simulacra](https://arxiv.org/abs/2208.04024)
- Park et al. (2023), [Generative Agents](https://arxiv.org/abs/2304.03442)
- Park et al. (2024, revised November 2026), [AI simulations of 1,000 people](https://arxiv.org/abs/2411.10109)
- Argyle et al. (2023), [Out of One, Many](https://arxiv.org/abs/2209.06899)
- Horton, Filippas and Manning (2023, revised 2026), [Homo Silicus](https://arxiv.org/abs/2301.07543)
- Santurkar et al. (2023), [OpinionQA](https://arxiv.org/abs/2303.17548)
- Bisbee et al. (2024), [on synthetic survey answers](https://doi.org/10.1017/pan.2024.5), *Political Analysis*
- Yang et al. (2024), [OASIS](https://arxiv.org/abs/2411.11581)
- Piao et al. (2025), [AgentSociety](https://arxiv.org/abs/2502.08691)
- Larooij and Törnberg (2025), [on validating generative social simulation](https://arxiv.org/abs/2504.03274)
- Toubia et al. (2025), [Twin-2K-500](https://arxiv.org/abs/2505.17479)
- Binz et al. (2025), [Centaur](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12390832/), *Nature*
- Peng et al. (2026), [Digital Twins are Funhouse Mirrors](https://arxiv.org/abs/2509.19088)
- Ashokkumar, Hewitt, Ghezae and Willer (2026), [Large language models can predict the results of social science experiments](https://www.nature.com/articles/s41586-026-10742-x), *Nature*
- Kazinnik and Sinclair (2026), [FOMC In Silico](https://conference.nber.org/conf_papers/f244384.pdf)
- Bafna, MacComas, Bader and Gligorić (2026), [the Baltimore forward test](https://arxiv.org/abs/2611.31532)
- Cerina and Duch (2025), [PoSSUM](https://arxiv.org/abs/2503.05529)
- Pfänder et al. (2026), [Silicon Sample Benchmark](https://janpfander.github.io/llm_predictions_megastudy/)
- Duch, Guenther and Low (2026), [the Swiss referendum test](https://arxiv.org/abs/2612.41197)
- Zheng et al. (2026), [REFLEX](https://arxiv.org/abs/2611.28854)
- Li et al. (2025), [on personas written by language models](https://arxiv.org/abs/2503.16527)
- Bang et al. (2026), [how many people a simulator is worth](https://arxiv.org/abs/2611.38214)
- Grizzard et al., [on GPT-3 predicting moral judgments](https://www.nature.com/articles/s41598-025-24700-6)
- Minds (2026), [forecast ledger](https://github.com/minds-ai-co/forecast-ledger)
- Verasight (2026), [synthetic polls vs real surveys in the midterms](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms)
- Pew Research Center (September 2026), [Can AI stand in for human survey-takers?](https://www.pewresearch.org/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/)
- Park on [Latent Space](https://latent.space/p/simile/), on what Simile's clients want
