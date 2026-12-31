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
- id: forecasting-vs-simulation
  t: 3. How they differ
- id: why-forecasting-matters
  t: 4. Why forecast
- id: why-simulation-matters
  t: 5. Why simulate
- id: converge-diverge
  t: 6. Where they meet
- id: how-good-today
  t: 7. How good today
- id: who-uses-each
  t: 8. Who uses each
- id: forecast-or-simulate
  t: 9. Which to use
- id: glossary
  t: Glossary
- id: faq
  t: Common questions
- id: references
  t: References
extra: fc101
image:
  path: /assets/ai-for-forecasting.png
  width: 1200
  height: 630
  alt: A question mark in the middle. On the left, lines meet in one number, 62%.
    On the right, lines fan out to a crowd of small people.
---

<p style="border:1px solid var(--line);border-radius:6px;background:var(--surface);padding:.6em .9em"><strong>Draft for review. Please don't share.</strong></p>

Updated 31 December 2026. About 30 minutes to read.
{: .fc-meta}

<p class="fc-key"><strong>Part 1. The introduction</strong> (you are here): what each one is, why it matters, and when to use which<br>
<a href="/drafts/how-ai-forecasting-works-bwddehdh/">Part 2. How AI forecasting works</a>: scoring, building, testing, and who is ahead<br>
<a href="/drafts/how-ai-simulation-works-cfgyecha/">Part 3. How AI simulation works</a>: building the people, checking them, and the research behind it</p>

{% include fc101/cover.html %}

Will people switch to a competitor if we raise the price by 10%? There are two ways to put that to an AI. You can ask it for the odds. Or you can ask it to build a hundred of your customers, show each of them the new price, and see what they do.

The first is forecasting and the second is simulation. Look at what comes out of each side.

{% include fc101/one-question-two-ways.html %}

The left machine returns a single number, 30%. The right one returns 100 simulated customers, of whom 30 switch. (The numbers are made up.) They look like the same answer, and they aren't: the first says how likely an event is, the second says how many people in a crowd did something. This post is about that difference, and about when you want which.

