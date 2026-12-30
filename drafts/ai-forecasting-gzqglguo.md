---
layout: post
title: AI Forecasting and Simulation
date: '2026-12-30'
permalink: /drafts/ai-forecasting-gzqglguo/
noindex: true
sitemap: false
toc:
- id: why-forecasting-matters
  t: Why it matters
- id: what-forecasting-is
  t: What forecasting is
- id: a-map-of-the-field
  t: Map of the field
- id: forecasting-vs-simulation
  t: Forecasting vs simulation
- id: foundations-how-good-are-people
  t: 'Foundations: people'
- id: ai-forecasting-a-deep-dive
  t: AI forecasting
- id: agent-simulation-a-deep-dive
  t: Agent simulation
- id: where-this-is-going
  t: Where it's going
- id: references
  t: References
---

<p style="border:1px solid var(--line);border-radius:6px;background:var(--surface);padding:.6em .9em"><strong>Draft for review, about 30% done. Please don't share.</strong></p>

As one of the co-founders of [Agara](https://app.agara.xyz), I spend most of my time thinking about prediction markets. Two years ago I wrote [Can you bet on everything?](https://rnikhil.com/2024/12/18/prediction-market-crypto), where I broke down who actually uses these markets and argued that there was little demand outside sports and elections.

Prediction markets have gone mainstream since then. Kalshi and Polymarket together did about $2 billion of volume in July 2025 and [$53 billion in July 2026](https://www.pewresearch.org/short-reads/2026/09/23/prediction-markets-trading-volume-doubled-between-may-and-july-largely-driven-by-sports/). (That is notional volume: every contract counts as $1, whatever the buyer paid, so the cash at stake is much lower.) Most of it is still sports, about 79% that July by my arithmetic on Pew's numbers, in a month that included the football World Cup. Short-term crypto bets are a [growing second](https://defirate.com/news/kalshis-crypto-trading-volume-hits-16-91-billion-overtaking-sports/).

But there are now enough markets, on enough topics, to do something new: run AI models against them and check whether a machine can forecast as well as people do.

This post is a survey of that field, and of a second one growing next to it. The first is AI forecasting, where a model researches a question and gives you a probability. The second is agent simulation, where you build a crowd of AI people and watch what they do. I start with the basics, draw a map, explain how the two differ, and then go deep into each one: the research, the companies, what works and what doesn't. Results are as of 30 December 2026.

### Why forecasting matters

If you are forecasting stock prices, the economic value is obvious. It is less obvious for everything else. What is a good forecast worth, apart from winning on Polymarket?

I think the answer is that most decisions are forecasts in disguise. A government choosing a policy is betting on what the policy will do. A company launching in a new country, or selling a chocolate bar with 10% more chocolate, is betting on how customers will react. If you could cheaply ask "what happens if we do this?" and get an answer you can trust, you would make those decisions better and sooner.

Organisations already do some of this with people:

- **Companies.** Google, Ford and a large materials company ran internal prediction markets on things like demand and deadlines. The markets [beat the in-house expert forecasts](https://business.columbia.edu/sites/default/files-efs/pubfiles/25925/CowgillCorporatePredictionMarkets.pdf) at all three.
- **Governments.** Virginia's health department worked with Metaculus, a forecasting platform, during Covid. By Metaculus's account, [the forecasts informed](https://www.metaculus.com/notebooks/11162/the-keep-virginia-safe-tournament-202122-project-summary/) staffing and planning for vaccination, testing and contact tracing.
- **Grant-making.** Coefficient Giving (formerly Open Philanthropy) asked professional forecasters about things like TB vaccines. The project's own page says the answers [may help to support](https://www.metaculus.com/notebooks/43979/frontiers-in-disease-prevention-findings/) its funding decisions.

I looked for a credible number for what all this is worth and did not find one. There is also a fair objection from a former UK Treasury adviser: forecasters often answer questions that [decision-makers haven't asked](https://www.lesswrong.com/posts/KrN8er2mALEJa83vw/why-forecasting-fails-decision-makers). Keep that one in mind, because it comes back at the end.

### What forecasting is

In this post, forecasting means putting a probability on a future event. Textbooks split the field in two.

**Statistical forecasting** (textbooks say *quantitative*) works when you have [numbers about the past and some reason to think the pattern continues](https://otexts.com/fpp3/data-methods.html). Sales, temperature, electricity demand. You fit a model to the series and predict the next points.

**Judgmental forecasting** is for when that history doesn't exist: [a new product, a new competitor, a new policy](https://otexts.com/fpp3/judgmental.html). The textbook example is Australia's 2012 law that put cigarettes in plain packaging. No country had done it before, so there was nothing to fit a model to. Someone had to think it through.

This post is about the second kind. Will this leader still be in office by June? Will this law pass? Will this company ship its product this year? You have to research, reason about second-order effects, and then commit to a number. It is also what prediction markets ask of their traders.

The line isn't perfectly clean, since people also use judgment to adjust statistical forecasts. But it is good enough for what follows.

### A map of the field

There are two halves. One tries to predict the event. The other tries to simulate the people.

{% include charts/forecasting-map.svg %}

#### Half A: AI judgmental forecasting

You give a system a question with a deadline and it returns a probability. Say the question is whether a court will fine Apple more than $500 million. A good system breaks that into smaller questions, reads about past cases, the current one and the judge, and then settles on a number.

The words you will see:

- **Scaffold**: the code around the model that tells it what to do in which order, and gives it tools.
- **Retrieval**: searching for news and documents, and putting them in front of the model.
- **Ensembles and debate**: making several forecasts and combining them, or having several agents argue first.
- **Fine-tuning and reinforcement learning (RL)**: training the model further. In RL, the model makes forecasts and is rewarded when they score well against what happened.
- **Benchmarks**: shared question sets that rank the systems, such as ForecastBench and the Metaculus tournaments.

People want to use this for finance (earnings, mergers, inflation), geopolitics, enterprise risk and, of course, for making money on prediction markets.

#### Half B: agent simulation

Here you don't ask the model what will happen. You ask it to be someone, many times over, and read off what the crowd does.

- **Silicon samples**: a language model answers a survey while playing many different people, each described by things like age, state and party.
- **Digital twins**: each agent is a copy of one real person, built from an interview, their survey answers or their past behaviour.
- **Simulated societies**: agents talk to each other, post, trade and vote, and you watch what emerges.

The idea is older than language models. **Agent-based models** have done it since the 1970s, with simple rules written by hand instead of an AI.

### Forecasting vs simulation

These get mixed up because both promise to tell you about the future. They are different kinds of thing. A forecast is a *claim* about an outcome. A simulation is a *method* for generating behaviour.

{% include charts/forecasting-vs-simulation.svg %}

The row that matters most to me is "who marks it". A question like "will this law pass by June?" marks itself. June arrives and everyone can see who was right. A question like "what would customers do if we raised the price?" does not, because only one version of the world happens. An experiment can tell you the average effect across many customers. It still can't show you both outcomes for one country or one launch.

It is tempting to say that forecasting is tested against reality and simulation is not. That is too strong. Simulated people are scored often, but mostly against existing surveys and experiments, where the answer was already known. Tests where the prediction is locked in before the answer exists are rare, and most of those are elections. The gap is widest for simulated societies: in [a review of 35 such papers](https://arxiv.org/abs/2504.03274) up to March 2025, 15 were checked only by someone's judgment of whether the result looked right.

So forecasters get graded when the future arrives. Simulators mostly get graded when someone runs the matching survey or experiment.

They do meet in three places:

1. **A simulation can become a forecast.** Fix its output, put a date on it, and say what would prove it wrong.
2. **What-if questions need a bit of both.** "If X, will Y happen?" is what decision-makers care about, and it is hard to score because X may never happen. The Covid [Scenario Modeling Hub](https://www.nature.com/articles/s41467-023-42680-x) is a good precedent. It published what-if projections and later scored them, checking separately whether the "if" came true and whether the "then" was right.
3. **You can forecast inside a simulated world.** A game world can be re-run from the same point about [a thousand times](https://arxiv.org/abs/2611.35160), so you can estimate the true probability of an event inside that world. Reality never gives you that.

### Foundations: how good are people?

Before the AI part, it helps to know the human bar.

#### Tetlock and the experts

Philip Tetlock spent about twenty years collecting [tens of thousands of predictions](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2014---forecasting-tournaments-tools-for-increasing-transparency-and-improving-debate.pdf) from 284 political experts. This is where the famous dart-throwing chimpanzee comes from: on many of his questions, the average expert did about as well as chance. He has since said that people take this too far. [Experts beat chance most easily about a year out](https://www.abebooks.com/9780804136693/Superforecasting-Art-Science-Prediction-Tetlock-0804136696/plp), and sank towards the chimp at three to five years.

The average also hid a spread. Tetlock borrowed two animals to describe it. Hedgehogs know one big thing and apply it everywhere. Foxes know many small things and distrust grand theories. The foxes did better. The hedgehogs did [worse inside their own specialty](https://www.newyorker.com/magazine/2005/12/05/everybodys-an-expert).

#### The Good Judgment Project

He got to build on that when IARPA, the research arm of the US intelligence community, ran a forecasting tournament from 2011 to 2015. [Five research teams](https://escholarship.org/content/qt4rg4n9vr/qt4rg4n9vr_noSplash_4ff67e56b3dac616e0163b75090705e6.pdf) competed over about [500 questions](https://freakonomics.com/podcast/how-to-be-less-terrible-at-predicting-the-future/) on world events. Tetlock's team was the Good Judgment Project, with a few thousand volunteers a year, mostly not professional analysts.

Two results came out of it, and they often get merged.

The first is about combining people. The project's best algorithm, which weighted and averaged many forecasters and then pushed the result away from 50%, [beat the control group by 60% and the other teams by 40%](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2014---forecasting-tournaments-tools-for-increasing-transparency-and-improving-debate.pdf), by its own count. On unclassified questions that both groups answered, it also [beat a prediction market of intelligence analysts](https://goodjudgment.com/wp-content/uploads/2020/11/Goldstein-et-al-GJP-vs-ICPM.pdf) with security clearances, though that method was picked afterwards from 20 candidates. You will often read that superforecasters themselves beat those analysts by 30%. I could not find a solid source for that.

The second is about individuals. After the first year, the project took the top five from each of its 12 experimental groups, 60 people in all, and called them superforecasters. The usual shorthand is the top 2%. They [stayed clearly ahead](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf) in years two and three. Some of that is teamwork, because they were put into elite teams at the same time.

#### Some of the people

I have been reading *Superforecasting*, the book Tetlock wrote with Dan Gardner, and the people are the best part.

**Bill Flack** is retired from the US Department of Agriculture and lives in Nebraska. He had no foreign policy background and ["had to learn it all from the start"](https://freakonomics.com/podcast/how-to-be-less-terrible-at-predicting-the-future/). He put his pay at about twenty cents an hour. One of his questions was whether tests would find elevated polonium in Yasser Arafat's remains. As [this summary of the book](https://commoncog.com/how-the-superforecasters-do-it) tells it, he didn't start with Middle East politics. He started by asking whether polonium could even be detected years after a death, and then listed every way the answer could turn out to be yes. His strength is breaking a question down and doubting himself.

**Mary Simpson** has an economics PhD and worked at a Californian power company. She joined "to keep my brain engaged", after missing the 2007-08 crash. Her rule is about updating: if you answer once and never look again, ["you're not going to be a very good forecaster"](https://freakonomics.com/podcast/how-to-be-less-terrible-at-predicting-the-future/).

**Sergio and Adonis** are usernames on Metaculus, which runs a seasonal contest called the Metaculus Cup. They finished [first and second](https://www.metaculus.com/tournament/metaculus-cup-summer-2025/) in the summer 2025 cup, then [second and first](https://www.metaculus.com/tournament/metaculus-cup-fall-2025/) in the next one. That is hard to do on luck.

#### What good forecasters do

- **They update often, in small steps.** Superforecasters made [2.77 forecasts per question](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf) in the first year, against 1.47 for others. Weaker forecasters stuck to their first view or made [rare, large jumps](https://faculty.wharton.upenn.edu/wp-content/uploads/2022/03/1-s2.0-S0749597819300949-main.pdf).
- **They start from base rates.** A base rate is how often this kind of thing happens. Of the reasoning habits the project taught, this was [the one clearly linked to better scores](https://sjdm.org/~baron/journal/16/16511/jdm16511.html). (People reported their own habits, so it is a correlation.)
- **They mean their numbers.** Rounding a superforecaster's numbers to the nearest 10% made them [measurably worse](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf). For everyone else it made no difference.
- **They break questions up.** This is standard advice from Tetlock and it is what Flack does, though I found no clean test of it on its own.

It can also be taught, a bit. Under an hour of training improved scores by [6 to 11%](https://sjdm.org/~baron/journal/16/16511/jdm16511.html).

#### The Brier score

You need a way to keep score. The standard one is the [Brier score](https://en.wikipedia.org/wiki/Brier_score), invented in [1950 for weather forecasts](https://journals.ametsoc.org/view/journals/mwre/78/1/1520-0493_1950_078_0001_vofeit_2_0_co_2.xml). Take the probability you gave, subtract what happened (1 for yes, 0 for no), and square it.

Say you give 75% to rain and it rains. Your score is (0.75 − 1)² = 0.0625. If it stays dry, your score is 0.5625. Lower is better and 0 is perfect. Always saying 50% gets you 0.25, so that is the number to beat. You can't game it by exaggerating, because your honest probability gives you the best expected score.

Two warnings. Scores only mean something on the same questions, since some questions are harder. And older papers, including Tetlock's, use a version that runs from 0 to 2, which doubles everything for yes/no questions. Every Brier score in this post is on the 0 to 1 scale.

One more term: **calibration**. You are calibrated if the things you call 70% happen about 70% of the time. It isn't enough by itself. If it rains on 30% of days and you say 30% every day, you are perfectly calibrated and no use to anyone.

### AI forecasting: a deep dive

#### How a forecasting system works

Most systems have the same shape.

{% include charts/forecasting-pipeline.svg %}

**Sub-questions.** The model works out the few smaller questions that decide the big one. In [FutureSearch's own test on 500 questions](https://arxiv.org/abs/2601.22444), doing this first moved the Brier score from 0.141 to 0.132. That is a modest gain, it fell just short of statistical significance, and the sub-question research ran two days later, which may have helped it.

**Research.** This is where most of the gain has come from. In a [2024 Berkeley system](https://arxiv.org/abs/2402.18563), taking search away hurt far more than taking fine-tuning away. The newer systems let the model decide what to look up next, based on what it just read.

**Several forecasts.** Running the same model ten times and averaging helps a little, cheaply. Mixing different models helps more, because they make different mistakes, though [not as different as you would hope](https://arxiv.org/abs/2605.00844). Debate has mixed support: in [one study](https://arxiv.org/abs/2512.22625) it helped in one of four set-ups, where different models shared the same information, and showed no clear gain among copies of one model.

**Combining.** Plain averages are hard to beat. Bridgewater, the hedge fund, added a [supervisor agent](https://arxiv.org/abs/2511.07678) that looks for disagreements and searches again. It reported a small gain.

**Calibrating.** Models are often too timid and stay near 50%, so many systems stretch the final number outwards. In Bridgewater's system this helped more than the supervisor did. But it should be checked again for every new model: a year later the same lab found that the same setting [made a newer model worse](https://arxiv.org/abs/2611.17735).

**Training.** This layer is optional. The outcome is the label: take questions that have already resolved, let the model forecast with only what was known at the time, and reward good scores.

One thing that mostly doesn't help is clever prompting. A study with Tetlock among its authors tried [38 prompts](https://arxiv.org/abs/2506.01578). In the main analysis none helped and two hurt, including telling the model to "reason like a Bayesian", meaning to update its odds step by step as evidence comes in. A simpler second analysis found small gains for three, including one that asks for the base rate first.

#### The research so far

**2022 to 2023: not close.** [Autocast](https://arxiv.org/abs/2206.15474), from a group at Berkeley, MIT, UIUC and Oxford, was a dataset of forecasting-tournament questions paired with news from the time. The best model got 65% of true-or-false questions right. The human crowd got 92%. A year later, researchers [entered GPT-4 in a live tournament](https://arxiv.org/abs/2310.13014) without search. On 23 questions, it could not be told apart from always answering 50%.

**2024: getting close.** The Berkeley paper, [Approaching Human-Level Forecasting with Language Models](https://arxiv.org/abs/2402.18563), gave GPT-4 search, reasoning and an averaging step. It scored 0.179 against the crowd's 0.149 on 914 questions. That was a backtest, meaning the questions had already resolved when the system ran, and at least 3.8% of them were later found to give away the answer. The same month, a team including Tetlock took the [median of 12 models](https://arxiv.org/abs/2402.19379) and got 0.20 against 0.19 for 925 people. The test found no clear evidence of a difference, but with only 31 questions it would have been hard to find one. Tetlock's circle also tested people *with* AI: in a [randomised trial with 991 people](https://arxiv.org/abs/2402.07862), an assistant built on a large language model (LLM) cut errors by 24 to 28%, though on only six questions. Oddly, a deliberately overconfident assistant helped just as much.

**Late 2024 to 2025: are we fooling ourselves?** In September 2024 the Center for AI Safety announced that [LLMs were superhuman forecasters](https://safe.ai/blog/forecasting). The lead was 0.0934 against 0.0952, it only appeared after a calibration step, and it came from a backtest. [FutureSearch objected](https://www.lesswrong.com/posts/uGkRcHqatmPkvpGLq/) that the search results were contaminated with later information. (It sells forecasting, and said so.) A paper on the [pitfalls of evaluating forecasters](https://arxiv.org/abs/2506.00723) then listed the many ways a backtest can leak the answer. The fix was to only ask about things that haven't happened yet, which is how [ForecastBench](https://arxiv.org/abs/2409.19839) works.

**2025 to 2026: train it.** Lightning Rod Labs trained a small open model on [110,000 questions](https://arxiv.org/abs/2505.17989) with the Brier score as the reward. It improved from 0.215 to 0.190, still behind the market's 0.151. In March 2026, Mantic and Thinking Machines trained a larger open model, gpt-oss-120b, on [about 10,000 questions](https://thinkingmachines.ai/news/training-llms-to-predict-world-events/). Its score on a Metaculus benchmark (higher is better) went from 38.6 to 45.8, marginally above the frontier models (the strongest general ones) of the time. The test used old questions, from the second quarter of 2025. Research still mattered more: without Mantic's research and tools, the trained model never caught up with the untrained one that had them. These results are self-reported, and Thinking Machines is [an investor in Mantic](https://blog.mantic.com/p/mantic-raises-25mn-to-scale-superhuman).

**2026: level with the best people.** That is the next section.

#### Benchmarks and tournaments

**ForecastBench** is run by the Forecasting Research Institute (FRI), where Tetlock is chief scientist. Every two weeks it asks 500 new questions, half from data series and half from prediction markets. It reports a [Brier Index](https://forecastingresearch.substack.com/p/introducing-the-brier-index), where 50 means always saying 50% and 100 is perfect. It isn't the share of questions you got right.

On 30 December 2026 the [leaderboard](https://www.forecastbench.org/leaderboards/) looked like this:

| Forecaster | Brier Index |
|---|---|
| Best AI system (NeuroFusion) | 68.0 |
| Superforecasters, median | 67.3 |
| Google DeepMind entry | 67.2 |
| Best plain model with web search (Claude Opus 5.5) | 66.1 |
| General public, median | 62.2 |

The top two are too close to separate, given the uncertainty in both scores. In July, FRI said models had [likely reached parity](https://forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity) with superforecasters, and that the evidence fits parity better than outperformance.

There is a catch. The superforecasters answered once, in July 2024. Their forecasts never changed, but in the [published data](https://github.com/forecastingresearch/forecastbench-datasets) their score slid from 70.6 in March to 67.3 now as the difficulty adjustments moved, while the best AI stayed between about 68 and 70. So by my reading, part of the crossover is the human bar being re-measured. FRI has published a new question set for humans, with an October 2026 deadline. Its results aren't out yet, and that is the number I am waiting for.

**Metaculus: professionals against bots.** Metaculus puts professional forecasters and the best bots, ten a side in recent seasons, [on the same questions](https://www.metaculus.com/notebooks/46787/futureeval-summer-2026-results/). In the second quarter of 2025 the bots were 20 points per question behind. In spring 2026 they were 1.25 behind, and in summer 2026 they were 0.26 behind. Neither 2026 gap is statistically significant, so call it a tie. As individuals, though, professionals still took the top four places in the summer. They are allowed to use AI themselves, so "human against machine" is getting blurry.

It is systems that are level, not bare models. When Metaculus gives a model [a single prompt](https://www.metaculus.com/futureeval/), the best one listed scores about 16, the community 24 and the professionals 34. (The newest models aren't on that board.)

**The Metaculus Cup** is the open one, where bots compete next to everyone else.

{% include charts/metaculus-cup.svg %}

*Redrawn from Figure 2 of [Training LLMs to Predict World Events](https://thinkingmachines.ai/news/training-llms-to-predict-world-events/) (Mantic and Thinking Machines, March 2026). The dashed line at 1.0 is the community prediction of about 500 forecasters.*

When bots first entered in the summer of 2024, the best of them scored close to zero on a scale where the community prediction is 1. By the cup that closed in March 2025 the best bot was at about 0.3. Mantic scored just under 0.9 that summer and finished above the community in the fall.

The chart stops there. Here is what happened next, on the same scale (the ratios are my arithmetic from the final boards):

| Cup | Best bot | Bot | Top human |
|---|---|---|---|
| [Fall 2025](https://www.metaculus.com/tournament/metaculus-cup-fall-2025/) | Mantic, 4th | 1.03 | 1.28 |
| [Spring 2026](https://www.metaculus.com/tournament/metaculus-cup-spring-2026/) | Preseen, 3rd | 1.10 | 1.20 |
| [Summer 2026](https://www.metaculus.com/tournament/metaculus-cup-summer-2026/) | laertes, 1st | 1.18 | 1.14 |

In summer 2026 [a bot won the cup for the first time](https://www.metaculus.com/notebooks/45734/announcing-the-metaculus-cup-summer-2026-winners/). It is called laertes and it was built by a hobbyist, not a lab. Mantic came second and FutureSearch fifth. It was a thin win: Metaculus's own estimate of laertes's true rank runs from 1 to 17. Scores also add up over questions and time, so a bot that never sleeps has an advantage. In the fall 2026 cup, which closes on 1 January, a human [was leading](https://www.metaculus.com/tournament/metaculus-cup-fall-2026/) as I wrote this.

#### Against the market

A tournament is one bar. A liquid market, one with a lot of real money trading in it, is a harder one.

The cleanest recent test is [SwingState](https://arxiv.org/abs/2612.17741), which ran seven models live on 506 US midterm races. Every one did worse than Polymarket. The best model scored 0.044 against the market's 0.035. One other live study reports [beating both Polymarket and Kalshi](https://arxiv.org/abs/2609.05905) with one of its models, but I found no significance test in it, and a second model did worse than Kalshi.

Being accurate and making money are also different things. In [Prediction Arena](https://arxiv.org/abs/2604.07355), six models traded real money on Kalshi for 57 days. All six lost between 16% and 31%.

The most interesting result on the other side comes from Mantic, which published a [backtest against Polymarket](https://blog.mantic.com/p/backtesting-against-polymarket) in September 2026. They replayed their system on 817 resolved events from February to August and compared it with the price at different points in each market's life.

- **Early on, the model wins.** It was closer to the outcome than the market in 84% of markets at open, 72% at $1k of volume and 62% at $10k.
- **Once real money arrives, it is a tie.** From $100k there is no significant difference in accuracy.
- **The two are worth more together.** At $100k, a blend of the model and the price beats both.

The caveats matter. This is Mantic grading its own system on past questions, and the system sees the Polymarket price when it forecasts, so it isn't a blind test. The profit shrinks too: betting one share on each disagreement made 15 points at the displayed price, but only 3.8 points on the gaps wide enough to trade, at real buy and sell prices and before fees.

Still, the shape of the result makes sense to me. The model is best exactly where markets are worst: new, thin questions where nobody has done the work yet.

#### Who is building this

- **[Mantic](https://blog.mantic.com/p/mantic-raises-25mn-to-scale-superhuman)** (London) sells forecasts to firms and governments. It raised $25M in September 2026, led by Radical Ventures. It came second in the summer 2026 cup.
- **[FutureSearch](https://futuresearch.ai/about)** sells a forecasting app and an API, so other software can call it. It came fifth in that cup, and second of 282 bots in Metaculus's summer bot tournament.
- **[Lightning Rod Labs](https://www.lightningrod.ai/about)** trains forecasting models on resolved questions. Its ForecastBench score is well below the superforecasters'.
- **[Preseen](https://www.southparkcommons.com/news/preseen-why-we-invested)** was the best bot in the spring 2026 cup, and came third in the summer bot tournament.
- **[Cassi](https://mishcon.com/news/mishcon-de-reya-advises-ai-strategy-startup-cassi-on-pre-seed-funding-round)** (UK) does forecasting for strategy teams. It had the top AI entry on ForecastBench in July 2026.
- **Bridgewater** built the [AIA Forecaster](https://arxiv.org/abs/2511.07678) in-house. The paper reports being level with superforecasters and behind liquid markets. The results are its own and mostly a backtest.
- **Big labs.** Google DeepMind has 25 entries on ForecastBench under codenames, with no description of what is behind them. xAI submits its own Grok entries. I found none from OpenAI or Anthropic, though FRI runs their models.
- **The referees.** [Metaculus](https://www.metaculus.com/futureeval/) runs the main live tournaments and [FRI](https://forecastingresearch.org/) the main benchmark. [Good Judgment](https://goodjudgment.com/services/), the company that came out of Tetlock's project, sells human superforecasts and is a regular critic of the parity claims.

As for customers, the benchmark results are public, but what customers got out of it mostly isn't. I found no named customer who acted on an AI judgmental forecast and published what happened. Finance has the most to show. Mantic says its [Q3 2026 earnings forecasts](https://blog.mantic.com/p/putting-mantics-earnings-forecasts) for over 400 companies had 20% lower error on earnings per share than the analyst consensus, and its odds of a company *beating* consensus were significantly better than the historical rate for revenue, but not for earnings per share. Balyasny reported a model that judged [whether a merger would turn out well or badly for shareholders](https://arxiv.org/abs/2607.09921) better than market prices did, in its own backtest of 404 deals.

#### What is working

- **Short, clear questions.** Two independent live tests fit the best systems being level with elite humans. Both cover short horizons only.
- **Search, averaging and mixing models.** These are the most dependable gains.
- **Training small open models on outcomes.** In November, Mantic and Thinking Machines reported a trained model [roughly as accurate as a frontier one](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/) at a fifteenth of the cost per forecast, in their own test of 200 questions.
- **New and thin markets**, on the evidence of one vendor backtest and [one small study](https://arxiv.org/abs/2604.04220).

#### What is not working

- **Beating liquid markets.** I found nobody who has convincingly shown it live, after costs.
- **Trusting backtests.** One audit used Google's date filter to hide the future from the model, and the answer [still leaked on 41% of questions](https://arxiv.org/abs/2602.00758).
- **Updating.** Models usually [move less on new information](https://arxiv.org/abs/2509.23936) than the Metaculus crowd does. Updating is the very thing superforecasters are good at.
- **Knowing how sure to be.** Some systems hedge towards 50%. In [another test](https://arxiv.org/abs/2512.16030), all five models were overconfident. It depends on the model.
- **Being fooled.** In a controlled test, [one fake article](https://arxiv.org/abs/2611.15102) flipped 74 to 82% of opposing forecasts when the model read it.
- **Shared mistakes.** In the midterm test, the models leaned the same way in the competitive races. In a simulated market where ten small models answered trivia, shared errors made them worth about [1.4 independent ones](https://arxiv.org/abs/2606.26583).

#### The frontier

**A fresh human benchmark.** Everything about "parity" rests on a small number of human forecasts.

**What-if questions.** FRI lists [conditional, causal and rare-event questions](https://forecastingresearch.substack.com/p/notes-on-the-ai-forecasting-agenda) as the open areas. These are also the ones decisions need.

**Long horizons.** I found almost no scored evidence beyond six months. It is untested, not shown to be bad.

**Better training questions.** Of about 848,000 numerical questions that resolved on the big platforms in 2026, Mantic found [only about 3,900 usable](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/) once it removed duplicates, sports, weather, crypto and low-quality ones. So it generated its own.

**Search tools.** In [ForecastGym](https://arxiv.org/abs/2611.23045), changing the search tool moved scores more than changing the model did.

### Agent simulation: a deep dive

#### From hand-written rules to language models

The classic example is Thomas Schelling's [1971 model of segregation](https://www.stat.berkeley.edu/~aldous/157/Papers/Schelling_Seg_Models.pdf). Two groups live on a grid. Each person moves if too few of their neighbours are like them. Even mild preferences can produce sharp segregation that nobody chose. Later models did the same for whole economies and for [stock markets](https://sites.santafe.edu/~wbarthur/Papers/Artif_Mkt.pdf) with bubbles and crashes.

With these models you can see exactly why something happened. The weakness is that someone has to type in the behaviour. Imperial College's [March 2020 Covid model](https://www.imperial.ac.uk/media/imperial-college/medicine/sph/ide/gida-fellowships/Imperial-College-COVID19-NPI-modelling-16-03-2020.pdf) had to be told how many people would comply with isolation at home (70%) and how far that would cut their contacts outside the household (75%).

Language models remove that step. Show the agent any headline, advert or policy and it reacts, with no rule written for it. In exchange, you no longer know why it did what it did.

#### The research so far

**Joon Sung Park's line.** Park is the central figure here. At Stanford, he and his co-authors built [Generative Agents](https://arxiv.org/abs/2304.03442) in 2023: 25 agents in a small game town, each with a memory, time to reflect, and plans. One agent decided to throw a Valentine's party, and the news spread to 13 of the 25. It is a lovely demo, but it was scored on whether the agents were believable, not on whether real people would do the same.

The follow-up did compare agents with real people. His team gave [1,052 Americans](https://arxiv.org/abs/2411.10109) a two-hour interview, built an agent of each one, and checked whether the agent gave the same survey answers as the person. You may have seen this quoted as "85% accurate". That comes from the 2024 version, and it means that agents matched people 85% as well as people matched *their own* answers two weeks later. It doesn't mean 85% of answers were right. The November 2026 version drops that headline and gives a fuller picture, which is in the table further down.

**Silicon samples.** In [Out of One, Many](https://arxiv.org/abs/2209.06899), a team at Brigham Young University gave GPT-3 the backstories of real survey respondents and asked how they voted. Agreement was 0.85 to 0.89 across three US elections. But the backstories included the person's party. For true independents in 2020, agreement fell to 0.53. [Homo Silicus](https://arxiv.org/abs/2301.07543), started by the economist John Horton, showed that classic economics experiments run on models give broadly similar results. On the other side, [OpinionQA](https://arxiv.org/abs/2303.17548) found that models' opinions differ from those of 60 US groups about as much as Democrats and Republicans differ on climate change.

**Predicting experiments.** This is the strongest result in the field. A [2026 paper in *Nature*](https://www.nature.com/articles/s41586-026-10742-x) asked GPT-4 to predict 469 effects from 70 US survey experiments. The predictions correlated 0.85 with the real effects. (Correlation runs up to 1 and says whether two things move together, even if the sizes are off.) Two facts belong next to that number. The pooled guesses of ordinary people scored 0.84. And the predicted effects were about twice too large. It also did clearly worse on 15 bigger studies that tested many treatments at once.

**Digital twins.** A Columbia group built [open data on about 2,000 Americans](https://arxiv.org/abs/2505.17479), with around 500 questions each, and then tested twins made from it on 19 new studies. The paper is called [Digital Twins are Funhouse Mirrors](https://arxiv.org/abs/2509.19088). The correlation between a twin and its person was about 0.20. Knowing 500 answers about someone was barely better than knowing their demographics.

**Simulated societies.** [OASIS](https://arxiv.org/abs/2411.11581) cloned X and Reddit with up to a million agents. When it replayed 198 real rumours, the error was about 30%, and the simulated rumours didn't spread deep enough. [AgentSociety](https://arxiv.org/abs/2502.08691) from Tsinghua ran more than 10,000 agents in a city. [MiroFish](https://github.com/666ghj/MiroFish), whose tagline is "Predicting Anything", went viral in 2026. In an [independent test](https://arxiv.org/abs/2608.04009) of forecasts on five real events in disguise, it scored 63.1 out of 100, against 63.4 for the plain model it runs on.

**Economies.** The most careful check I found is a [simulated Fed committee](https://conference.nber.org/conf_papers/f244384.pdf) tested on 218 interest-rate meetings. Its average error was 8.3 basis points (hundredths of a percentage point) with the simulated discussion, 8.0 with the discussion removed, and 12.6 for always assuming no change. So the simulation carried information, but the discussion added nothing overall. A caution: the model could recall 97% of the real decisions when asked.

#### What makes a good twin

How much do you need to know about someone to copy them? The new version of Park's paper is the best place to look, because it tests many recipes on the same people. This is how often the agent gave exactly the person's own answer:

| What the agent knows | Exact match |
|---|---|
| Nothing, always guesses the most common answer | 59.3% |
| Demographics | 60.4% |
| The person's other survey answers | 69.3% |
| A two-hour interview | 69.4% |
| Interview and survey answers | 72.8% |
| *The person, asked again two weeks later* | *79.5%* |

The first row is the one to remember. A tool that claims 60% on this kind of test has learned almost nothing about the individual.

Demographics alone barely help. Interviews and surveys are worth about the same, and together they add three points. My reading, putting this next to the Columbia result, is that what counts is having information *close to the question*, not having a lot of it. And for games played with real money, the richer data gave no gain at all.

#### Who is building this

I found no accuracy claim from any vendor here that has been independently verified. The percentages also measure different things, so don't compare them.

- **[Simile](https://www.simile.ai/blog/series-b)** is Park's company, founded with Michael Bernstein, Percy Liang and Lainie Yallen. It has raised [about $300M](https://finance.yahoo.com/technology/ai/articles/ai-startup-raised-300-million-040101685.html), most recently at a $2B valuation. You define a population, ask a question, and get a spread of answers. Its head of product has [quoted "85% to 99%"](https://www.thestar.com.my/tech/tech-news/2026/07/31/to-know-what-your-customers-think-just-ask-their-ai-twins) accuracy, without saying what was measured. More useful is a second model that [estimates how far to trust each answer](https://www.simile.ai/blog/confidence). [Gallup](https://news.gallup.com/opinion/methodology/709373/gallup-begins-research-simulated-responses.aspx) became a partner in December, and says simulated answers will not feed its official estimates.
- **[Aaru](https://www.redpoint.com/content-hub/written/a-step-towards-predicting-the-future-our-investment-in-aaru-/)** (New York) raised an $80M Series A led by Redpoint. Before the 2024 election it [publicly favoured Harris](https://www.semafor.com/article/11/04/2024/an-ai-polling-startup-polls-bots-predicts-harris-will-win) in four of the seven swing states, and Trump won all seven, though its odds were close to even. Its best evidence is newer: it says it [ordered 92% of 340 brand pairs correctly](https://aaru.com/stories/population-simulation-at-the-replication-floor-summary) by real card spending, against 78% for a survey measure. That is its own test, on past data.
- **[Electric Twin](https://www.electrictwin.com/accuracy)** (London) sells synthetic audiences. By its own account, its "96%" means answers are off by about four points on average.
- **[Artificial Societies](https://societies.io/eval)** (London) simulates networks of people who influence each other.
- **[Synthetic Users](https://outcomes.syntheticusers.com/posts/us-midterms-2026-first-count/)** sells simulated interviews, and publishes its election misses as well as its hits.
- **[Fairgen](https://www.fairgen.ai)** (Israel) boosts small survey samples. It is unusually candid: in its own test, its twins were off by 8.1 points, against 5.1 for 200 real people.
- **The incumbents.** Qualtrics, Toluna and YouGov now offer synthetic panels as well.

#### How simulations get checked

The best test is one where the prediction is locked in before anyone can see the answer. There aren't many.

- **US president, 2024.** The best success I found. [PoSSUM](https://arxiv.org/abs/2503.05529), from two academics, had a model read the posts of about 1,000 real X users and fill in a survey for each, then weighted the results. Its final report, public on 31 October, got 50 of 51 states right. Of the six published AI forecasts of that election, though, four pointed to Harris.
- **US midterms, 2026.** Verasight, which sells surveys of real people, [froze simulated polls](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms) for 14 Senate races about a month ahead. They missed the margin by 8.3 points on average. Real polls from the same dates missed by 6.4, and the final ones by 4.9.
- **Swiss referendums, November 2026.** In a [pre-registered test](https://arxiv.org/abs/2612.41197) (the plan was published in advance), three models typically missed by 5, 8 and 17 points. Polls missed by 2 to 4. (The weighting was changed the day before the vote. The version registered first did worse.)
- **Baltimore, 2026.** This one went better. Researchers [registered their predictions](https://arxiv.org/abs/2611.31532) for 22 new survey questions before anyone had answered. The rank correlation with the real answers was 0.71, against about 0.2 for the simple baselines. It got the order right, not the exact levels.
- **One big experiment, 26 teams.** In the [Silicon Sample Benchmark](https://janpfander.github.io/llm_predictions_megastudy/), teams predicted how 16 messages would change people's trust in climate scientists, without seeing the results from 21,602 real people. About half the entries simulated people. The rest asked a model for the effect directly. I come back to how they compared below.
- **[Social Simulation Arena](https://social-simulation-arena.com)**, led from MIT, is the first live public scoreboard I have found. Entries are locked 48 hours before the real numbers come out. On its scale 0 means repeating the last known value and 100 is perfect. The best entries are at about 22, and the results are preliminary. Entrants forecast public numbers and don't have to simulate anyone.

The usual pattern in elections is that simulated voters pick most winners, because most races are safe, and usually lose to polls on the margin. I found no public, advance simulation of a product launch, an advert or a policy that was then checked. That is the use case everybody is selling.

#### What is working

- **Direction.** Simulations are decent at telling you which of two messages or treatments wins, when the difference is clear. In [a re-run of 156 experiments](https://arxiv.org/abs/2409.00128), 73 to 81% of the main effects came out the same way. The catch is that the models also "found" effects in most of the studies that had none.
- **Groups.** Averages over many people come out much better than guesses about any one person.
- **Pilots.** [Researchers on the optimistic side](https://arxiv.org/abs/2504.02234) argue it is ready for trying out a study before paying for the real one.

#### What is not working

- **Size.** Effects come out too big: about twice in the *Nature* paper, and nearly five times in Park's five experiments.
- **Spread.** Simulated people are too alike. In the Columbia study, twins varied less than real people on 154 of 164 outcomes.
- **Averages can hide problems.** In [one replication](https://doi.org/10.1017/pan.2024.5) of a real survey, the averages looked fine, but 48% of the relationships between answers were different.
- **Some groups more than others.** Pew built twins of its own panel members and [missed by 12 points on average](https://www.pewresearch.org/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/). The errors were largest for Republicans, Black adults and people without a degree.
- **Letting agents talk.** It makes the best demos, but in the tests I found it did not improve accuracy overall. MiroFish and the Fed committee are two. In [a third](https://arxiv.org/abs/2612.12613), simulated group discussion did worse than assuming nobody changes their mind.
- **Acting things out.** In [a benchmark of 30 classic human effects](https://arxiv.org/abs/2611.28854), models scored 0.85 when asked what would happen and 0.45 when made to play the people.

That last one is worth pausing on, because the 26-team contest points the same way. These are my calculations from its public scores. On the size of the effects, asking won clearly: only 1 of the 35 entries that simulated people had a smaller error than predicting "no effect at all", against 22 of the 31 that asked a model directly. On getting the order right, the direct entries also looked better (a typical correlation of 0.56 against 0.42), but five teams tried both methods and got about the same correlation from each. So that gap may be about the teams. It is one experiment, but it is the closest thing I found to a direct contest between the two halves of this post.

The pollsters' association is wary too. Its May 2026 report called synthetic answers [the riskiest use of AI](https://aapor.org/wp-content/uploads/2026/05/Responsible-AI-Integration-In-Survey-Research.pdf) it had looked at.

#### The frontier

**Models trained on human behaviour.** Instead of prompting a chatbot to act like a person, you train it on what people did. [Centaur](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12390832/), published in *Nature* in 2025, learned from over 10 million choices in 160 experiments. This may matter more over time, because [ordinary chatbot training seems to make models less human](https://arxiv.org/abs/2605.07632), and the gap is widening with newer ones.

**Real stakes.** Knowing more about a person helps an agent copy what they say in a survey. In Park's paid games it didn't help copy what they do.

**Blind and live scoring.** The Silicon Sample Benchmark, the Baltimore study and the MIT arena are good templates.

**Does it add anything?** The open question for me is when simulating people beats simply asking a good model, or reading a market price. In the one blind contest I found it mostly didn't, and I found no large test of an agent society against market prices.

### Where this is going

AI forecasting has a clear answer to "is it any good?", because the future keeps marking its homework. In four years it went from far behind the human crowd to level with some of the best forecasters alive, on short questions with clean answers. I haven't seen it convincingly beat liquid markets, and the long, messy, what-if questions are still open.

Agent simulation has more money behind its biggest company, better demos, and a younger scoreboard. It is useful for the direction of an effect and poor at its size, at how much people vary, and at individuals. The research I trust most in this half is the work that shows where it breaks.

I expect the two to grow towards each other. Remember the objection from the start, that forecasters answer questions decision-makers haven't asked. What decision-makers ask is "what happens if we do this?" Forecasting has the scoreboard but struggles with the "if". Simulation is built for the "if", but I found nobody publicly locking in an answer about a real product or policy and then checking it. If someone manages to put the two together, the government picking a policy and the company with the bigger chocolate bar both get their answer.

### References

#### Human forecasting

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

#### AI forecasting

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

#### Agent simulation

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
- Verasight (2026), [synthetic polls vs real surveys in the midterms](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms)
- Pew Research Center (September 2026), [Can AI stand in for human survey-takers?](https://www.pewresearch.org/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/)
- Park on [Latent Space](https://latent.space/p/simile/), on what Simile's clients want
