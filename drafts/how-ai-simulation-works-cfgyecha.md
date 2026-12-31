---
layout: post
title: How AI Simulation Works
date: '2026-12-30'
permalink: /drafts/how-ai-simulation-works-cfgyecha/
noindex: true
sitemap: false
toc:
- id: how-simulation-works
  t: 1. The pipeline
- id: building-the-people
  t: 2. Building people
- id: agents-interacting
  t: 3. Agents talking
- id: checking-a-simulation
  t: 4. Checking it
- id: how-good-is-simulation
  t: 5. How good is it?
- id: who-builds-simulation
  t: 6. Who sells it
- id: simulate-then-forecast
  t: 7. Joining the two
- id: getting-started
  t: 8. Getting started
- id: open-problems
  t: 9. Open problems
- id: glossary
  t: Glossary
- id: faq
  t: Common questions
- id: references
  t: References
extra: fc101
---

<p style="border:1px solid var(--line);border-radius:6px;background:var(--surface);padding:.6em .9em"><strong>Draft for review. Please don't share.</strong></p>

Updated 31 December 2026. About 29 minutes to read.
{: .fc-meta}

<p class="fc-key"><a href="/drafts/ai-forecasting-gzqglguo/">Part 1. The introduction</a>: what each one is, why it matters, and when to use which<br>
<a href="/drafts/how-ai-forecasting-works-bwddehdh/">Part 2. How AI forecasting works</a>: scoring, building, testing, and who is ahead<br>
<strong>Part 3. How AI simulation works</strong> (you are here): building the people, checking them, and who sells it</p>

This is the deep half on simulation: building a crowd of AI people, showing them something, and reading off what they do. The post covers how to build one, how to check it, how good it is at the end of 2026, and who sells it. For what a simulation is, and how it differs from a forecast, start with [Part 1](/drafts/ai-forecasting-gzqglguo/).

## The short version {#short-version}

- A simulation has six steps: choose the people, describe them, show them something, collect answers, add them up, and check against real people. The last one gets skipped.
- Knowing someone's age and town barely helps. An interview or a long survey helps more, and what matters most seems to be information close to the question.
- Letting the agents talk to each other makes the best demos. In the tests I found, it hasn't bought accuracy overall.
- Simulated people are decent at telling you which way an effect goes. They are poor at how big it is, at how much people differ, and at copying one particular person.
- In the one blind contest I found, just asking a model for the answer beat simulating people far more often than not.
- Most simulations are still marked against answers that already existed. Tests locked in beforehand are new and few, and many are run by the people who sell or build the tool.
- I found no accuracy claim from a simulation company that somebody independent has verified.

<details open id="contents"><summary>Contents</summary>
<div>
<div><p class="fc-part">How a simulation is built</p><ol>
<li><a href="#how-simulation-works">1. How does an AI simulation work?</a></li>
<li><a href="#building-the-people">2. Building the people</a></li>
<li><a href="#agents-interacting">3. What happens when agents talk to each other?</a></li>
<li><a href="#checking-a-simulation">4. How do you check a simulation?</a></li>
<li><a href="#how-good-is-simulation">5. How good are simulations today?</a></li>
<li><a href="#who-builds-simulation">6. Who builds and uses simulation?</a></li>
</ol></div>
<div><p class="fc-part">Your turn</p><ol>
<li><a href="#simulate-then-forecast">7. Can you join a simulation with a forecast?</a></li>
<li><a href="#getting-started">8. How do you get started?</a></li>
<li><a href="#open-problems">9. What is still unsolved?</a></li>
</ol></div>
<div><p class="fc-part">At the end</p><ol>
<li><a href="#glossary">Glossary</a></li>
<li><a href="#faq">Common questions</a></li>
<li><a href="#references">References</a></li>
</ol></div>
</div>
</details>

<p class="fc-part">How a simulation is built</p>

## 1. How does an AI simulation work? {#how-simulation-works}

An AI simulation works by building a crowd of agents that resemble a real population, showing each one the same situation, and adding up what they do. Where a forecasting system thinks about the event, a simulation thinks about nobody but the people.

### The six steps