I am Nikhil, one of the co-founders of [Agara](https://app.agara.xyz), and I wrote the introduction I wanted to read when I started: basics first, plain words, and a source next to the numbers. If you want to build one of these, or know who is ahead, [Part 2](/drafts/how-ai-forecasting-works-bwddehdh/) and [Part 3](/drafts/how-ai-simulation-works-cfgyecha/) go deep.

## The short version {#short-version}

- **AI forecasting** means a model researches a question and gives you a probability. **Agent simulation** means many AI agents play people, and you read off what the crowd does.
- A forecast is a claim that the future will mark. A simulation is a method, and somebody has to go and check it.
- Forecasting matters because every decision has a forecast hidden in it. Simulation matters because it lets you try options you can't try for real.
- They run on the same language models. They part over what they ask. They now share a way of keeping score, and both struggle with "what if" questions.
- On questions that settle within weeks or months and have clear answers, tests can't clearly tell the best AI forecasters from the best people. Nobody has convincingly shown an AI beating busy prediction markets.
- Simulations are decent at telling which way a big effect goes. They are weak at picking the best of several similar messages, and poor at how big the effect is, at how much people differ, and at copying one person.
- Forecast events, simulate reactions, and run a real test whenever you can afford one.

<details open id="contents"><summary>Contents</summary>
<div>
<div><p class="fc-part">What they are</p><ol>
<li><a href="#what-is-forecasting">1. What is forecasting?</a></li>
<li><a href="#what-is-simulation">2. What is simulation?</a></li>
<li><a href="#forecasting-vs-simulation">3. Forecasting vs simulation: what is the difference?</a></li>
</ol></div>
<div><p class="fc-part">Why they matter</p><ol>
<li><a href="#why-forecasting-matters">4. Why does forecasting matter?</a></li>
<li><a href="#why-simulation-matters">5. Why does simulation matter?</a></li>
</ol></div>
<div><p class="fc-part">Side by side</p><ol>
<li><a href="#converge-diverge">6. Where do the two meet, and where do they part?</a></li>
<li><a href="#how-good-today">7. How good is each one today?</a></li>
</ol></div>
<div><p class="fc-part">Using them</p><ol>
<li><a href="#who-uses-each">8. Who uses each one?</a></li>
<li><a href="#forecast-or-simulate">9. When should you forecast, and when should you simulate?</a></li>
</ol></div>
<div><p class="fc-part">At the end</p><ol>
<li><a href="#glossary">Glossary</a></li>
<li><a href="#faq">Common questions</a></li>
<li><a href="#timeline">Timeline</a></li>
<li><a href="#references">References</a></li>
</ol></div>
</div>
</details>

<p class="fc-part">What they are</p>

## 1. What is forecasting? {#what-is-forecasting}

Forecasting means saying what you think will happen before it happens, clearly enough that somebody can check later. In these posts a <dfn>forecast</dfn> is a probability on a dated event: "there is a 30% chance that this law passes by 30 June".

That sentence has three parts, and you need all of them. There is an event (the law passes), a deadline (30 June) and a number (30%). Drop the deadline and you can never be wrong. Drop the number and nobody knows what you meant. "It might well pass" can be claimed as a win either way.

### Forecasts, goals and plans

These three get mixed up at work all the time. The [standard open textbook](https://otexts.com/fpp3/judgmental.html) on forecasting keeps them apart:

- A **forecast** is what you think will happen.
- A **goal** is what you want to happen.
- A **plan** is what you will do about it.

"We will sell 10,000 units" is usually a goal dressed up as a forecast. A quick test is to ask the person for their odds of missing it.

### Statistical and judgmental forecasting

<dfn>Statistical forecasting</dfn> works when you have [numbers about the past and some reason to think the pattern continues](https://otexts.com/fpp3/data-methods.html). Electricity demand, monthly sales, temperature. You take past measurements in order, such as sales month by month, find the pattern and extend it. (Textbooks call it *quantitative* forecasting.)

AI has arrived here too. Models such as [Google's TimesFM](https://arxiv.org/abs/2310.10688) and [Amazon's Chronos](https://arxiv.org/abs/2403.07815) learn from billions of past data points and then extend a series they have never seen. The newest usually beat simple methods on average, but most of that evidence comes from their makers. [One independent test](https://arxiv.org/abs/2610.00589) found that neither the AI models nor the classical ones won everywhere.

<dfn>Judgmental forecasting</dfn> is what you do when that history doesn't exist: [a new product, a new competitor, a new policy](https://otexts.com/fpp3/judgmental.html). The textbook's example is Australia's 2012 law that put cigarettes in plain packaging. No country had done it before, so there was no series to fit. Somebody had to think it through: how do smokers choose a brand, what happened with earlier restrictions, how will the companies respond?

These posts are about the second kind. Will this leader still be in office in June? Will this company ship its product this year? You research, you reason about knock-on effects, and then you commit to a number. The border isn't perfectly clean, because people also use judgment to adjust statistical forecasts, but it is good enough for what follows.

### What does "70%" mean?

A 70% forecast means that if you made many forecasts like it, about 70 in every 100 should come true. It does not mean "yes". Three times in ten, the thing you called 70% likely won't happen, and you won't have made a mistake.

This is why one result tells you almost nothing about a forecaster. If I say 70% and it doesn't happen, I may be bad at this, or it may just be one of the three. You need many forecasts, and a way to add them up. [Chapter 7](#how-good-today) has the short version.

### What happens inside an AI forecast

Picture a careful analyst with a stack of newspapers and a deadline. An AI forecaster copies what that analyst does. Take the question "Will a court fine this company more than $500M by the end of next year?"

1. **Pin down the question.** What exactly counts, by when, and who decides?
2. **Break it up.** How often do cases like this end in a fine that big? Can the court rule in time? Could the two sides settle first?
3. **Search.** Read the news, the court filings and the record of similar cases.
4. **Forecast, several times.** Each run weighs the evidence a little differently. Say they come back with 14, 18, 22, 16 and 20%.
5. **Combine.** The average is 18%.
6. **Correct.** If this system's 18% forecasts have come true about 15% of the time, the answer becomes 15%.
7. **Wait, and score.** The deadline comes and the world marks it.

(The numbers are invented.) Everything after that is detail: how to search well, how many runs, when to stop. [Part 2](/drafts/how-ai-forecasting-works-bwddehdh/) opens each step.

**Key idea.** A forecast is an event, a deadline and a probability. If any of the three is missing, it can't be scored.
{: .fc-key}

## 2. What is simulation? {#what-is-simulation}

Simulation means building a small working copy of a situation, letting it run, and watching what happens. In these posts the thing being copied is people: you build a crowd of agents, put them in a situation, and read off what the crowd does.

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

### What happens inside an AI simulation

Picture a survey company whose respondents are all played by a machine. Say you run a shop and want to know what a 10% price rise would do.

1. **Choose the crowd.** Your own customers, not "people".
2. **Describe each person.** Age, town, how often they buy, and anything they have told you before.
3. **Show them the situation.** The new price, in the words a customer would see.
4. **Collect the answers.** Some leave, some grumble and stay, some don't notice.
5. **Add them up,** so that the crowd has the same mix as the real one.
6. **Check against real people.** Without this step you have a story and not a measurement.

The crowd can also be allowed to talk. Then you are simulating a small society and not a survey, and news and moods can spread. [Part 3](/drafts/how-ai-simulation-works-cfgyecha/) goes through all of it, with a real study from start to finish.

One thing you use every day already works like this. A weather app runs on a simulation of the atmosphere, and it is [checked against the real weather all the time](https://www.ecmwf.int/en/forecasts/quality-our-forecasts). So nothing about simulation makes it untestable. Simulations of people are just younger, harder to check, and checked less often.

**Key idea.** In a simulation you don't state the outcome. You build the people, and the outcome is whatever they do.
{: .fc-key}

## 3. Forecasting vs simulation: what is the difference? {#forecasting-vs-simulation}

A forecast is a claim about an outcome, and a simulation is a method for producing behaviour. People mix them up because both promise to tell you about the future.

Take one business question: **will people switch to a competitor if we raise the price by 10%?**

- *Asked as a forecast:* "What is the probability that we lose more than 5% of our customers within three months of raising the price?" You get one number. In three months the event settles and you can score it, though it takes many such forecasts to know if you are any good.
- *Asked as a simulation:* "Here are 1,000 simulated customers. Show each of them the new price. What do they do?" You get a spread of behaviour. Some leave, some grumble and stay, some don't notice. You can then try 5% instead of 10%, or add a loyalty discount, and run it again.

### A map of the field

The map below has the two halves side by side. In these posts forecasting is always green and simulation is always orange.

{% include fc101/field-map.html %}

One half predicts the event and the other half copies the people, and each has its own methods, its own tests and its own companies. [Part 2](/drafts/how-ai-forecasting-works-bwddehdh/) walks through the green half and [Part 3](/drafts/how-ai-simulation-works-cfgyecha/) through the orange one. Don't worry about the unfamiliar words on the map. You don't need them here.

The next picture lines up five differences. The one to look at is "who marks it".

{% include fc101/forecast-vs-simulate.html %}

Reading it across: forecasting asks what will happen, simulation asks what people would do if something changed. Forecasting models the event, simulation models the people. One gives a probability, the other a spread of answers. They also fail differently. A bad forecast is overconfident, or no better than the market price. A bad simulation makes people too average and too agreeable, and makes effects too big.

### Who marks the answer?

"Will this law pass by June?" marks itself. June arrives and everyone can see who was right.

"What would customers do if we raised the price?" does not, because only one version of the world happens. If you raise the price, you never see the world where you didn't. The way round this is an experiment: show the new price to a random half of your customers. That gives you the average effect across many people. It still can't show you both outcomes for one country or one launch.

It is tempting to conclude that forecasting is tested against reality and simulation isn't. That goes too far. Simulated people are scored often, but mostly against surveys and experiments whose answers already existed. Tests where the prediction is locked in before the answer is known do exist, for elections, surveys, interest-rate decisions and one film weekend among others. They are new and few, and many are run by the people who sell or build the tool.

A simulation becomes a forecast once you fix its output, put a date on it, and say what would prove it wrong.

**Key idea.** Forecasters get graded when the future arrives. Simulators get graded only when somebody compares them with a real result.
{: .fc-key}

<p class="fc-part">Why they matter</p>

## 4. Why does forecasting matter? {#why-forecasting-matters}

Forecasting matters because most decisions are forecasts in disguise. A government choosing a policy is betting on what the policy will do. A company selling a chocolate bar with 10% more chocolate is betting on how customers will react. A better forecast means a better bet, and it is usually cheaper than finding out the hard way.

For stock prices the value is obvious. For everything else it is less obvious, so here are three places that already use forecasts of the judgmental kind. All of these were made by people. What AI adds is a low price. Running one forecast costs from [under a cent](https://abstraction.substack.com/p/deploying-a-forecasting-bot) for a bare experimental bot to [$3 to $5](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/) for one that won a tournament, by their makers' own figures. So you can ask a hundred questions, and ask them again tomorrow.

### Companies

Google, Ford and a large materials company each ran internal prediction markets, where staff traded on questions such as demand and deadlines. (In a <dfn>prediction market</dfn>, people trade contracts that pay out if an event happens, so the price works as a forecast. [Part 2 explains how](/drafts/how-ai-forecasting-works-bwddehdh/#prediction-markets).) The markets [beat the companies' own expert forecasts](https://business.columbia.edu/sites/default/files-efs/pubfiles/25925/CowgillCorporatePredictionMarkets.pdf) at all three.

At Ford, on a measure that punishes big misses, the market did about 25% better on weekly car sales. The study couldn't rule out luck there, so treat it as a good sign and not a law.

The same study has a useful warning. Google's staff were too optimistic about Google, at least at first, and Ford's markets on which new car features would be popular were biased as well. People inside a company want things to be true.

### Governments

Virginia's health department worked with Metaculus, a forecasting platform, during Covid. Over 2021 and 2022, 224 forecasters made 14,937 forecasts on 86 questions. By Metaculus's own account, [they informed](https://www.metaculus.com/notebooks/11162/the-keep-virginia-safe-tournament-202122-project-summary/) staffing and planning for vaccination, testing and contact tracing, including how to run school screening.

Picture the person using it. You have a testing budget, and you must decide in October what to buy for January. "Cases may rise" is no help. A range of case numbers with odds attached is something you can plan around.

### Grants and research

Coefficient Giving, a large funder that used to be called Open Philanthropy, asked 15 professional forecasters 10 questions about TB vaccines, vaccine patches and gene-drive mosquitoes. The project's page says the answers [may help to support](https://www.metaculus.com/notebooks/43979/frontiers-in-disease-prevention-findings/) its funding decisions. That is careful wording, and it is still the closest thing I found to a forecast moving money outside finance.

### The case against

I looked for a credible figure for what judgmental forecasting is worth and did not find one. There is decent evidence that organisations pay for forecasts, and that good methods beat in-house guesses. There is very little public evidence of money made or lives saved because of one.

There is also a fair objection from a former UK Treasury adviser: forecasters often answer questions that [decision-makers haven't asked](https://www.lesswrong.com/posts/KrN8er2mALEJa83vw/why-forecasting-fails-decision-makers). A minister doesn't want to know the odds that inflation passes 4%. They want to know what happens to it if they do this and not that. Keep this objection in mind. It is where simulation comes in.

**Key idea.** Every decision contains a forecast. The question is whether anyone wrote it down.
{: .fc-key}

## 5. Why does simulation matter? {#why-simulation-matters}

Simulation matters because you can try something on a copy before you try it on people. A forecast tells you the odds of rain. A simulation lets you ask what happens if you move the party indoors, and then what happens if you cancel it.

### You can ask about things you haven't done

Most decisions are a choice between options, and you only ever see how one of them turns out. If the government picks policy A, nobody finds out what policy B would have done. In a simulation you can run both, from the same starting point, as many times as you like.

Imperial College's Covid model was used like that. It compared [closing schools, isolating at home and keeping everyone apart](https://www.imperial.ac.uk/media/imperial-college/medicine/sph/ide/gida-fellowships/Imperial-College-COVID19-NPI-modelling-16-03-2020.pdf), alone and in combination, at a point when no country could simply try them all and see.

### You get reasons, as well as a number

A forecast hands you 30%. A simulated crowd hands you a hundred reactions, and some of them are objections you hadn't thought of. One customer says the new price is fine but the letter about it is rude. That is worth knowing even if the crowd's percentages are wrong. (They are reasons to check, not proof of what real people think.)

Joshua Epstein, who built many of the classic models, gives a [list of reasons to build one](https://www.jasss.org/11/4/12.html) that have nothing to do with prediction. Explaining how something works is the first. Finding out which facts you still need to collect is another.

### It is quick and cheap

In one Stanford study, putting a whole survey to a simulated person cost [about $0.72](https://arxiv.org/abs/2411.10109) at list prices, against the $30 paid to a real person for a second round. (That leaves out the interview each copy was built from, bonuses and recruiting.) You can afford to throw away nineteen bad slogans on Monday and test only the best two on real people.

It also reaches questions that you can't put to real people. You can't cause a bank run to see who panics.

### The case against

Cheap answers feel like evidence. Ask a machine a thousand times and you have its one opinion a thousand times, dressed up as a crowd. The pollsters' association calls simulated answers [the riskiest](https://aapor.org/wp-content/uploads/2026/05/Responsible-AI-Integration-In-Survey-Research.pdf) of the main survey jobs it looked at giving to AI.

And I found no public case where somebody simulated a new policy's effect on people, locked in the answer, and later checked it. The promise is large. The proof is still small.

**Key idea.** Simulation is a rehearsal. It is most useful for choosing what to test and for hearing objections early.
{: .fc-key}

<p class="fc-part">Side by side</p>

## 6. Where do the two meet, and where do they part? {#converge-diverge}

They start from the same machine, part ways over what they ask of it, and are starting to meet again: firmly on how they are scored, and only loosely on method. Follow the two lanes from top to bottom.

{% include fc101/converge-diverge.html %}

### The same start

Both now run on language models. The model that forecasts an election in the morning can play a voter in the afternoon. Both depend on the same two things: what the model already knows, and what you put in front of it. And both get fooled in the same way, because a model that has already read the answer looks brilliant on an old test.

### Where they part

- **What they ask.** One asks what will happen. The other asks what people would do.
- **What you get.** One number, or a crowd of reactions.
- **Who marks it.** A forecast is marked by the event. A simulation is marked only if somebody sets up a comparison.
- **What they do well.** Forecasting is strong on questions that settle within weeks or months and have clear answers. Simulation is best at telling which way people will move, when the effect is big.
- **Where they fail.** Forecasting struggles with "what if we did X?", because it never sees the other branch. Simulation struggles with *how much*, and makes people in a group too alike.

Look at the last two points together. Each is weak roughly where the other has something to offer. That is why people keep trying to join them.

### Where they meet again

**"What if" questions.** "If we raise the price, will we lose more than 5% of our customers?" needs an idea of how people react *and* honest odds. The early evidence is mixed. One AI model forecast the results of real [economics trials](https://arxiv.org/abs/2610.38883) better than a simple average did. In a test inside [a strategy game](https://arxiv.org/abs/2611.35160), no model beat simply ignoring the "if".

**Practice worlds.** Real history happens once, so you never learn whether 30% was right. A simulated world can be run again from the same moment a thousand times. Count how often the event happens and you have a very good estimate of the true odds, inside that world. The Forecasting Research Institute (FRI) uses [game worlds like that](https://arxiv.org/abs/2611.35160) to grade AI forecasters. Whether practice there helps in the real world hasn't been tested.

**Answers locked in beforehand.** The best simulation studies now borrow the forecaster's rule: write the answer down, with a date, before anyone knows. In 2026, researchers filed the answers of 1,271 simulated residents of [Baltimore](https://arxiv.org/abs/2611.31532) before the real survey was held. They got the order of the answers roughly right, and some of the levels badly wrong. This is the firmest meeting point: both sides now get marked in the same way.

### Does joining them work yet?

Mostly not. You might expect that simulating the people first would give the forecaster a head start. In [a test on economic forecasts](https://arxiv.org/abs/2511.02458), giving the model 2,368 different characters to play made no measurable difference. In [a study of policy decisions](https://arxiv.org/abs/2609.03553), one prompt that covered all the actors beat a separate agent for each.

The brightest spot is a company testing itself. Alibaba built simulated merchants from its own records and says it wrote down [four sales forecasts](https://arxiv.org/abs/2611.36894) before a randomised test. All four landed inside the test's error bars. The pattern so far is that invented people add nothing, and people built from real records sometimes do. [Part 3 goes through the evidence](/drafts/how-ai-simulation-works-cfgyecha/#simulate-then-forecast).

Forecasting has the scoreboard and struggles with the "if". Simulation is built for the "if" and has a young scoreboard. I expect them to grow towards each other.

**Key idea.** Same engine, different question. They share a scoreboard already, and don't yet share a method.
{: .fc-key}

## 7. How good is each one today? {#how-good-today}

AI forecasting is good at short-range questions with clear answers, where tests can't clearly tell the best systems from the best people. Simulation is decent at telling which way a big effect goes, and poor at almost everything finer than that. ("Short-range" means the answer arrives within weeks or months.)

### How do you score them?

For a forecast there is a simple sum. Take the probability, subtract what happened (1 for yes, 0 for no), and square it. That is the <dfn>Brier score</dfn>, and lower is better. Say 75% and it happens, and you score 0.06. Say 75% and it doesn't, and you score 0.56. Always saying 50% gets you 0.25, so that is the line to beat. Then check <dfn>calibration</dfn>: of all the things you called 70% likely, did about 70% happen? [Part 2 has both in full](/drafts/how-ai-forecasting-works-bwddehdh/#brier-score).

A simulation needs a comparison with real people. The honest version also asks what you would have scored by giving everybody the most common answer. That dull guess is often surprisingly hard to beat.

### Forecasting

| Question | Answer today |
|---|---|
| As good as the best human forecasters? | On short-range, clear questions, tests can't clearly tell them apart. Not shown to be better |
| Better than a prediction market? | Not convincingly, in busy markets. More promising in new and quiet ones, mostly by one company's own test |
| Good beyond six months? | Hardly tested, and what exists isn't encouraging |

Two live tests stand behind the first row. On FRI's benchmark on 31 December 2026, the best AI system scored [68.0 and the superforecasters 67.3](https://www.forecastbench.org/leaderboards/), where higher is better. <dfn>Superforecasters</dfn> are people picked for an outstanding record. Their forecasts there are from July 2024. In Metaculus's summer 2026 match between professionals and bots, [the gap was too small to call](https://www.metaculus.com/notebooks/46787/futureeval-summer-2026-results/).

For the second row, seven AI models forecast [506 races in the 2026 US midterms](https://arxiv.org/abs/2612.17741). All seven did worse than the prices on Polymarket, a large prediction market. The full story is in Part 2, on [people](/drafts/how-ai-forecasting-works-bwddehdh/#ai-vs-humans) and on [markets](/drafts/how-ai-forecasting-works-bwddehdh/#ai-vs-market).

### Simulation

| Question | Answer today |
|---|---|
| Does this push people up or down? | Often right when the effect is big |
| Which of several messages works best? | Weak in the best test so far. Weak too for which *country* is higher |
| How big will the effect be? | Overestimated when models act people out, about five times in one study. Asking a new model directly gets closer |
| How much do people differ? | Wrong both ways: too alike inside a group, often too different between groups |
| What will this one person do? | Weak |

A 2026 paper in [*Nature*](https://www.nature.com/articles/s41586-026-10742-x) asked a model to predict 469 effects from 70 US experiments. Its predictions lined up well with the real ones, a correlation of 0.85, where 1 is perfect. But the pooled guesses of ordinary people did just as well, at 0.84, and the model's effects were about twice too large.

Pew Research Center built copies of its own survey members and [missed by 12 points per answer option, on average](https://www.pewresearch.org/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/). In the 2026 midterms, [simulated polls](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms) for 14 Senate races typically missed the winning margin by 8.3 points, against 6.4 for real polls from the same dates. (Big misses count extra in both numbers, and the count is from 5 November. The company that ran the test sells surveys of real people.) More in Part 3, on [how good simulations are](/drafts/how-ai-simulation-works-cfgyecha/#how-good-is-simulation).

### How to read a big claim

"AI beats human forecasters." "Our simulated customers are 90% accurate." Before you believe either, ask three things:

1. **Was the answer locked in before anybody knew it?**
2. **Who kept the score?** A company testing itself is making a claim.
3. **Compared with what?** The market price, a poll, or a dull guess?

**Key idea.** Trust an AI forecast on short-range, clear questions. Trust a simulation, a little, on "which way will people move?" and not on "which message is best?" or "by how much?"
{: .fc-key}

<p class="fc-part">Using them</p>

## 8. Who uses each one? {#who-uses-each}

Forecasting is used mostly in finance and government, and simulation mostly in marketing and market research. For both, nearly everything we know about customers comes from the people selling to them.

The last column says how strong the public evidence is. Watch for the gap between "somebody used it" and "it helped".

| Use | Forecast or simulate? | An example | Public evidence |
|---|---|---|---|
| Trading and investing | Forecast | Bridgewater, a hedge fund, has published an AI event forecaster, and says its [AI investment systems](https://www.bridgewater.com/aia-labs) manage real money. It doesn't say whether the forecaster is one of them | Its own word |
| Public health | Forecast | Virginia's health department used [forecasts by people](https://www.metaculus.com/notebooks/11162/the-keep-virginia-safe-tournament-202122-project-summary/) to plan Covid staffing | Fair, though the forecasting platform wrote the report. Human forecasts |
| Company planning | Forecast | Google and Ford ran [markets for their staff](https://business.columbia.edu/sites/default/files-efs/pubfiles/25925/CowgillCorporatePredictionMarkets.pdf) | Good on accuracy: an academic study, though the authors had worked for the two companies. It didn't measure money made. Human forecasts |
| Security analysis | Forecast | A think tank [used an AI tool](https://www.cultivatelabs.com/posts/iiss-uses-hinsley-to-assess-future-threats-from-russia-and-iran) in two papers | The seller's word |
| Consumer research | Simulate | CVS Health works with [Simile](https://www.simile.com/blog/series-b), and has invested in it | The company's [own tests](https://www.cvshealth.com/content/dam/enterprise/cvs-enterprise/pdfs/2026/CVS_WhitepaperCVSxSimile.pdf) |
| Brands | Simulate | Aaru says it put [92% of 340 brand pairs](https://aaru.com/stories/population-simulation-at-the-replication-floor-summary) in the right order of how often people really bought, from card records | Its own test, on past data. Just picking the bigger brand got 79% (of 333 pairs) |
| Polling | Simulate | Gallup has [tested simulated answers](https://news.gallup.com/opinion/methodology/709373/gallup-begins-research-simulated-responses.aspx) with Simile since 2025, and announced a [joint product](https://www.simile.com/blog/gallup-simile) in December 2026 | No published numbers yet. Gallup keeps the answers out of its official estimates |
| Interest rates | Simulate | Economists built [a simulated Fed committee](https://conference.nber.org/conf_papers/f244384.pdf) | Mixed. It beat "no change", but may have remembered the past |

Three things stand out.

**The best evidence for forecasting is about people, not AI.** Companies and governments used human forecasts for years before the machines came. AI makes them cheaper, and on short-range questions tests can't clearly tell the two apart.

**I found no named customer who acted on an AI forecast of this kind and published what happened.** That doesn't mean there are none. It means you can't check.

**Simulation companies quote percentages that measure different things.** One counts exact answers, another compares rankings. [Part 3 shows how to read them](/drafts/how-ai-simulation-works-cfgyecha/#who-builds-simulation), and [Part 2 lists who builds forecasting](/drafts/how-ai-forecasting-works-bwddehdh/#who-builds-forecasting).

**Key idea.** There are plenty of sellers and few published results. If you buy either one, run your own test.
{: .fc-key}

## 9. When should you forecast, and when should you simulate? {#forecast-or-simulate}

Forecast when you need the odds of something with a clear outcome. Simulate when you want to know which way people will lean, and collect possible reasons why. Use both when a decision depends on how people respond, and check one against the other.

Try it with a question of your own.

{% include fc101/which-to-use.html %}

In words: if the world will settle it by a date, forecast it. If it is about how a group of people would react, simulate it. If the world will settle it *and* the answer depends on people reacting to something you haven't done yet, do both. If it is neither, the question isn't sharp enough. Ask who, what, and by when.

### A worked example

Say you are launching a product. You have several questions, and they don't all want the same tool.

| Your question | Use | Why |
|---|---|---|
| Will a rival launch before us? | Forecast | One event, a date, public evidence |
| Will the regulator approve it by March? | Forecast | It marks itself in March |
| Which of these ten slogans are worth testing? | Simulate, then test the best few on people | It is a cheap first sift, and a rough one. In one large contest, AI was much better at which *question* would move than at which *message* would move it |
| What will annoy people about it? | Simulate | You want reasons, not odds |
| How many will we sell in the first year? | Neither alone | Size is where simulation is weakest; start from the sales of similar launches |
| Should we launch at $10 or $12? | Small real experiment | If you can test it on real people, do that |

Be most careful with sales, prices and advert clicks. Outside entertainment, I found no simulation that predicted any of them *publicly* beforehand and was then checked. (Alibaba's sales forecasts, above, weren't public.)

The last row is easy to forget. Both tools are substitutes for finding out, and sometimes finding out is cheap.

### If you need both

Take the price rise once more.

1. **Simulate** the reaction, to find the objections before your customers do.
2. **Forecast** the result: "If we raise the price by 10%, the chance that we lose more than 5% of customers within three months is 30%."
3. **Test** it on a small group, chosen at random.
4. **Keep score.** If you do raise the price, mark the forecast. If you don't, throw it away.

After a couple of years you have a record on the only questions you really cared about.

### Try it this week

Write down five things that will be settled within a month, with a percentage next to each. Ask an AI model with web search the same five. Then wait. It takes ten minutes, and it will teach you more than another article. The longer versions are in [Part 2, for forecasting](/drafts/how-ai-forecasting-works-bwddehdh/#getting-started) and [Part 3, for simulation](/drafts/how-ai-simulation-works-cfgyecha/#getting-started).

**Key idea.** Forecast events, simulate reactions, and run a real test whenever you can afford one.
{: .fc-key}

## Glossary {#glossary}

Agent
: One simulated person, household or company that looks at its situation and does something in response. [Chapter 2](#what-is-simulation)

Agent-based model
: A simulation in which many agents follow rules, usually written by hand, and the result comes out of their combined behaviour. [Chapter 2](#what-is-simulation)

Brier score
: The average squared gap between the probability you gave and what happened. 0 is perfect, and always saying 50% gives 0.25. [More in Part 2](/drafts/how-ai-forecasting-works-bwddehdh/#brier-score)

Calibration
: Whether your percentages match reality: of the things you call 70% likely, about 70% should happen. [More in Part 2](/drafts/how-ai-forecasting-works-bwddehdh/#calibration)

Forecast
: A probability on an event with a deadline. [Chapter 1](#what-is-forecasting)

Judgmental forecasting
: Forecasting by research and reasoning, for events with no useful history of numbers to extend. [Chapter 1](#what-is-forecasting)

Language model
: The technology behind ChatGPT and Claude, usually shortened to LLM. It has learned from an enormous amount of text and writes what is likely to come next. [Chapter 2](#what-is-simulation)

Prediction market
: A market where people trade contracts that pay out if an event happens, so that the price works as a forecast. [More in Part 2](/drafts/how-ai-forecasting-works-bwddehdh/#prediction-markets)

Simulation
: A small working copy of a situation that you let run, to see what happens. [Chapter 2](#what-is-simulation)

Superforecaster
: One of the people the Good Judgment Project picked as its most accurate forecasters, roughly the top 2%. [More in Part 2](/drafts/how-ai-forecasting-works-bwddehdh/#human-forecasters)

## Common questions {#faq}

<details markdown="1"><summary>What is AI forecasting?</summary>

AI forecasting means using an AI system to put a probability on a future event, such as "there is a 15% chance that a court fines this company by December". The system breaks up the question, searches for evidence, makes several forecasts and combines them. It is scored once the outcome is known. [Part 2](/drafts/how-ai-forecasting-works-bwddehdh/#how-ai-forecasting-works) walks through one.

</details>

<details markdown="1"><summary>What is agent simulation?</summary>

Agent simulation means building a crowd of AI agents that each play a person, showing all of them the same situation, and reading off what the crowd does. It is used to try out prices, adverts and policies on a copy before trying them on people. The result still has to be checked against real people. [Part 3](/drafts/how-ai-simulation-works-cfgyecha/#how-simulation-works) walks through one.

</details>

<details markdown="1"><summary>What is the difference between forecasting and simulation?</summary>

A forecast is a claim about what will happen, with a probability and a date, and the future marks it. A simulation is a method for producing behaviour, and it is marked only when somebody compares it with real people. Forecasting models the event, and simulation models the people. [Chapter 3](#forecasting-vs-simulation) compares them side by side.

</details>

<details markdown="1"><summary>Should I forecast or simulate?</summary>

Forecast when the world will settle the question by a date. Simulate when you are comparing options or want ideas about why people might react. Do both when the answer depends on how people respond to something you haven't done yet. If you can cheaply test on real people, do that instead. See [chapter 9](#forecast-or-simulate).

</details>

<details markdown="1"><summary>Can AI predict the future?</summary>

AI can't tell you what will happen, but it can give useful odds. In recent contests on questions that settle within weeks or months and have clear answers, the best AI systems could not be clearly told apart from the best human forecasters. For events more than about six months away there is very little scored evidence on AI, and what exists isn't encouraging, so treat confident claims about the distant future with suspicion.

</details>

## Timeline {#timeline}

The history of both fields in one table. Forecasting and simulation grew up separately, and only recently started using the same models.

| Year | Half | What happened |
|---|---|---|
| 1950 | Forecasting | Glenn Brier publishes his [score for weather forecasts](https://journals.ametsoc.org/view/journals/mwre/78/1/1520-0493_1950_078_0001_vofeit_2_0_co_2.xml) |
| 1971 | Simulation | Thomas Schelling's [segregation model](https://www.stat.berkeley.edu/~aldous/157/Papers/Schelling_Seg_Models.pdf) |
| 1996 | Simulation | An artificial [stock market](https://sites.santafe.edu/~wbarthur/Papers/Artif_Mkt.pdf) at the Santa Fe Institute, with bubbles and crashes |
| 2005 | Forecasting | Tetlock publishes his [twenty-year study of political experts](https://www.newyorker.com/magazine/2005/12/05/everybodys-an-expert) |
| 2011 to 2015 | Forecasting | A tournament funded by IARPA, a research agency of the US intelligence community, and the first [superforecasters](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf) |
| 2019 | Forecasting | IARPA's Hybrid Forecasting Competition: [people helped by machines](https://arxiv.org/abs/2412.10981) beat people alone |
| 2022 | Forecasting | [Autocast](https://arxiv.org/abs/2206.15474): on true-or-false questions, the best model gets 65% right, the human crowd 92% |
| 2022 to 2023 | Simulation | [Out of One, Many](https://arxiv.org/abs/2209.06899) and [Homo Silicus](https://arxiv.org/abs/2301.07543): language models stand in for survey respondents and for people in economics experiments |
| April 2023 | Simulation | [Generative Agents](https://arxiv.org/abs/2304.03442): 25 agents and a Valentine's party |
| July to October 2023 | Forecasting | [GPT-4 enters a live tournament](https://arxiv.org/abs/2310.13014) and does no better than always saying 50% |
| February 2024 | Forecasting | The [Berkeley system](https://arxiv.org/abs/2402.18563) with search comes close to the crowd, in a backtest |
| September 2024 | Forecasting | A ["superhuman" claim](https://safe.ai/blog/forecasting), quickly disputed; [ForecastBench](https://arxiv.org/abs/2409.19839) is launched, asking only about the future |
| November 2024 | Simulation | Park's [1,052 interviewed Americans](https://arxiv.org/abs/2411.10109), and the "85%" headline, which the November 2026 version drops |
| May 2025 | Forecasting | Lightning Rod Labs trains a small model on [110,000 resolved questions](https://arxiv.org/abs/2505.17989) |
| May 2025 | Forecasting | [Pitfalls](https://arxiv.org/abs/2506.00723): some test questions give away their own answer |
| July 2025 | Simulation | [Centaur](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12390832/), a model trained on over 10 million human choices |
| August 2025 | Forecasting | [A Stanford paper](https://arxiv.org/abs/2508.11800) shows why the usual training method makes forecasters overconfident |
| September 2025 | Simulation | [Digital Twins are Funhouse Mirrors](https://arxiv.org/abs/2509.19088): 500 answers per person add almost nothing to accuracy on new studies |
| March 2026 | Forecasting | Mantic reports a [trained open model level with frontier models](https://thinkingmachines.ai/news/training-llms-to-predict-world-events/), in its own backtest |
| July 2026 | Both | A forecasting [workshop](https://forecasting-workshop.github.io/) at ICML, with 84 papers; FRI says AI has [likely reached parity](https://forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity) with superforecasters, and Good Judgment [disagrees](https://goodjudgment.substack.com/p/not-so-fast); the [*Nature* paper](https://www.nature.com/articles/s41586-026-10742-x) on predicting experiments; Simile raises money at a [$2B valuation](https://www.simile.com/blog/series-b) |
| Summer 2026 | Forecasting | [A bot wins the Metaculus Cup](https://www.metaculus.com/notebooks/45734/announcing-the-metaculus-cup-summer-2026-winners/) for the first time |
| November 2026 | Forecasting | Mantic trains [one agent to search, write code and forecast](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/) |
| November 2026 | Simulation | [Simulated polls lose to real ones](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms) on margin in the US midterms; the [Baltimore test](https://arxiv.org/abs/2611.31532) is published |
| December 2026 | Simulation | [A blind contest with 26 teams](https://janpfander.github.io/llm_predictions_megastudy/paper.html): the right direction 70% of the time, where "it always works" gets 69% |
| December 2026 | Forecasting | [SwingState](https://arxiv.org/abs/2612.17741): seven models, 506 races, all behind Polymarket |

**Read next:** [Part 2, how AI forecasting works](/drafts/how-ai-forecasting-works-bwddehdh/), or [Part 3, how AI simulation works](/drafts/how-ai-simulation-works-cfgyecha/). They stand alone, so start with the one you need.
{: .fc-key}

## References {#references}

The main sources for this introduction. Parts 2 and 3 have the full lists.

- Tetlock and Gardner (2015), *Superforecasting* ([publisher's excerpt](https://www.abebooks.com/9780804136693/Superforecasting-Art-Science-Prediction-Tetlock-0804136696/plp))
- Hyndman and Athanasopoulos, *Forecasting: Principles and Practice*, [chapter 1](https://otexts.com/fpp3/data-methods.html) and [chapter 6](https://otexts.com/fpp3/judgmental.html)
- Cowgill and Zitzewitz (2013), [Corporate Prediction Markets](https://business.columbia.edu/sites/default/files-efs/pubfiles/25925/CowgillCorporatePredictionMarkets.pdf)
- Schelling (1971), [Dynamic Models of Segregation](https://www.stat.berkeley.edu/~aldous/157/Papers/Schelling_Seg_Models.pdf)
- Epstein (2008), [Why Model?](https://www.jasss.org/11/4/12.html)
- Larooij and Törnberg (2025), [on validating generative social simulation](https://arxiv.org/abs/2504.03274)
- Park et al. (2024, revised November 2026), [AI simulations of 1,000 people](https://arxiv.org/abs/2411.10109)
- Karger et al. (2024), [ForecastBench](https://arxiv.org/abs/2409.19839)
- FRI (July 2026), [AI models have likely reached parity](https://forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity)
- Metaculus (2026), [summer pros vs bots results](https://www.metaculus.com/notebooks/46787/futureeval-summer-2026-results/), [summer cup winners](https://www.metaculus.com/notebooks/45734/announcing-the-metaculus-cup-summer-2026-winners/) and [What 11 analyses say](https://www.metaculus.com/notebooks/43363/ai-forecasting-in-2026/)
- Watson, Cho, Huyen, Jabarian and Mireshghallah (2026), [SwingState](https://arxiv.org/abs/2612.17741)
- Ashokkumar, Hewitt, Ghezae and Willer (2026), [Large language models can predict the results of social science experiments](https://www.nature.com/articles/s41586-026-10742-x), *Nature*
- Pew Research Center (September 2026), [Can AI stand in for human survey-takers?](https://www.pewresearch.org/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/)
- Verasight (2026), [synthetic polls vs real surveys in the midterms](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms)
- Bafna, MacComas, Bader and Gligorić (2026), [the Baltimore forward test](https://arxiv.org/abs/2611.31532)
- Kazinnik and Sinclair (2026), [FOMC In Silico](https://conference.nber.org/conf_papers/f244384.pdf)
- Lee, Merrill, Rocha and Karger (2026), [forecasting in simulated worlds](https://arxiv.org/abs/2611.35160), FRI
- Vivalt (2026), [forecasting the results of economics trials](https://arxiv.org/abs/2610.38883)
- *MAS4BE* (2026), [Alibaba's simulated merchants](https://arxiv.org/abs/2611.36894)