The pipeline is the mirror image of [the one for forecasting](/drafts/how-ai-forecasting-works-bwddehdh/#how-ai-forecasting-works). Follow it from left to right, and notice that the last step needs real people.

{% include fc101/simulation-pipeline.html %}

1. **Choose the population.** Who are we copying? All adults in one country, or our own customers?
2. **Describe each person.** Age, town and income at the least. Past answers or an interview if you have them.
3. **Show the situation.** The new price, the advert, the ballot question.
4. **Collect the answers.** One reply per agent, or a whole conversation between agents.
5. **Add them up.** Count the replies, and weight them so the crowd matches the real population.
6. **Check against real people.** Without this step you have a story, not a measurement.

Take a shop that wants to raise its prices by 10%. You would describe 1,000 customers, show each one the price going up by 10%, ask what they do, and count. If 300 say they would leave, the simulation says 30%. (Invented numbers.) You would then run a small real test to see whether 30% is anywhere near the truth.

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

The first two ask people one at a time, like a survey. The third lets them influence each other, like a town. Chapter 2 is about the first two and chapter 3 is about the third.

**Key idea.** Choose the people, describe them, show them something, count, and then check. The last step is the one that gets skipped.
{: .fc-key}

## 2. Building the people {#building-the-people}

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

## 3. What happens when agents talk to each other? {#agents-interacting}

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

## 4. How do you check a simulation? {#checking-a-simulation}

You check a simulation by comparing it with real people facing the same situation, ideally with the simulation's answer locked away before the real one exists. An experiment is to a simulation what the outcome is to a forecast.

### Against surveys and experiments

The usual test takes a survey or an experiment that has already been run, simulates the same people answering the same questions, and compares.

Four comparisons are worth asking for:

- **Against real answers.** How many points off is it?
- **Against people's own retest.** People don't agree with themselves all the time (chapter 2), so 100% is not the target.
- **Against a dumb baseline.** Everyone gives the most common answer, or nothing changes. A simulation that loses to this is worthless.
- **Against just asking the model.** Skip the people and ask, "What will the survey say?" If that does as well, the crowd was decoration.

The weak point is the same as with backtests. If the survey was published before the model was trained, the model may simply remember it.

The checking is thinnest where agents talk to each other. In [a review of 35 such papers](https://arxiv.org/abs/2504.03274) up to March 2025, 15 were checked only by somebody's judgment of whether the result looked right.

### Against the future

Elections are the best public test, because the date is fixed and the count is official. In 2026 Verasight, a company that sells surveys of real people, [froze simulated polls](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms) for 14 US Senate races about a month before the vote. Then it waited.

Measured against the count on 5 November, the simulated polls missed the winning margin by 8.3 points on average. Real polls from the same dates missed by 6.4, and the final polls by 4.9. The simulation picked 9 of the 14 winners.

Here are the other locked-in tests I trust most:

- **US president, 2024.** The best success I found. [PoSSUM](https://arxiv.org/abs/2503.05529), from two academics, had a model read the posts of about 1,000 real X users and fill in a survey for each, then weighted the results. Its final report, public on 31 October, got 50 of 51 states right. (Its national figure had Harris slightly ahead, and Trump won.) Of the six published AI forecasts of that election, though, four pointed to Harris.
- **Swiss referendums, November 2026.** In a [pre-registered test](https://arxiv.org/abs/2612.41197), three models typically missed by 5, 8 and 17 points. Polls missed by 2 to 4. The weighting was changed shortly before the results. With the weights registered first, the misses were 9, 11 and 17.
- **Baltimore, 2026.** The study in chapter 1. Good on order, poor on some levels.
- **Moral judgments, 2023.** Researchers asked an older model, GPT-3, to rate 60 short stories for how right or wrong they were, [filed its answers](https://osf.io/6pf3x), then asked 940 people. The [order matched almost perfectly](https://www.nature.com/articles/s41598-025-24700-6), a correlation of 0.98. Yet 53 of the 60 ratings were significantly off, because the model was too extreme. (It rated the stories directly, without playing people.)
- **One big experiment, 26 teams.** In the [Silicon Sample Benchmark](https://janpfander.github.io/llm_predictions_megastudy/), teams predicted how 16 messages would change people's trust in climate scientists. They could not see the results from 21,602 real people, which had been collected but not published. Chapter 5 has the scores.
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

## 5. How good are simulations today? {#how-good-is-simulation}

Simulations today are decent at the direction of an effect, and poor at its size, at how much people vary, and at individuals. They are useful for sorting ideas, and risky for deciding how much of something to buy.

Most of the scores in this chapter come from surveys and experiments whose results already existed. The few tests locked in beforehand are in [chapter 4](#checking-a-simulation).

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

## 6. Who builds and uses simulation? {#who-builds-simulation}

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

The pollsters' association is wary. Its May 2026 report called synthetic answers [the riskiest of the main survey jobs for AI](https://aapor.org/wp-content/uploads/2026/05/Responsible-AI-Integration-In-Survey-Research.pdf) that it looked at.

### What does it cost?

The model is cheap and the product isn't. [Synthetic Users](https://www.syntheticusers.com/pricing) starts at $12,500 a year. [Electric Twin](https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud/services/763372757220010) lists £50,000 to £150,000 a year in the UK government's catalogue. I found no public price for Aaru, or a reliable one for Simile.

For comparison, [Verasight](https://www.verasight.io/pricing) charges $3.50 for each finished survey by a real American adult, at 30 to 39 questions. Survey prices vary about tenfold depending on how people are recruited, so there is no single "price of a survey".

### Reading a vendor's accuracy claim

Take "85% accurate" from chapter 2. It sounded like 85 right answers in 100. It was really a ratio: agents matched people 69% of the time, people matched themselves 81% of the time, and 69 divided by 81 is 0.85. Both numbers were honest. The headline just wasn't about what you thought.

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

<p class="fc-part">Your turn</p>

## 7. Can you join a simulation with a forecast? {#simulate-then-forecast}

You can, and so far it has mostly not helped. The most promising use is the "what if" question, where neither tool is enough alone. (When to pick which is in [Part 1](/drafts/ai-forecasting-gzqglguo/#forecast-or-simulate).)

### Simulate first, then forecast

The obvious idea is to simulate the people first and hand the result to the forecaster. So far it mostly hasn't helped. In [a test on the European Central Bank's survey of forecasters](https://arxiv.org/abs/2511.02458), giving the model 2,368 different personas made no measurable difference. In [a study of policy decisions](https://arxiv.org/abs/2609.03553), one prompt that covered all the actors beat a separate agent for each.

I found no large test, with predictions locked in beforehand, of an agent society against market prices.

There is a stranger combination that works by design. If the *world* is simulated, you can run it again from the same point [about a thousand times](https://arxiv.org/abs/2611.35160) and count how often an event happens. That gives you a very good estimate of the probability inside that world, which reality never does. The Forecasting Research Institute (FRI) uses game worlds this way to grade forecasters.

### What-if questions

"If we do X, will Y happen?" is what decision-makers want to know, and it needs a bit of both halves. It is hard to score, because X may never happen.

The best precedent is from Covid. The [Scenario Modeling Hub](https://www.nature.com/articles/s41467-023-42680-x) published what-if projections and went back later to score them, checking two things separately: did the "if" come true, and was the "then" right? It beat a naive model, and did worse than ordinary four-week forecasts, which had fresher data.

You can copy that. Write "if we raise the price by 10%, we lose more than 5% of customers within three months: 30%". If you do raise the price, score it. If you don't, throw it away. After a couple of years you have a record on the only questions you really cared about.

**Key idea.** Write the "if" and the "then" down together, and score the "then" only when the "if" comes true.
{: .fc-key}

## 8. How do you get started? {#getting-started}

The best way to start is to simulate 20 people with a chatbot and compare them with a real result you already have. It takes an evening, and it shows you the main weakness with your own eyes.

### Run a small simulation

Start without any AI. [Parable of the Polygons](https://ncase.me/polygons/) is a playable version of Schelling's town, and ten minutes with it will teach you what a simulation is.

Then try one with a chatbot. Pick something you can check. A question you already asked your customers is ideal, or a question from a published survey that came out after the model was trained.

1. Write 20 short descriptions of people who look like the real group. Vary age, income, place and habits.
2. For each one, start a fresh chat: "You are this person. Here is the question. Answer as they would."
3. Count the answers.
4. In another fresh chat, just ask the model what percentage of such people would say yes.
5. Compare both with the real result, and with "everyone gives the most common answer".

If you know a little Python, [EDSL](https://github.com/expectedparrot/edsl) is a free library that does the same thing properly. With a cheap model, forty simulated answers should cost less than ten cents.

Look at how alike your 20 people sound. That is the spread problem from chapter 5, and seeing it once is worth more than reading about it.

### What to read

If you read two things, read these:

- [AI simulations of 1,000 people](https://arxiv.org/abs/2411.10109), Park's paper, in its latest version.
- [Digital Twins are Funhouse Mirrors](https://arxiv.org/abs/2509.19088), for what goes wrong.

**Key idea.** Always run the dull guess next to your crowd. It is free, and it often wins.
{: .fc-key}

## 9. What is still unsolved? {#open-problems}

The big open question is whether simulating people adds anything beyond asking a good model.

### The list

- **Does it add anything?** When does a simulated crowd beat the plain model, or a market price? In the one blind contest I found, it mostly didn't.
- **Tests locked in beforehand.** They exist for votes, surveys, interest-rate decisions, weekly charts and a film weekend, and many are run by the sellers. Outside entertainment, I found none for a new product's sales, advert clicks, prices, an A/B test, or a policy's effect on people.
- **Spread.** Getting the average right is the easy half. Real people disagree with each other more.
- **Size.** Effects often come out too big: about twice in one large test, and about five times in a smaller one.
- **Real stakes.** Knowing more about a person helps an agent copy what they say. In Park's paid games it didn't help copy what they do.
- **Models are drifting away from people.** [Ordinary chatbot training seems to make models less human](https://arxiv.org/abs/2605.07632), and the gap grows with newer ones. One answer is to train on human behaviour directly: [Centaur](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12390832/), published in *Nature* in 2025, learned from over 10 million choices in 160 experiments.
- **Consent.** Whose permission do you need to build a copy of a real person? The pollsters' association has raised it, and I haven't seen a settled answer.

### What would change my mind

I would trust simulation for decisions if somebody took a policy that no one had tried, simulated its effect on people, published the answer with a date, and then let the world mark it. And then did it again, twenty times.

Picture a government choosing between two policies. It simulates both, locks the numbers, picks one, and comes back a year later to check. As far as I can find, nobody has done this in public. A contest called the [AI & Social Science Prediction League](https://www.drivendata.org/competitions/317/ai-social-science-prediction-league/), with more than 300 registered trials, has its first deadline on 1 March 2027, and could be a start.

**Key idea.** The field needs fewer demos and more answers locked in before the event.
{: .fc-key}

## Glossary {#glossary}

Agent
: One simulated person, household or company that looks at its situation and does something in response. [More in Part 1](/drafts/ai-forecasting-gzqglguo/#what-is-simulation)

Agent-based model
: A simulation in which many agents follow rules, usually written by hand, and the result comes out of their combined behaviour. [More in Part 1](/drafts/ai-forecasting-gzqglguo/#what-is-simulation)

Digital twin
: A simulated copy of one particular real person, built from an interview, survey answers or past behaviour. [Chapter 1](#how-simulation-works)

Effect size
: How much difference a change made, as opposed to which way it went. [Chapter 5](#how-good-is-simulation)

Pre-registered
: Said of a test whose plan and predictions were published before the result was known. [Chapter 4](#checking-a-simulation)

Retest
: Asking the same people the same questions again later. How often they agree with themselves is a sensible ceiling for a digital twin. [Chapter 2](#building-the-people)

Silicon sample
: A set of simulated survey respondents, each described by things like age, region and politics. [Chapter 1](#how-simulation-works)

Simulated society
: A simulation in which the agents talk, trade or vote with each other. [Chapter 3](#agents-interacting)

Weighting
: Counting some simulated people more than others, so that each group has its real size. [Chapter 2](#building-the-people)

## Common questions {#faq}

<details markdown="1"><summary>What is a digital twin of a person?</summary>

A digital twin of a person is an AI agent built to answer as that person would, using an interview, their survey answers or their past behaviour. In the best study I found, twins gave a person's exact survey answer 72.8% of the time. Always guessing the most common answer got 59.3%, and people matched themselves 79.5% of the time.

</details>

<details markdown="1"><summary>Are synthetic survey respondents accurate?</summary>

Synthetic survey respondents are useful for the direction of an effect, and much weaker on exact percentages, on how much people differ and on individuals. When Pew Research Center copied its own panel members, the simulated answers missed by 12 points on average. The pollsters' association calls them the riskiest of the main survey jobs for AI that it reviewed.

Most accuracy scores come from surveys that had already been run. Tests locked in beforehand are new and few, and outside entertainment I found none for a new product's sales, advert clicks, prices, an A/B test or a policy's effect on people. See [chapter 5](#how-good-is-simulation).

</details>

**Read next:** [Part 2, how AI forecasting works](/drafts/how-ai-forecasting-works-bwddehdh/), or go back to [Part 1, the introduction](/drafts/ai-forecasting-gzqglguo/).
{: .fc-key}

## References {#references}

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
