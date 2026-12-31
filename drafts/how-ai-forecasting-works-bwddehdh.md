---
layout: post
title: How AI Forecasting Works
date: '2026-12-30'
permalink: /drafts/how-ai-forecasting-works-bwddehdh/
noindex: true
sitemap: false
toc:
- id: brier-score
  t: 1. Scoring
- id: calibration
  t: 2. Calibration
- id: human-forecasters
  t: 3. Human forecasters
- id: prediction-markets
  t: 4. Prediction markets
- id: how-ai-forecasting-works
  t: 5. The pipeline
- id: asking-the-question
  t: 6. The question
- id: finding-evidence
  t: 7. Evidence
- id: combining-forecasts
  t: 8. Combining
- id: correcting-the-number
  t: 9. Correcting
- id: real-systems
  t: 10. Real systems
- id: training-a-forecaster
  t: 11. Training
- id: testing-a-forecaster
  t: 12. Fair tests
- id: cost-and-code
  t: 13. Cost and code
- id: what-labs-tried
  t: 14. Lab by lab
- id: what-moves-accuracy
  t: 15. What helps
- id: ai-vs-humans
  t: 16. AI vs humans
- id: ai-vs-market
  t: 17. AI vs the market
- id: best-results
  t: 18. Best results
- id: who-builds-forecasting
  t: 19. Who builds it
- id: papers
  t: 20. Papers
- id: researchers
  t: 21. Researchers
- id: blockers
  t: 22. Blockers
- id: superhuman
  t: 23. Superhuman?
- id: what-to-build
  t: 24. What to build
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

Updated 31 December 2026. About 120 minutes to read in full; the index is there so you don't have to.
{: .fc-meta}

<p class="fc-key"><a href="/drafts/ai-forecasting-gzqglguo/">Part 1. The introduction</a>: what each one is, why it matters, and when to use which<br>
<strong>Part 2. How AI forecasting works</strong> (you are here): scoring, building, testing, and who is ahead<br>
<a href="/drafts/how-ai-simulation-works-cfgyecha/">Part 3. How AI simulation works</a>: building the people, checking them, and the research behind it</p>

This is the deep half on forecasting. A <dfn>forecast</dfn> here is a probability on an event with a deadline, such as "there is a 30% chance that this law passes by 30 June". The post covers how to score one, how to build a machine that makes them, and how good those machines are at the end of 2026. If words like *forecast* and *simulation* are new to you, start with [Part 1](/drafts/ai-forecasting-gzqglguo/).

## The short version {#short-version}

- A forecast is scored by the gap between the probability and what happened. One forecast proves nothing. You need hundreds, and often thousands, to tell two good forecasters apart.
- A forecasting system is a pipeline: pin down the question, search, forecast several times, combine, correct. Three parts have helped several separate teams: search, a better model, and averaging.
- You can train a model to forecast by rewarding it on what happened. In the makers' own tests, small models get much better and stay cheap to run. It has not been shown to beat the best general models.
- In recent live contests on short-range questions (settled within weeks or months) with clear answers, tests found no detectable difference between the best AI systems and the best human forecasters. That isn't proof that they are equal, and "superhuman" is not shown.
- Nobody has convincingly shown an AI beating busy prediction markets live, after costs. The evidence looks better in new, quiet markets, and most of it comes from one vendor's own test.
- What is in the way? Mostly clean feedback: separate questions with known answers and no leaks, to learn from and to prove a win. Compute isn't the limit when making a forecast, and smarter models help slowly. That is my reading of the evidence.
- If you want to go further, I picked [twelve papers](#papers) and [ten people to follow](#researchers).

<details open id="contents"><summary>Contents</summary>
<div>
<div><p class="fc-part">What a good forecast looks like</p><ol>
<li><a href="#brier-score">1. How do you score a forecast?</a></li>
<li><a href="#calibration">2. What is calibration?</a></li>
<li><a href="#human-forecasters">3. How good are people at forecasting?</a></li>
<li><a href="#prediction-markets">4. How does a prediction market make a forecast?</a></li>
</ol></div>
<div><p class="fc-part">How an AI forecaster is built</p><ol>
<li><a href="#how-ai-forecasting-works">5. How does an AI forecasting system work?</a></li>
<li><a href="#asking-the-question">6. Asking the right question</a></li>
<li><a href="#finding-evidence">7. Finding the evidence</a></li>
<li><a href="#combining-forecasts">8. Turning many forecasts into one</a></li>
<li><a href="#correcting-the-number">9. Correcting the final number</a></li>
<li><a href="#real-systems">10. How do the real systems differ?</a></li>
<li><a href="#training-a-forecaster">11. Can you train a model to forecast?</a></li>
<li><a href="#testing-a-forecaster">12. How do you test a forecaster fairly?</a></li>
<li><a href="#cost-and-code">13. What does it cost, and what code can you read?</a></li>
</ol></div>
<div><p class="fc-part">The state of the art, end of 2026</p><ol>
<li><a href="#what-labs-tried">14. What has each lab tried?</a></li>
<li><a href="#what-moves-accuracy">15. What makes a forecaster more accurate?</a></li>
<li><a href="#ai-vs-humans">16. Is AI as good as the best human forecasters?</a></li>
<li><a href="#ai-vs-market">17. Can AI beat the market?</a></li>
<li><a href="#best-results">18. What are the best results, and where do the labs disagree?</a></li>
<li><a href="#who-builds-forecasting">19. Who builds and uses AI forecasting?</a></li>
</ol></div>
<div><p class="fc-part">The research frontier</p><ol>
<li><a href="#papers">20. Which papers should you read?</a></li>
<li><a href="#researchers">21. Who should you follow?</a></li>
<li><a href="#blockers">22. What is holding AI forecasting back?</a></li>
<li><a href="#superhuman">23. What would a superhuman forecaster take?</a></li>
<li><a href="#what-to-build">24. What could you build?</a></li>
</ol></div>
<div><p class="fc-part">Your turn</p><ol>
<li><a href="#getting-started">25. How do you get started?</a></li>
<li><a href="#open-problems">26. What is still unsolved?</a></li>
</ol></div>
<div><p class="fc-part">At the end</p><ol>
<li><a href="#glossary">Glossary</a></li>
<li><a href="#faq">Common questions</a></li>
<li><a href="#references">References</a></li>
</ol></div>
</div>
</details>

<p class="fc-part">What a good forecast looks like</p>

## 1. How do you score a forecast? {#brier-score}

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

Past that, there is no fixed "good", because it depends on how hard the questions were. As a rough guide, ForecastBench, a benchmark you will meet in chapter 16, gave expert human forecasters a difficulty-adjusted [0.086 in March 2026, against 0.103 for the best AI](https://forecastingresearch.substack.com/p/introducing-the-brier-index). But 0.086 would be a poor score for predicting whether the sun will rise.

Some people find it odd that lower is better, so ForecastBench now reports a <dfn>Brier Index</dfn>. It takes one minus the square root of the Brier score and shows it as a percentage. Always saying 50% gives 50, and perfect foresight gives 100. It looks like "percent of questions right", and it isn't.

### Two traps

**Different questions.** You can only compare two forecasters on the same questions. In one early tournament, people were asked whether there would be a deadly clash in the South or East China Sea by the end of 2011. A Chinese fisherman killed a South Korean coastguard officer that December, and even the trained teams [averaged a dreadful 1.44 out of 2](https://escholarship.org/content/qt4rg4n9vr/qt4rg4n9vr_noSplash_4ff67e56b3dac616e0163b75090705e6.pdf). Skip that question and you look like a genius.

**Different scales.** Older papers, including most of the famous research on human forecasters, use the original version that runs from 0 to 2. For yes/no questions it is exactly double. That is why the 1.44 above is "out of 2". Unless I say otherwise, every Brier score on this page is on the 0 to 1 scale.

**Key idea.** 0 is perfect, 0.25 is a shrug, and being confident and wrong is the most expensive thing you can do.
{: .fc-key}

## 2. What is calibration? {#calibration}

Calibration means your percentages match reality: of all the things you call 70% likely, about 70% happen. If you are <dfn>calibrated</dfn>, other people can take your numbers at face value.

You can check it with a pen. Write down 100 forecasts. When they have all resolved, put your 10% calls in one pile, your 30% calls in another, and so on. Then count how many came true in each pile. Plot what you said along the bottom against what happened up the side, and you have a calibration curve.

### Too timid, too sure

The first panel below draws three invented forecasters, and the second draws real people. In both, the diagonal is perfect calibration, so look at which way each line bends away from it.

{% include fc101/calibration.html %}

Start with the invented ones, which show the shapes. All three said 10%, 30%, 50%, 70% and 90%.

- **Calibrated.** Those things happened 10, 30, 50, 70 and 90% of the time.
- **Too timid.** They happened 0, 25, 50, 75 and 100% of the time. This person knew more than they dared to say. Their 90% calls always came true.
- **Too sure.** They happened 26, 38, 50, 62 and 74% of the time. When this person said 90%, it was closer to three in four.

Both mistakes can be repaired after the fact. If you know that somebody's 90% really means 74%, you can translate. Many AI systems do exactly this to their own numbers, and chapter 8 shows how much it helps.

The second panel is real. In July 2024, ForecastBench put the same questions to 500 members of the public and to superforecasters (40 accounts in the data), and 162 of those questions have resolved. The public's line is a clear case of "too sure", and the superforecasters stay close to the diagonal.

When the public said about 95%, it happened 57% of the time. When the superforecasters said about 97%, it happened 91% of the time. (My calculation from [ForecastBench's published files](https://www.forecastbench.org/datasets/). Many forecasts were about the same events, so don't read much into small differences.)

Weather forecasters have a reputation for being the best calibrated of all. A [two-year check of 734 US weather stations](https://utw10181.utweb.utexas.edu/Papers/NWS_Calibration.pdf) was less kind: most of the National Weather Service's rain probabilities failed a strict calibration test. And when The Weather Channel said 70%, it rained 84% of the time. That is "too timid" in real life.

### Calibrated but useless

Calibration isn't enough by itself. Suppose it rains on 30% of days where you live. If you say "30% chance of rain" every single day, you are perfectly calibrated and no use to anyone. Nobody can decide whether to carry an umbrella.

What is missing is <dfn>resolution</dfn>: saying high numbers for the things that happen and low numbers for the things that don't. A good forecaster has both. The Brier score [rewards both at once](https://journals.ametsoc.org/view/journals/apme/12/4/1520-0450_1973_012_0595_anvpot_2_0_co_2.xml): it gets worse as calibration slips, and better as you separate the yes days from the no days.

The best human forecasters do beat others on both. In the main study of them, their [calibration error was 0.01 against 0.04](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf) for ordinary participants, and their resolution was 0.40 against 0.32.

**Key idea.** Calibration tells you whether you can trust the number. Resolution tells you whether the number is worth having.
{: .fc-key}

## 3. How good are people at forecasting? {#human-forecasters}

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

Look at that list again as a set of instructions for a computer. Look up the base rate, split the question, check the news every day, never get bored. A machine should be able to do this, and that is where the next part starts.

**Key idea.** Good forecasting is mostly a set of habits, plus a good way of combining people.
{: .fc-key}

## 4. How does a prediction market make a forecast? {#prediction-markets}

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

This is the calibration check from chapter 2, run on a market, and it holds up well. Beware of a different claim, that a market is "95% accurate". That usually counts how often the favourite won. On a site where most questions end in "no", always saying no would score well too.

### Why volume matters

<dfn>Volume</dfn> is how much has been traded, and <dfn>liquidity</dfn> is how easily you can trade without moving the price. Together they tell you how seriously to take a price.

When a market has just opened, the price may be one person's guess. There is little reward for correcting it, because hardly anyone will take the other side. Once a lot of money is at stake, a wrong price is an opportunity for whoever notices, so people go looking.

The numbers fit, up to a point. In [a study of 491,202 Polymarket markets](https://arxiv.org/abs/2612.15568), prices a week before the end were off by more than 3 points on average in the quietest quarter of markets, and by less than 1 in the busiest.

But older studies, such as [one on sports markets](https://business.columbia.edu/sites/default/files-efs/pubfiles/3098/Tetlock_SSRN_Liquidity_and_Efficiency.pdf), found that heavy trading did not make prices better calibrated. My reading is that very thin markets are clearly worse, and that past a modest volume more trading doesn't reliably help. Treat volume as a minimum check.

Prediction markets have grown a lot. Kalshi and Polymarket together did about $2 billion of volume in July 2025 and [$53 billion in July 2026](https://www.pewresearch.org/short-reads/2026/09/23/prediction-markets-trading-volume-doubled-between-may-and-july-largely-driven-by-sports/). That is notional volume: every contract counts as $1, whatever the buyer paid, so the cash at stake is much lower.

About 79% of it that July was sports, by my arithmetic on Pew's numbers, in a month that included the football World Cup. Short-term crypto bets are a [growing second](https://defirate.com/news/kalshis-crypto-trading-volume-hits-16-91-billion-overtaking-sports/).

I wrote about [who uses these markets](https://rnikhil.com/2024/12/18/prediction-market-crypto) two years ago, and argued that there was little demand outside sports and elections. For this post, what matters is that there are now enough markets on enough topics to test a machine against.

### Where markets go wrong

**Long shots.** People overpay for unlikely outcomes, much as they do for lottery tickets. On Kalshi, contracts priced at 10 cents or less [lost over 60% on average](https://www.karlwhelan.com/Papers/Kalshi.pdf), after fees. The evidence for Polymarket is mixed, so don't assume that every market does this.

**Distant dates.** Prices for far-off events tend to huddle too close to 50%. One reason is that few people want to lock up money for months to earn a small gain. It shows up closer in, too: by [one model of Kalshi's prices](https://arxiv.org/abs/2602.19520), a political contract at 70 cents a week before the end behaves more like 83%.

**Quiet markets.** As above. A handful of small trades is a weak signal.

**Manipulation.** Somebody with enough money can shove a price. In October 2004 a trader pushed George W. Bush's chances on one site [from 54 to 10 in three minutes](https://conference.nber.org/confer/2006/daes06/rhode.pdf). It was back within the hour. In small markets a shove can last. When researchers [nudged 817 markets](https://arxiv.org/abs/2503.03312) on Manifold, which mostly uses play money, only 44% of the push had been undone after 60 days.

**The wording.** You can be right about the world and lose on the rules. Chapter 6 has the story of a $242 million argument about a suit.

**Key idea.** A price is a forecast with money behind it. Before you trust one, check how much has been traded, how far off the date is, and whether it is a long shot.
{: .fc-key}

<p class="fc-part">How an AI forecaster is built</p>

## 5. How does an AI forecasting system work? {#how-ai-forecasting-works}

An AI forecasting system is a program that takes a question with a deadline, collects dated evidence, gets several probabilities out of one or more language models, and turns them into one number. The language model is one part. The code around it, which decides what the model sees, in which order, and with which tools, is called the <dfn>scaffold</dfn>.

This part is written for someone who could build one. This chapter has the whole machine on one page. The chapters after it open each box: what goes in, what comes out, what the published systems do there, and the maths where there is any.

### The simplest one that works

Metaculus gives away a [template bot](https://github.com/Metaculus/metac-bot-template). It is the smallest complete system I know of, and you can read all of it in an evening. For a yes/no question it does this:

{% include fc101/simplest-bot.html %}

1. **Timer.** Every 20 minutes, look for open questions it hasn't answered.
2. **Search, once.** Send the question text to a news service. Get back six articles from the last two days and ten older ones.
3. **Forecast, five times.** Give the same model the question, the rules, today's date and the articles, in five separate calls. Each writes its reasoning and ends with a line like "Probability: 23%".
4. **Parse.** A small, cheap model reads each answer and pulls out the number.
5. **Clip.** Anything below 1% becomes 1%, anything above 99% becomes 99%.
6. **Combine.** Take the middle of the five numbers, the median, and submit it.

(Those are its settings in December 2026 with one particular news service. Other keys give other settings.)

It never searches twice, nobody argues with it, and nothing corrects its final number. In early 2025 that was enough: the best plain bot of this kind beat every custom-built entrant in Metaculus's bot tournament. By summer 2026 the best one came [24th of 282](https://www.metaculus.com/notebooks/46787/futureeval-summer-2026-results/). The rest of the pipeline is what the 23 systems above it may have added, though few of them say.

### The full pipeline

No team publishes exactly this. I put together the parts that appear in at least one published system. Four of them are marked optional because strong systems do without them.

{% include fc101/reference-pipeline.html %}

| Box | Takes in | Gives out | Chapter |
|---|---|---|---|
| 1. Question spec | A question in plain words | Exact rules, the source that decides, close date, "as of" time | [6](#asking-the-question) |
| 2. Planner | The spec | 3 to 12 search queries, or 3 to 5 sub-questions | [6](#asking-the-question) |
| 3. Base rate (optional) | A group of similar cases, or a formula | A starting probability | [6](#asking-the-question) |
| 4. Search and date gate | Queries | Pages dated before the "as of" time | [7](#finding-evidence) |
| 5. Filter and summariser | Pages | Short, dated notes | [7](#finding-evidence) |
| 6. Evidence brief | Notes, starting probability | One document: for, against, still unknown | [7](#finding-evidence) |
| 7. Forecasters | The brief, N times over | N probabilities, each with its reasoning | [8](#combining-forecasts) |
| 8. Critic or supervisor (optional) | The reasoning | Objections, more searches, sometimes its own number | [8](#combining-forecasts) |
| 9. Combiner | N probabilities | One | [8](#combining-forecasts) |
| 10. Calibrator (optional) | One probability, plus the system's past record | A corrected one | [9](#correcting-the-number) |
| 11. Consistency check (optional) | Forecasts on linked questions | A set that adds up | [9](#correcting-the-number) |
| 12. Guardrails | The final number | A valid, clipped number | [9](#correcting-the-number) |
| 13. Submit and log | Everything above | A timestamped record | [12](#testing-a-forecaster) |
| 14. Scheduler | The clock, the news, the price | "Run this one again" | [7](#finding-evidence) |
| 15. Resolver and scorer | The outcome | A score, and a new training example | [12](#testing-a-forecaster) |

### The four loops

A list of boxes hides what makes these systems more than a long prompt. Four arrows go backwards:

- **Search again** (6 to 4). The model reads, notices what it doesn't know, and looks that up.
- **Argue** (8 to 7). A critic objects and the forecaster has to answer. laertes, the bot that won two contests in summer 2026, allows up to five rounds.
- **Forecast again** (14 to 2). The same question on a later day. Mantic and Preseen do this daily on live questions. The template bot, in tournaments, never does.
- **Learn** (15 to 10 and 7). Resolved questions refit the correction in box 10, or retrain the model in box 7. This takes weeks or months, because you have to wait for the world.

### One question, start to finish {#one-question}

Let's push one question through. The picture squeezes the 15 boxes into seven steps. The Apple question is real in kind, but **its evidence and every number in it are invented** to show the mechanics. It is not a forecast about Apple. The strip underneath it is a real forecast, which I'll come to next.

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

In summer 2026 laertes was asked a real question on Metaculus: [would the Lincoln Memorial Reflecting Pool in Washington be fully repaired before September 2026?](https://www.metaculus.com/questions/44396/) Its [whole working](https://www.metaculus.com/questions/44396/#comment-926296) is public, dated 1 July 2026.

- **Research.** The repairs had been declared finished on 5 June, but algae came back within days, and peeling was in the news soon after. A $34 million rebuild in 2010 to 2012 had also had algae within weeks.
- **Sub-questions.** Will the work be done by about 24 August? 60 to 65%. If so, will nobody be reporting more trouble on 1 September? 40 to 45%. Multiplied, that is about 24 to 29%.
- **Several forecasts.** One forecaster started at 21%. A critic argued for 28%, and it moved to 26%. A second, starting from the pool's own history, said 22%.
- **Final number.** 24%.
- **Outcome.** No. A new repair contract was awarded in late August. The Brier score is 0.24² = 0.058.

I picked this one because the steps are easy to see, and it was not the best forecast that day: FutureSearch's bot said 9%. laertes also has clear misses. It gave [14%](https://www.metaculus.com/questions/43890/#comment-894222) to Shakira's 2026 World Cup song charting higher than "Waka Waka" had. It did, for a painful Brier score of 0.740.

**Key idea.** A forecaster is a pipeline with loops in it. The model fills some of the boxes, and the rest is ordinary code you can write.
{: .fc-key}

## 6. Asking the right question {#asking-the-question}

A good forecasting question is one that two strangers would settle the same way when the deadline arrives. If they could argue about it, the score is worthless, however clever the forecaster is. This chapter covers boxes 1 to 3: the question spec, the planner and the base rate.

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

### What the machine receives

The spec is the only thing every later box can see, so write it down as data. Mine for the Apple question would be:

```
question:      Will a court fine Apple more than $500M by 31 December 2027?
counts:        a court judgment that sets a fine above $500M
doesn't count: settlements; fines set by a regulator alone
if appealed:   the first judgment decides, even if it is cut later
source:        the court's own published judgment; backup, two news agencies
closes:        2027-12-31 23:59 UTC
as_of:         2026-12-31 09:00 UTC
```

The last line matters more than it looks. `as_of` is the moment the forecast is made, and every search in the next chapter must refuse anything newer.

The `source` line has a job too. Several strong bots start by opening the page that will settle the question. GreeneiBot2, which won Metaculus's spring 2026 bot tournament, [takes a screenshot of it](https://www.metaculus.com/notebooks/43497/) and has a model read the picture. That helps with dashboards, which a text scraper often can't read.

### Breaking it into sub-questions

Once the question is clear, you look for the few smaller questions that decide it. This is what Bill Flack did with the polonium. For the Apple case: is there a case that could end in time, would this court go that high, and would a settlement come first?

Sometimes the pieces fit together with a formula. These are the ones published systems use:

| Pattern | Formula | Example |
|---|---|---|
| Every step must happen | P = P(A) × P(B if A) | laertes on the pool: 0.60 × 0.40 = 0.24 |
| Several routes that don't overlap and cover every case | P = sum of P(route) × P(yes if that route) | Win by verdict, or by settlement |
| Something that happens at a steady rate | P = 1 − e^(−k × t / n), for k events in the last n days and t days left | 3 in the last 365 days, 60 days left: 39% |
| A price ending above K | See the worked example below | Amazon above $265 |

In the first row, the second number has to be the chance of B *given that A happened*. People, and models, often use the plain chance of B and get a wrong product.

For the Apple case, say there is a 60% chance that a case is decided in time, a 50% chance that Apple then loses it, and a 40% chance that the fine is above $500M if it does. That is 0.6 × 0.5 × 0.4 = 12%. (Invented numbers again.) The sum isn't the point. It shows you which step you know least about, and that is where to spend your research.

Does splitting work for machines? A little. FutureSearch, a company that sells AI forecasts, [tested it on 500 questions](https://arxiv.org/abs/2601.22444). One model researched and forecast three to five sub-questions, and a second read the results and made one final judgement, with no formula. The Brier score moved from 0.141 to 0.132.

The gain fell just short of the usual test for significance, and the sub-question research ran two days later than the rest, which may have helped it. Bridgewater's system has no sub-questions at all.

### Starting from the base rate

The base rate is your answer before you know anything special about this case. If one in ten similar cases ends in a huge fine, start at 10% and make the news argue you away from it. The usual mistake is the other way round: you read a dramatic article, start at 60%, and never come back.

The hard part is choosing what counts as "similar". All lawsuits against Apple? All cases against big technology firms? All cases before this judge? Each gives a different number. I don't know of a rule that settles this, and I found no published system that does it automatically for any question. They do one of four things:

1. **Ask for it in the prompt.** Cheap, and the evidence for it is weak. A study with Tetlock among its authors tried [38 prompts](https://arxiv.org/abs/2506.01578). In the main analysis none helped and two hurt, including telling the model to "reason like a Bayesian", meaning to update its odds step by step. A simpler second analysis found small gains for three, one of which asks for the base rate first.
2. **Make it a separate stage.** [Panshul42](https://github.com/Panshul42/Forecasting_Bot_Q2), which won Metaculus's second-quarter 2025 tournament, makes five calls that see only history, then five that see only current news plus a note from the first stage.
3. **Compute it.** For a data series, count how often it happened before. [BLF](https://arxiv.org/abs/2604.18576), a one-person system you will meet in chapter 10, uses (hits + 1) / (tries + 2) over the same weeks in past years. If something happened in 3 of 10 past Decembers, that is 4/12 = 33%. The extra 1 and 2 stop it from ever saying 0% or 100%.
4. **Let it be learned.** A model that Mantic trained went from using a base rate in 37% of forecasts to 92%, without being told to (chapter 14).

### A worked example: compute first, adjust second

[AuditForecast](https://arxiv.org/abs/2609.05905), from Penn State, is the clearest published case of option 3. It starts from a formula wherever one fits, and lets the news move the number only through <dfn>odds multipliers</dfn>.

Odds are another way of writing a probability: odds = p / (1 − p), so 20% is 0.25, or "one to four". They are handy because evidence multiplies them.

{% include fc101/odds-update.html %}

The paper's own example asks whether Amazon's share price will end above $265.

- **Start.** The price is 261.71. How far shares usually move over that time, from option prices, is 0.0251, about 2.5%. The gap to 265 is ln(265 / 261.71) / 0.0251 = 0.498 of those usual moves. On a bell curve, 30.9% lies beyond that point. So p = 0.309, and the odds are 0.448.
- **Adjust.** The model finds three pieces of news and gives them multipliers of 0.85, 0.45 and 1.20. Below 1 means less likely.
- **Finish.** 0.448 × 0.85 × 0.45 × 1.20 = 0.206. Back to a probability: 0.206 / 1.206 = 17%.
- **Outcome.** It didn't end above 265.

Before a multiplier is allowed in, the system checks two things. Is this news already in the starting number? And does it share a cause with another factor, so that it would be counted twice?

How well does it do? Run live on 831 questions, its best model beat the prices on two prediction markets. Its two other models beat Polymarket and lost to Kalshi. I found no significance test in the paper.

Most of the work was done by the formula. On 369 questions about whether a price would pass some level, the starting number alone scored 0.0980 and the full system 0.0938. That is good news for anyone who can write down a formula. It says less about questions where there isn't one, like the Apple case.

**Key idea.** Write the question so that strangers would agree on the answer. Then compute the starting number if you can, and let the news move it.
{: .fc-key}

## 7. Finding the evidence {#finding-evidence}

Finding the evidence means searching for news, data and past cases and putting them in front of the model before it forecasts. The technical word is <dfn>retrieval</dfn>. It is one of the three parts of a forecasting system that several teams have shown to help, and this chapter covers boxes 4 to 6, plus the scheduler.

A language model's knowledge stops at the date its training ended. Ask it about a court case and it may not know that the judge was replaced last month. No amount of clever reasoning fixes that.

### The research loop

For the Apple question, three searches do most of the work:

1. *Which cases are open, and when is each one due?* This can settle the question alone. If nothing can finish before the deadline, you are nearly done.
2. *What did similar cases end in?* This gives the base rate.
3. *What has happened in the last month?* Hearings, settlement talks, a new filing.

A fourth search for opinion pieces about Apple would mostly add noise.

Early systems ran a fixed list like this once. Newer ones let the model decide what to look up next, based on what it just read. It finds the case, sees the judge's name, looks up that judge's past fines, and carries on until it stops learning. This is what people mean by a <dfn>research agent</dfn>.

{% include fc101/research-loop.html %}

One turn of the loop, box by box:

1. **Query.** A plain search string, written by the model.
2. **Search.** One or more search services. Two or three is common, because they return different things.
3. **Date gate.** Drop anything published after `as_of`. On a live question there is nothing to drop. On an old one it is essential, and a date filter alone still lets answers through (chapter 12).
4. **Filter.** A cheap model scores each page for relevance. The [2024 Berkeley system](https://arxiv.org/abs/2402.18563) read the title and first 250 words, scored them 1 to 6 and kept 4 and up. That saved about 70% of the cost.
5. **Summarise.** Squeeze each page. Berkeley kept the top 15 as summaries of up to 100 words. Panshul42 cuts pages to 8,000 characters first.
6. **Update the brief.** Write down what is known, for and against, and what is still missing. If something important is missing, go back to 1.

### What the brief looks like

You can keep every page the agent read in one long prompt, or make it rewrite a short summary of what it believes at each step. BLF does the second, alongside the full history. After every search the model has to output something like this (my example, its fields):

```
{ "probability": 0.12,
  "confidence": "low",
  "for":     ["two open cases; one asks for $2bn"],
  "against": ["the judge's largest past fine is $90M"],
  "unknown": ["is a ruling possible before December 2027?"],
  "next":    "search: trial date, second case" }
```

This is called a <dfn>belief state</dfn>. In BLF's own tests it was worth 3.0 points of Brier Index with Gemini 3.1 Pro and nothing with GPT-5.4. Elsewhere the record is mixed too: a notebook helped a team in Shanghai, and two studies from one American group found no significant gain. So test it on your own model before you keep it.

### How much is search worth?

- **Berkeley, 2024.** Taking search away from the basic model made its Brier score worse by 0.020, from 0.186 to 0.206. The extra training they gave the model was worth about 0.007.
- **Bridgewater, 2025.** With [no search](https://arxiv.org/abs/2511.07678) its system scored 0.1230. With a fixed list of queries, 0.1174. With the agent choosing its own, 0.1140.
- **Metaculus, autumn 2025.** The same model was run with many search tools. The best came 26th. The version with [no research at all](https://www.metaculus.com/notebooks/43361/) came 65th, one place *above* a version using a well-known search service.

So bad search can be as poor as none. It can also mislead, when [most of what is written about a topic is hype](https://arxiv.org/abs/2607.14051).

Which search service should you use? Nobody can say. Metaculus ran the same bot on different services for three seasons, and the order kept changing. In [ForecastGym](https://arxiv.org/abs/2611.23045), a test bed from Carnegie Mellon and Jilin University, changing the search tool moved scores by 0.043 and changing the model by 0.027. But one weak service caused most of that. The other three were within 0.006 of each other.

### What gets in the way

**Access.** Researchers [interviewed 15 prize-winning bot builders](https://arxiv.org/abs/2611.12834). The bottleneck they described was getting to the data: dashboards that need clicks, sites that block robots, paywalls. One had built a private database.

**Poisoned pages.** In a controlled test, [one fake article](https://arxiv.org/abs/2611.15102) reversed 74 to 82% of opposing forecasts when the model read it. (Some of that is noise: on stocks, 17% of them flipped on a clean second run anyway.) In [a second study](https://arxiv.org/abs/2609.22246), five fake articles took a small model's Brier score from 0.18 to 0.37, far worse than always saying 50%. If your forecaster reads the open web, somebody can write something for it to read.

**The past.** To test on old questions, the system must see only what existed at the time, and web pages get edited. Mantic, a London forecasting company, keeps its own dated copies, including [1.32 TB of Wikipedia's revision history](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/), so that an agent sees each page as it stood on a given day.

### Forecasting again when news arrives

A forecast is not finished when you make it. If the judge in the Apple case steps down, the number should move the same day. Box 14 decides when to run the question again: every day, or when a tripwire goes off, such as a jump in a price or a burst of news. Mantic uses both.

Updating well is harder than it sounds:

- Small open models usually [moved less on new information](https://arxiv.org/abs/2509.23936) than the crowd on Metaculus did, and moved in the same direction as the crowd only 22 to 35% of the time.
- In a test on the 2026 US midterm elections, models that were shown the market price [closed only 27% of the gap](https://arxiv.org/abs/2612.17741) between their own number and the market's, on average.
- In [a replay of three months of news](https://arxiv.org/abs/2605.15188), an agent that carried its forecasts forward picked the right answer 24.8% of the time. The same model starting fresh on the last day got 31.2%. Early mistakes had stuck.

That last one suggests a cheap check for any system that updates: does it beat a fresh start today? Frequent, small updating is what the best human forecasters do well, so there is room here.

**Key idea.** Search is worth more than clever thinking about old facts. Let the model choose its next search, and make it write down what it still doesn't know.
{: .fc-key}

## 8. Turning many forecasts into one {#combining-forecasts}

You turn many forecasts into one by asking for a probability several times and averaging the answers. It sounds too simple, and it is hard to beat. A group of forecasts combined this way is called an <dfn>ensemble</dfn>. This chapter covers boxes 7 to 9.

### Asking for one forecast

Most published prompts share one skeleton. In my words:

1. Restate the question, and how much time is left.
2. Say what happens if nothing changes.
3. Give the reasons for No, each with a strength. Then the reasons for Yes.
4. Weigh them, and write a first number.
5. Check it: is it sensible against the base rate? Am I too sure?
6. Print the final probability on a line of its own.

You can read the real ones in the [Berkeley](https://github.com/dannyallover/llm_forecasting) and [Metaculus](https://github.com/Metaculus/metac-bot-template) code.

Polishing the prompt matters less as models improve. FutureSearch's long, careful prompt gave Claude Opus 4.6 [nothing at all](https://arxiv.org/abs/2604.26106), and took Gemini 3.1 Pro from 0.141 to 0.129.

### Averaging

Ask the same model the Apple question five times and you get five answers: 14, 18, 22, 16 and 20%. Each run weighed the evidence a little differently. Some of that spread is just noise. Average the five and part of the noise cancels, leaving 18%. This is the same idea as in chapter 3, where the best algorithm was a weighted average of volunteers with a correction on top.

There are several ways to average. The last column is my arithmetic on 5, 12, 14, 15, 18 and 40%, a set with one wild answer:

| Method | How it works | Result |
|---|---|---|
| Mean | Add them up, divide by how many | 17.3% |
| Median | Take the middle | 14.5% |
| Trimmed mean, Berkeley's version | Halve the weight of the answer furthest from the median (each of them, if tied) and give the rest a little more | 15.1% |
| Mean of log-odds | Turn each p into ln(p / (1 − p)), average those, turn back | 15.0% |

On the five Apple runs, which have no wild answer, all of them land within a quarter of a point of 18%.

So which is best? It hardly matters. Berkeley's four averages came within 0.001 of each other on the Brier score, and Bridgewater's three within 0.0004. The template bot uses the median, Bridgewater and xAI the mean.

How many runs? Published systems use 5 to 10. Bridgewater's ten took the score from 0.1182 to 0.1140, and most of that arrived by the fifth.

### Mixing models

Different models can help more than repeated runs, because they make different mistakes. If one is too gloomy about courts and another too cheerful, the average lands nearer the middle.

Mantic [tried 101 ways of splitting five forecasts](https://arxiv.org/abs/2606.29661) among five models. GPT-5 and Gemini 3 Pro, both strong, added little to each other because they mostly agreed. Grok 4 was weaker alone and was the hardest to replace. (That was 113 questions, and the authors call the sizes indicative.)

There is a limit. The errors of models from OpenAI, Anthropic and Google are [still strongly related](https://arxiv.org/abs/2605.00844), with a correlation of about 0.77, where 1 would mean they all miss in the same direction by the same proportion. On trivia questions, ten copies of one small model were worth about [1.4 independent ones](https://arxiv.org/abs/2606.26583), and ten drawn from different models about 2.2.

Adding everybody doesn't work either. In Metaculus's summer 2026 tournament the best eight bots together scored 0.89 points above the professionals, too close to call. All 274 together scored 12 points below.

The worst misses come from somewhere else. The maker of [nostreambot](https://github.com/No-Stream/nostreambot-metaculus-bot), a strong open-source bot, found that they happen when all the models read the same flawed brief and agree. Averaging can't fix that. One of the three now does its own research.

### Supervisor, critic, reconciler

These three boxes sound alike, and each is a second reader that sees the first answers. They do different jobs.

{% include fc101/second-readers.html %}

| Box | Reads | Does | Result |
|---|---|---|---|
| Supervisor ([Bridgewater](https://arxiv.org/abs/2511.07678)) | All ten lines of reasoning | Finds where they disagree, searches again, and overrides the average only when it is highly confident | 0.1125, against 0.1140 for the plain average in a separate test |
| Critic ([laertes](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/)) | The whole conversation so far | Attacks the forecast and gives its own number; they stop when the two are close | Won two live contests; never tested with the critic removed |
| Reconciler ([Bridgewater, 2026](https://arxiv.org/abs/2611.17735)) | Numbers and reasoning for about seven linked questions | A small trained model restates each number | 9.3% better than one run; plain averaging of ten runs got 6.6% |

None of the three is proven. The supervisor's gain is small, and a similar design did worse than a plain average in another author's first test. The reconciler's lead over plain averaging isn't statistically significant. Among 42 bots Metaculus surveyed in 2026, having the bot criticise itself had [no link to its score](https://www.metaculus.com/notebooks/45382/).

laertes has one trick worth copying. Each round, the critic is told it has just arrived, so it has no earlier position to defend.

What about a debate between equals? In [one study](https://arxiv.org/abs/2512.22625), it seemed to help in one of four set-ups, where different models shared the same information. (The test didn't allow for having tried four.) Among copies of a single model it showed no clear gain.

Two papers from 2026 point the same way. In [one](https://arxiv.org/abs/2609.22497), discussion between different models beat plain averaging in four tasks, one of them sports forecasting, and groups of clones gained nothing. In [the other](https://arxiv.org/abs/2607.01661), giving each agent *different* evidence instead of the same took the Brier score from 0.182 to 0.165 on 250 questions. So a debate needs somebody who knows something the others don't. Copies tend to agree with themselves.

**Key idea.** Five to ten runs, a second model family, and a plain average. Make anything fancier prove itself against that.
{: .fc-key}

## 9. Correcting the final number {#correcting-the-number}

Correcting the final number means finding out how a system usually misses and shifting its answers to match. If its 80% forecasts come true 88% of the time, its next 80% should be raised. The usual tool is a two-number formula called <dfn>Platt scaling</dfn>. This chapter covers boxes 10 to 12.

### The formula

Models are often badly calibrated, in either direction. Start with the timid ones, which huddle around 50%. The fix is to push each number outwards by a set amount. To do that without ever passing 0 or 100%, you work in <dfn>log-odds</dfn>, which stretch the ends of the scale out to infinity:

```
log-odds:   L  = ln( p / (1 - p) )
stretch:    L' = a × L + b
back:       p' = 1 / (1 + e^(-L'))
```

With `b` at 0, `a` above 1 pushes away from 50%. This is also called <dfn>extremizing</dfn>. `a` below 1 pulls towards 50%, for a system that is too sure of itself. `b` shifts everything one way, for a system that says yes too often. (Some statisticians [stretch away from the base rate](https://doi.org/10.1287/opre.2021.2176) instead of from 50%, and find that the right move is often *towards* it.)

{% include fc101/platt-curve.html %}

Here is what two settings do, with b at 0 (my arithmetic):

| The system said | a = 1.14, a gentle push | a = √3 (about 1.73), a hard push |
|---|---|---|
| 18% | 15.1% | 6.7% |
| 70% | 72.4% | 81.3% |
| 90% | 92.4% | 97.8% |

The 15.1% in the top row is our Apple forecast, which went from 18% to 15%.

### Where a and b come from

From the system's own past. Take its resolved forecasts, split them by date, and choose the a and b that would have given the best score on the older part. Then check on the newer part. In Python:

```python
import numpy as np
from scipy.optimize import minimize

def logit(p): return np.log(p / (1 - p))
def fix(p, a, b): return 1 / (1 + np.exp(-(a * logit(p) + b)))

# p_old: past forecasts (none exactly 0 or 1); y_old: 1 if it happened, else 0
def loss(ab): return np.mean((fix(p_old, *ab) - y_old) ** 2)
a, b = minimize(loss, [1, 0], method="Nelder-Mead").x
```

Metaculus [did this](https://www.metaculus.com/notebooks/43356/) for bots with more than 500 forecasts from 2025, fitting on the first 70% of the record and testing on the rest. The average Brier score fell from 0.184 to 0.168. That is a large gain for a few lines of code.

### The same number helped, then hurt

Bridgewater didn't fit its constant. It took a = √3, about 1.73, from an earlier theory paper, and [in 2025 it worked](https://arxiv.org/abs/2511.07678): 0.1140 fell to 0.1076.

A year later the same lab tried the same √3 on a newer model. Scores got [1.7% worse](https://arxiv.org/abs/2611.17735). The correction belongs to one model in one pipeline, so fit it again whenever you change either.

It can also go stale by itself. [One study](https://arxiv.org/abs/2612.37000) accepted a correction only if it still worked on later events. For the nine language models it tried, none did.

Don't assume the direction either. All five models in [a test on 300 Kalshi questions](https://arxiv.org/abs/2512.16030) were too sure of themselves, not too timid. In summer 2024, [Metaculus's bots](https://www.metaculus.com/notebooks/28784/) needed a shift *down*: when they said 29%, it happened 12% of the time.

In ForecastBench's 2024 files, one model was too high through most of the middle: when it said about 43%, it happened 16% of the time. (My calculation from [the published data](https://www.forecastbench.org/datasets/), and only 31 forecasts.) Stretching would lower a 43%, but it would also raise a 60% that was already too high. A model that is too high everywhere needs the shift, `b`.

### What each step added

Bridgewater published [the score after each step](https://arxiv.org/abs/2511.07678) of its 2025 system. In the chart, follow the two branches that leave the average of ten runs. They are alternatives, not a ladder.

{% include fc101/what-each-step-adds.html %}

One run scored 0.1182. The mean of ten runs scored 0.1140. Correcting the calibration of that mean gave 0.1076, for almost no computing. The version with a supervisor scored 0.1125, but it comes from a separate test with a slightly different starting point, so read that branch loosely. All of this is Bridgewater's own test of its own system.

### Making the answers agree

Suppose you forecast a 12% chance of a fine by June and 9% by December. Something is wrong, because every fine by June is also a fine by December. Three rules catch most of these:

- P(yes) + P(no) = 1.
- The options of one question add up to 1.
- "By June" can't be likelier than "by December".

The simplest fix is to ask linked questions together, in one prompt. The winner of [Metaculus's fourth-quarter 2024 tournament](https://www.metaculus.com/notebooks/35291/) did that, and its maker thinks it mattered most. FutureSearch runs [a last pass over related forecasts](https://futuresearch.ai/worldview-consistency/) and repairs combinations that don't make sense. That helped all nine agents it tried, by 0.0003 to 0.0031, and the gain was significant for four.

Bridgewater's 2026 paper found no accuracy gain it could measure from the rules themselves. So do it to avoid looking foolish, and expect little more.

### Guardrails

The last box is dull, and it saves the most embarrassment.

- **Clip the ends.** Most systems refuse to go below 1 or 2%, or above 98 or 99%. Clipping harder costs points: nostreambot's maker worked out that limits of 5 and 95% would have cost 52 points over 408 questions.
- **Check the units.** One mix-up of units cost the same bot 80 points.
- **Shout when something breaks.** One bot ran out of credit and quietly submitted 50%. Ten missed questions cost nostreambot about 150 points.

**Key idea.** Fit the correction on your own system's past, refit it when the model changes, and never copy somebody else's constant.
{: .fc-key}

## 10. How do the real systems differ? {#real-systems}

The real systems share the same boxes and differ in four things: who decides what to search, how many forecasts they make, whether anyone argues, and whether the model was trained to forecast. Here are the ones that have published enough to draw.

| System | Who runs the search | Forecasts | Combined by | Corrected | Trained to forecast? |
|---|---|---|---|---|---|
| Template bot, 2026 | One fixed call | 5 | Median | No | No |
| Berkeley, 2024 | Fixed list, one pass | 6 | Trimmed mean | No | Yes, on good examples |
| Bridgewater, 2025 | Each agent | 10, plus a supervisor | Mean, or the supervisor | Yes, a = √3 | No |
| Panshul42, 2025 | Fixed list, plus an agent | 5 | Weighted mean | No | No |
| BLF, 2026 | The agent | 5 | Mean | Optional | No |
| AuditForecast, 2026 | The agent | 1 | Not needed | No | No |
| laertes, 2026 | Forecaster and critic | 2 debates | Not published | Not published | No |
| FutureSearch, 2026 | Each agent | Several | Mean | Yes, not published | No |
| Mantic, March 2026 | Separate agents | Several models | Weighted mean | Clipped to 5 to 95% | Yes, the last step |
| Mantic, November 2026 | The agent | 1 described | None described | None described | Yes, all of it |

Most of this comes from the makers. Where a cell says "not published", I looked and it isn't there.

### Berkeley, 2024: the ancestor

{% include fc101/system-berkeley.html %}

[This one](https://arxiv.org/abs/2402.18563), by Danny Halawi and three colleagues, set the pattern. GPT-4 writes 12 search queries. Two news services return articles from before the date. A cheaper model scores each one, keeps the relevant ones and summarises them. The best 15 summaries go to two forecasters, the ordinary GPT-4 and a version trained on good past forecasts, three times each. A trimmed mean of the six is the answer.

There is no loop anywhere. It searches once and never looks back.

### Bridgewater, 2025: many agents and a supervisor

{% include fc101/system-aia.html %}

[The AIA Forecaster](https://arxiv.org/abs/2511.07678) replaces the fixed list with ten copies of an agent, each searching on its own until it decides to stop. A supervisor reads all ten, looks up what they disagree about, and either overrides the average or leaves it alone. Then comes the √3 correction from the last chapter.

### laertes, 2026: a forecaster and a critic

{% include fc101/system-laertes.html %}

[laertes](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/) is the work of one hobbyist, and it won both the bot tournament and the open cup in summer 2026. A forecaster reads the news and commits to a number. A critic attacks it. They go back and forth, both allowed to search, until their numbers are close or five rounds have passed. The whole debate runs twice and the two results are combined.

That is 10 to 20 model calls. Its only tool is web search. The maker hasn't published how close is close enough, or how the two runs are combined.

### FutureSearch, 2026: forecasts that look at each other

{% include fc101/system-futuresearch.html %}

[FutureSearch](https://arxiv.org/abs/2604.26106) runs several agents, averages them, and corrects the average from its past record. What sets it apart is that it also forecasts related questions, asks the same question with a longer deadline, and checks the written reasoning for bias. The commercial product adds the final pass from the last chapter, which compares the result with earlier related forecasts.

The company names these steps but not their order, and it hasn't published the correction or how much each step adds.

### Mantic, March and November 2026: from a pipeline to one trained agent

{% include fc101/system-mantic.html %}

This is the biggest change of design in the field this year. In [March](https://thinkingmachines.ai/news/training-llms-to-predict-world-events/), Mantic's system had two halves. Research agents wrote a brief, and then a trained model read it and predicted *when* the event would happen, as a spread of dates. Reading that spread at the deadline gives the probability.

By [November](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/) there were no fixed steps left. One small trained model gets the question, a search tool over Mantic's dated archives, and a place to run code. It decides what to do. The strategy that the other systems write into their scaffold is something this one learned. The next chapter is about how.

### The others in the table

- **Panshul42** separates history from news, as we saw in chapter 6, and swaps notes between two of its models. It is open source.
- **BLF** rewrites its belief at every step, up to ten steps, and averages five runs.
- **AuditForecast** starts from a formula and multiplies.

**Key idea.** Two designs lead: strong general models in a careful scaffold, and smaller models trained to do the whole job. Everything else is a variation.
{: .fc-key}

## 11. Can you train a model to forecast? {#training-a-forecaster}

Yes. You can train a language model to forecast by giving it questions whose answers are already known, letting it forecast, and rewarding it when its probabilities score well. It brings small, cheap models up a long way. It has not been shown to lift the best systems.

### The outcome is the label

To teach a model to recognise cats, you need people to label pictures. Forecasting has labels for free, because the future supplies them. Every question that has resolved comes with its answer.

There are two ways to use them. One is **copying**: collect forecasts that did well and train the model to imitate them. Berkeley did this in 2024 and gained about 0.007. The other, which most of the recent work uses, is <dfn>reinforcement learning</dfn>, or RL: the model tries something, gets a reward, and shifts towards whatever earned more.

### The training loop

{% include fc101/training-loop.html %}

The picture combines good practice from several labs. In words:

1. **Write questions.** A model reads dated news and writes questions whose answers came later. Or take resolved ones from markets.
2. **Filter them.** Drop the unclear, the trivial and the duplicates.
3. **Find the answers.** A *separate* model, which is allowed to see later news, resolves each question. Drop any it isn't sure of.
4. **Remove leaks,** then split by date. Train on earlier events and test on later ones.
5. **Roll out.** The model answers the same question 4 to 32 times. Each full attempt is a <dfn>rollout</dfn>.
6. **Reward** each one with a scoring rule.
7. **Compare within the group.** Attempts that beat the group's average are made more likely, the rest less.
8. **Check** on later, unseen questions every few steps, and keep the best version.

Then repeat thousands of times. In step 4, "remove leaks" is about the *training* questions. A German team, [OpenForecaster](https://arxiv.org/abs/2512.25070), found the answer sitting inside over 40% of the questions its model had written. When they skipped the repair, training made the model worse.

### What the reward looks like

With p the forecast, and y = 1 if it happened, 0 if not:

```
Brier reward:   r = -(p - y)²
log reward:     r = ln(p) if it happened, ln(1 - p) if not
```

The two differ at the ends. A confident miss costs 1 under Brier and has no limit under log, so p is kept away from exactly 0 and 1. Both are <dfn>proper</dfn>: on average, the best strategy is to say what you believe.

Which is better? Lightning Rod Labs, a small US company, [tried five rules](https://arxiv.org/abs/2608.28482) on the same model and data. Over three runs, Brier and log ended 0.001 apart, and which one was ahead changed between tests. It isn't the choice that matters.

### One outcome is a noisy teacher

Suppose the true chance of something is 70%. An honest model says 70%. An overconfident one says 90%.

Seven times in ten it happens, and on that question the overconfident model scores *better*: 0.01 against 0.09. Only over many questions does honesty win, with an average of 0.21 against 0.25. So on any single question, the outcome rewards the worse forecaster 70% of the time.

{% include fc101/noisy-teacher.html %}

The usual training method makes this worse. It is called GRPO, and after subtracting the group's average reward it *divides* by how spread out the group's rewards are. Here is what that does with a group of just two, one attempt at 70% and one at 90% (my arithmetic):

| | It happens (70%) | It doesn't (30%) | On average, the 90% answer gets |
|---|---|---|---|
| Subtract the average only | +0.04 | −0.16 | −0.02: discouraged |
| Subtract, then divide by the spread | +1 | −1 | +0.4: encouraged |

Dividing turns a small win and a big loss into the same size. The model learns that confidence is nearly free. In [controlled tests](https://arxiv.org/abs/2508.11800) the gap between stated and actual frequency was 0.29 with the division and 0.04 without it.

The fix is one line of code: subtract the average and stop there. Lightning Rod found it out the hard way. Standard GRPO pushed [39% of its forecasts to the extremes](https://arxiv.org/abs/2505.17989), many of them to exactly 0 or 1. Without the division it was 8%.

There are other ways to get a steadier teacher:

- **Ask about the same event on several dates.** [AlphaBet](https://arxiv.org/abs/2610.22684), from Georgia Tech and Amazon, turned 1,028 events into 3,965 training tasks that way.
- **Score against a reference as well.** Mantic mixes the outcome with the forecast of a group of strong models: r = λ × (score on what happened) + (1 − λ) × (average score if the reference were right). It is less noisy, and it pulls the model towards the reference's mistakes. They haven't said what λ is.
- **Grade the work and ignore the result.** [DeepForecaster](https://arxiv.org/abs/2611.27286), from Shanghai, has a judge score the search and the reasoning without telling it what happened.
- **Use the market price as the label,** as [an Oxford thesis](https://arxiv.org/abs/2606.15917) did. Then the best you can hope for is to match the market.

### What training adds

**It lifts small models.** Lightning Rod trained a 14-billion-parameter open model on [110,000 questions](https://arxiv.org/abs/2505.17989). Its Brier score improved from 0.215 to 0.190, taking the average of seven runs. The same method on 10,000 questions, with single runs, gave 0.199. The market price on those questions scored 0.151, so it was better and still behind.

**It can match mid-priced frontier models.** In March 2026 Mantic, working with Thinking Machines and on its training service, trained a larger open model, gpt-oss-120b, on [about 10,000 questions](https://thinkingmachines.ai/news/training-llms-to-predict-world-events/). On a Metaculus scale where higher is better, it went from 38.6 to 45.8. That was level with the best <dfn>frontier models</dfn> (the strongest general ones) of the time, on 113 old questions from 2025.

**It doesn't replace research.** In the same test, the trained model without Mantic's research and tools never caught up with the *untrained* one that had them. If you can do only one thing, build the research.

**The strongest argument is cost.** In November 2026 [Mantic's trained small model](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/) did about as well as Claude Fable 5.2 on a medium setting, at a fifteenth of the cost per forecast, on 200 questions. The comparison matters: against another cheap model, GPT-6.1 Terra, the saving is only about a third, and the best frontier setting on the same chart scored 5.5 points higher.

All these results are the makers' own, and Thinking Machines is [an investor in Mantic](https://blog.mantic.com/p/mantic-raises-25mn-to-scale-superhuman). I found no training result that a neutral party has repeated.

### Does it learn to forecast, or only to say better numbers?

Remember the two parts of a good score from chapter 2: telling events apart, and putting the right number on them. Training could improve either. If it only fixes the numbers, the two-number formula from chapter 9 would do the same job for free.

The Georgia Tech and Amazon group checked this in [Forecast-Dojo](https://arxiv.org/abs/2609.28876). They trained a small model by copying, and its score went from 0.924 to 0.749 (on the 0 to 2 scale). Then they took the *untrained* model and simply shrank its numbers towards an even split. That scored 0.752. (They picked the shrinkage on the test questions, so it is the best case for the simple trick.)

Accuracy still rose, from 34.8% to 42.8%, so the model learned something real too. AlphaBet shows it more clearly. Handed the same evidence, the trained model read it better than the untrained one, and that was worth several times more than its better searching.

So when somebody reports a training gain, ask: compared with the untrained model *after* a simple correction?

There are two more traps:

- **The gain may stay at home.** Foundation Labs [read the probability from inside a model](https://arxiv.org/abs/2612.19335) instead of asking it to write one. On questions from the same source as the training data that was much better, 0.135 against 0.198. On Polymarket questions it was worse, 0.211 against 0.189, and no better than always giving the base rate.
- **The gain may be the price.** [One trained model](https://arxiv.org/abs/2612.33534) matched Polymarket on 318 markets, 0.127 to 0.127. On another 1,024 markets, with the recent prices removed from the prompt, the trained models scored 0.241 to 0.293. Always giving the base rate scored 0.210.

### Why good questions run out

You would think there are plenty of resolved questions. Mantic started from 848,000 numerical ones that resolved in 2026 and, by its own filters, was left with [about 3,900](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/). So it had a model write 45,000 new ones instead. Chapter 22 shows where the rest went.

How many do you need? Nobody agrees:

| Who | Training questions | Tries at each | Searches while training? | Computing |
|---|---|---|---|---|
| OpenForecaster | About 52,000 | 8 | No | About 1,000 GPU-hours |
| Mantic, March | About 10,000 | 8 | No | Not published |
| Lightning Rod, September | 7,076 | 8 | No | Not published |
| AlphaBet | 3,965 | 16 | Yes | 136 GPUs for about 62 hours |
| DeepForecaster | 1,646 copied, then 680 | 4 | Yes | 64 GPUs |
| Thinking Machines' teaching recipe | Up to 1,024 | 32 | No | Not published |

The last row is the one to try. It is [a complete example](https://github.com/thinking-machines-lab/tinker-cookbook/tree/main/tinker_cookbook/recipes/forecasting) with the data, the reward and the training code, on a paid service. Its authors report one run per model, with one model going from a Brier score of 0.200 to 0.171.

**Key idea.** The future labels the data for free, but one outcome teaches badly. Reward with a proper score, subtract the average, and don't divide.
{: .fc-key}

## 12. How do you test a forecaster fairly? {#testing-a-forecaster}

You test a forecaster fairly by asking it about things that haven't happened yet, and scoring it when they do. Every quicker method has a way of leaking the answer, and several famous claims fell over because of it.

### Backtests

A <dfn>backtest</dfn> runs a system on old questions and pretends it doesn't know what happened. It is popular because it is fast. You can test 1,000 questions tonight and not wait six months.

The trouble is that you have to hide the future from a machine that may already have read about it. This hiding fails more often than people expect, and each failure is called <dfn>leakage</dfn>.

### How the answer leaks

Imagine testing the question "Will this minister resign by the end of June?" with a search tool told to return only pages from before 1 June. One result is an article first published in May.

Its page was updated in July, and there is a new line at the top: "The minister has since resigned." The date filter let it through. (An invented example, but that is the kind of thing that happens.)

The picture shows the slip on a timeline. Then look at the squares: each one is one question in a hundred.

{% include fc101/backtest-leak.html %}

In [one audit](https://arxiv.org/abs/2602.00758) of 393 questions, using Google's own date filter, the search results revealed the answer on 41% of them. With DuckDuckGo's filter it was 55%. On 93 questions picked because they leaked, a model given the leaky pages scored 0.108. Without them it scored 0.242, about as good as always saying 50%.

There are other leaks:

- **The model already knows.** Its training may have included the outcome. Telling it to pretend it is an earlier date [closes only about half the gap](https://arxiv.org/abs/2601.13717).
- **The question gives it away.** A backtest holds only questions that are already settled. If "Will this happen before 2036?" is in it, the answer must be yes, because a no would still be open. At least 3.8% of the questions in the Berkeley set and 10% of another [gave away the answer](https://arxiv.org/abs/2506.00723) in this way.
- **Copying.** If the system can see a market price or a crowd forecast, it may just be repeating it.

The best-known casualty came in September 2024, when the Center for AI Safety announced that [language models were superhuman forecasters](https://safe.ai/blog/forecasting). The lead was 0.0934 against the crowd's 0.0952. Before a calibration step the system was behind, at 0.0999, and the report mentions no separate questions for fitting that step. It was also a backtest, on 177 questions. [FutureSearch objected](https://www.lesswrong.com/posts/uGkRcHqatmPkvpGLq/) that later information had got into the search results. (It sells forecasting, and said so.)

### How to close the leaks

From weakest to strongest:

| Method | What is known about it |
|---|---|
| Tell the model to pretend it is earlier | Closes about half the gap |
| Use the search engine's date filter | The answer was still visible on 41% of questions with Google's filter, and on 43 to 92% with [three other services](https://arxiv.org/abs/2611.23045) |
| Date filter, plus a second model that looks for leaks | Bridgewater estimates that 1.65% of its results still leaked |
| Search a frozen copy of the web | What FutureSearch, Mantic and AlphaBet do. It depends on the copy being honest |
| Ask before it happens | No leak. Slow, and you get few questions |

### The whole test, drawn

{% include fc101/evaluation-harness.html %}

Whichever lane you take, the second half is the same: score each question, allow for how hard it was, and compare everybody **on the same questions**. A useful report puts five others next to the system: always saying 50%, the base rate, the plain model with one prompt, the crowd, and the market price *at the same minute*.

Then the error bars. Questions about the same event rise and fall together, so 50 questions about one election are closer to one test than to 50. Resample whole events, not single questions.

### How many questions do you need?

More than you would like. FutureSearch reckons that with 1,417 questions it can [detect a difference of about 0.004](https://arxiv.org/abs/2604.26106) in Brier score. Most of the improvements in this part of the page are about that size. With 100 questions you can tell a good system from a poor one, and not much else.

That is why teams use both lanes: a big backtest to choose between versions, and a live tournament to find out whether they fooled themselves.

### Live benchmarks

A <dfn>benchmark</dfn> is a shared set of questions used to rank systems. A live one asks only about the future, so the answer cannot leak. [ForecastBench](https://arxiv.org/abs/2409.19839) works this way, and so do the Metaculus tournaments. You enter, you wait, you get a score.

ForecastBench's scoring is worth knowing, because its numbers are quoted everywhere. This is [what its code does](https://github.com/forecastingresearch/forecastbench):

```
1. penalty     = (forecast - outcome)²       for each question
2. adjusted    = penalty - difficulty        so easy questions don't flatter
     data questions:   difficulty is estimated from how recent plain models did
     market questions: difficulty is the market price's own penalty
3. score       = average of the two halves, data and market
4. shift       so that always saying 50% gets 0.25
5. Brier Index = 100 × (1 - √score)
```

Two details matter later. If a market question hasn't been settled yet, it is scored against the *current price*. And the difficulty numbers are estimated again as other models' results come in, so an old score can move without anybody forecasting anything.

Live tests have weaknesses too. They are slow and small: a season might have about 100 questions, and with that few the luck doesn't wash out. In 2024, the median of 12 models scored [0.20 against 0.19 for 925 people](https://arxiv.org/abs/2402.19379) on 31 questions. The test found no clear difference. With 31 questions, it would have been hard to find one.

When somebody shows you an accuracy number, ask four things:

1. Was it live or a backtest?
2. How many questions?
3. Could the system see a market price?
4. Who did the scoring?

**Key idea.** If the answer already existed when the test was run, assume it leaked until somebody shows you it didn't.
{: .fc-key}

## 13. What does it cost, and what code can you read? {#cost-and-code}

Running one AI forecast costs somewhere between less than a cent and about $5, and there is enough open code to build a decent system without starting from nothing.

### Cost per forecast

| System | Cost per question | Time | Where the number comes from |
|---|---|---|---|
| [Simple template bot](https://abstraction.substack.com/p/deploying-a-forecasting-bot) | $0.004 to $0.11 | | Measured by its maker |
| [Small trained model](https://arxiv.org/abs/2610.01955) | About $0.01 | | Its authors; model tokens only |
| [Mantic's trained model](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/) | $0.17 to $0.32 | | Its own chart |
| [One FutureSearch agent](https://arxiv.org/abs/2604.26106) | $0.14 to $0.55 | 5 to 6 minutes | Measured by FutureSearch |
| [BLF](https://arxiv.org/abs/2604.18576), five runs | About $0.63 | 1 to 8 minutes a run | My division: $250 over 400 questions |
| [Prize-winning bots, autumn 2025](https://www.metaculus.com/notebooks/43337/) | About $0.90 | | Median in a Metaculus survey |
| [FutureSearch's best system](https://arxiv.org/abs/2604.26106) | $1.68 | | Measured by FutureSearch |
| [nostreambot](https://github.com/No-Stream/nostreambot-metaculus-bot) | About $2.60 | | Its maker |
| [laertes](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/), the cup winner | $3 to $5 | | Its maker's estimate |
| [One superforecaster](https://arxiv.org/abs/2409.19839) | About $50 | Up to nine days | My arithmetic: $1,000 for 20 questions, before bonuses |

These are not like for like, so don't divide one by the other. The AI figures leave out the maker's time, and the human figure rests on one study and buys nine days of a person's reasoning and discussion.

The test costs more than the forecast. A backtest of 1,800 questions at a dollar each is $1,800, every time you change something. FutureSearch puts one pass at [about $2,000](https://futuresearch.ai/iterating-on-a-forecaster/).

### Code to run or read

I have not run these. The notes come from reading the repositories, and all were public in December 2026.

| Repository | What you get |
|---|---|
| [metac-bot-template](https://github.com/Metaculus/metac-bot-template) | A working bot on a timer. **Start here** |
| [forecasting-tools](https://github.com/Metaculus/forecasting-tools) | Metaculus's library: search helpers, question types, benchmarking |
| [nostreambot](https://github.com/No-Stream/nostreambot-metaculus-bot) | A strong current bot, with notes on what failed |
| [Forecasting_Bot_Q2](https://github.com/Panshul42/Forecasting_Bot_Q2) | The winner of Metaculus's second-quarter 2025 tournament, prompts included |
| [llm_forecasting](https://github.com/dannyallover/llm_forecasting) | The Berkeley system. Its default settings are *not* the ones in the paper |
| [AuditForecast](https://github.com/CaoYuanpu/AuditForecast) | One file: formula, odds multipliers, audit record |
| [futuresearch-btf](https://github.com/futuresearch/futuresearch-btf) | Frozen web pages, a reference agent and scoring. A backtest at home |
| [forecastbench](https://github.com/forecastingresearch/forecastbench) | How the main benchmark picks, resolves and scores questions |
| [Tinker forecasting recipe](https://github.com/thinking-machines-lab/tinker-cookbook/tree/main/tinker_cookbook/recipes/forecasting) | A small, complete training example, on a paid service |
| [OpenForecaster](https://github.com/OpenForecaster/scaling-forecasting-training) | Question writing, search, training and testing, with open data and weights |
| [AlphaBet](https://github.com/AlphaBet-Agent/AlphaBet) | Training with search inside the loop, and the exact reward |

I found no public code for the systems of Mantic, Bridgewater, Preseen, laertes or FutureSearch. (FutureSearch's Python package only calls its paid service.)

If I had one weekend, I would run the template bot on Saturday, and on Sunday add a search loop and a log of every number it produces. The log is what lets you find out later whether any of the rest is worth building.

**Key idea.** Forecasts are cheap. Finding out whether your last change helped is the expensive part.
{: .fc-key}

<p class="fc-part">The state of the art, end of 2026</p>

## 14. What has each lab tried? {#what-labs-tried}

The labs have made four different bets: Mantic trains one agent to do everything, FutureSearch builds a better test and tunes on it, Lightning Rod turns news into training data, and Bridgewater stacks many agents and corrects them. Metaculus runs the contest that keeps them honest, and in summer 2026 a hobbyist won it.

Where a lab reports on its own system, I say "own test". Read those numbers as claims.

### Mantic: train one agent to do it all

**The bet.** The strategy itself can be learned, so stop writing it by hand.

**What they did.** In March 2026 they trained only the last step: a model that reads a finished brief and gives the odds. In November they trained the whole job. The model is Inkling 2 Small, from Thinking Machines. It searches dated archives of news, Wikipedia and economic data, and it can write and run code.

**What came out (own test).** The interesting part is how its habits changed. Nobody told the model to do any of this:

{% include fc101/mantic-behaviour.html %}

| Share of forecasts where the model... | Before training | After |
|---|---|---|
| Uses a base rate | 37% | 92% |
| Blends four or more scenarios | 28% | 89% |
| Searches ten or more times | 3% | 73% |
| Reads four or more news outlets | 2% | 58% |
| Searches in the local language | 24% | 43% |
| Starts with a plan | 0.4% | 29% |
| Builds a model in code | 5% | 19% |
| Tests that model on the past | 1% | 8% |

(From [the November post](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/). It doesn't say how the habits were labelled.)

If you compare that list with what superforecasters do in chapter 3, much of it is the same.

**Still open, by their own account.** Teaching a model about long-range questions, when the answer takes a year to arrive.

**Who did what?** Thinking Machines published both posts on its site, so people often credit it with the research. The project is Mantic's, done together with Thinking Machines, which supplied the training service and, in November, the starting model. I found no forecasting paper from Thinking Machines itself, only a teaching recipe and a few benchmark entries.

### FutureSearch: build the test first

**The bet.** You can't improve what you can't measure, so freeze the web.

**What they did.** They saved millions of web pages as they stood on given dates, so that every new version of the system faces the same questions with the same evidence. Then they [try changes one at a time](https://futuresearch.ai/iterating-on-a-forecaster/) and look at the difference question by question. They use ordinary commercial models and train nothing.

**What came out (own test).**

- Their best system scored [0.119](https://arxiv.org/abs/2604.26106). A plain average of four agents got 0.125, and one agent 0.130.
- Research and judgement are separate skills. Claude Opus 4.6 was best when it did its own searching. Given the same evidence as everyone else, [Gemini 3.1 Pro was better](https://futuresearch.ai/opus-research-gemini-judgment/).
- They read the 130 worst misses by hand. Among them: the model worked out the right sum, a turnout above the threshold in the question, and then [said 25% anyway](https://futuresearch.ai/blog/ais-underconfident/). It had not trusted itself.

**In public.** Second of 282 in the summer 2026 bot tournament. On ForecastBench, below the superforecasters.

### Lightning Rod Labs: news in, training data out

**The bet.** The news archive is an endless supply of labelled questions.

**What they did.** A model writes questions from dated articles, and a second model finds the answers in later ones. Then a small open model is trained on them. They have published four papers on the method and more on narrow topics.

**What came out (own test).**

- On generated questions a 32-billion-parameter model went from [0.243 to 0.198](https://arxiv.org/abs/2601.06336), ahead of an untrained model seven times its size at 0.226. It started out barely better than always saying 50%, so part of that is repair.
- Narrow topics work well. On supply-chain shocks, the trained model scored [0.079](https://arxiv.org/abs/2604.01298) against 0.095 for simply using the historical rate. GPT-5 scored 0.120, worse than the historical rate.
- They found the dividing problem from chapter 11 in practice, and showed that the choice of scoring rule hardly matters.

**In public.** Their 2025 model scores 63.9 on ForecastBench, and newer versions between 60.1 and 63.8. The superforecaster median is 67.3.

### Bridgewater: many agents, then a correction

**The bet.** Independent agents plus statistics will beat one clever agent.

**What they did.** The hedge fund's AI lab published [the AIA Forecaster](https://arxiv.org/abs/2511.07678) in November 2025 and tested every piece separately, which few others do. A year later came [the reconciler](https://arxiv.org/abs/2611.17735), a small model trained to read seven linked forecasts together and restate each.

**What came out (own test).** No detectable difference from superforecasters on ForecastBench questions, and behind the price in busy markets, 0.126 against 0.111. The two papers also contradict each other, to the lab's credit: the correction that helped in the first one did harm in the second.

### Metaculus and its winners

**The bet.** Run the contest in public, and the good ideas will show themselves.

The clearest thing it shows is how the balance between model and scaffold has moved. This is where the best plain bot, one model with one prompt, finished in each season:

| Season | Best plain bot | Out of |
|---|---|---|
| Q3 2024 | 4th | 55 |
| Q4 2024 | 6th | 44 |
| Q1 2025 | 1st | 45 |
| Q2 2025 | 2nd | 96 |
| Fall 2025 | 14th | 134 |
| Spring 2026 | 18th | 173 |
| Summer 2026 | 24th | 282 |

In early 2025, all the clever engineering lost to a good model with a simple prompt. Since then the engineering has started to pay. Metaculus puts a good scaffold at [about nine months of model progress](https://www.metaculus.com/notebooks/43363/).

What do the winners have in common? Less than you would hope.

- **laertes** (summer 2026) argues with itself.
- **GreeneiBot2** (spring 2026) reads the deciding page as a picture.
- **Preseen**, third in the summer, splits the question, sends out agents to primary records and has the results reconciled, according to [one of its investors](https://www.southparkcommons.com/news/preseen-why-we-invested).
- **Panshul42** (second quarter of 2025) keeps history and news apart.
- **pgodzinai** (fourth quarter of 2024) asks linked questions together.

None of them has published a test of which part made the difference.

### The training papers

Outside the companies, a run of papers has taken the training loop apart. Each result is the authors' own.

| Paper | The new idea | Result |
|---|---|---|
| [OpenForecaster](https://arxiv.org/abs/2512.25070), Max Planck, January 2026 | Train on open answers ("who will win?"), not only yes or no. A lucky guess is much less likely, so the lesson is clearer | An 8-billion model beats a much larger one on its open-answer score. On Metaculus yes/no questions it stays barely better than 50/50 |
| [Do Your Own Research](https://arxiv.org/abs/2610.01955), October 2026 | Search inside the loop, on a small budget | A model at about a cent per question matches Claude Opus 4.5 at 24 cents. Neither is better than always saying 50% on those questions |
| [AlphaBet](https://arxiv.org/abs/2610.22684), Georgia Tech and Amazon, October 2026 | Search inside the loop, several dates per event, no dividing | 0.731 to 0.626 (0 to 2 scale), level with Claude Sonnet 4.6. The crowd was still ahead |
| [DeepForecaster](https://arxiv.org/abs/2611.27286), Shanghai, November 2026 | A judge grades the work without knowing the outcome | 0.221 to 0.147 on market questions, much of it from the notebook and from copying. The market scored 0.134 |
| [FutureWorld](https://arxiv.org/abs/2604.26733), China, May 2026 | Train every day on questions that resolve tomorrow, so nothing can leak | Small models went from roughly 0.25 to 0.30 down to 0.15 to 0.20 in eight days (read off a chart) |

### The big AI labs

They are quiet. xAI's method for ForecastBench was described by the benchmark's organisers: [eight Grok forecasts](https://forecastingresearch.substack.com/p/llms-are-closing-the-gap-on-human), with its normal search and code tools, averaged. Google DeepMind has 25 entries under codenames and has published nothing about them. OpenAI put [a small forecasting test](https://deploymentsafety.openai.com/gpt-6-2-astra-sol#exploratory-evaluation-bio-probe) about 21 biology experiments into a model report in November 2026. I found no event-forecasting system from Anthropic, Meta or Microsoft.

**Key idea.** Many bets, few shared tests. The labs that take their own systems apart in public teach the rest of us the most.
{: .fc-key}

## 15. What makes a forecaster more accurate? {#what-moves-accuracy}

Three things have made forecasts more accurate for several separate teams: good search, a better base model, and averaging a handful of runs. Most other additions are worth a few thousandths of Brier score, and few of them have been repeated by anyone else.

### The levers, by size

Remember the scale: always saying 50% scores 0.25, and lower is better.

{% include fc101/accuracy-levers.html %}

| Lever | Before and after | Shown by | How solid? |
|---|---|---|---|
| Any search at all | 0.206 to 0.186; 0.123 to 0.114 | Berkeley; Bridgewater. Mantic agrees | Strong |
| A better model | 0.193 to 0.156 (Claude Sonnet 3.5 to 4); 0.132 to 0.120 (Opus 4.8 to 5, a score that also counts number questions) | FutureSearch, FRI, Metaculus | Strong |
| Averaging runs | 0.118 to 0.114 (ten runs); 0.130 to 0.125 (four agents) | Bridgewater, FutureSearch, Berkeley | Strong, small, cheap |
| More thinking time | Better in 8 of 8 model pairs | Metaculus. FutureSearch found exceptions | Good |
| The agent picks its own searches | 0.117 to 0.114 | Bridgewater, FutureSearch | Good |
| Calibration fitted to your own record | 0.184 to 0.168 | Metaculus | Good. Harmful if copied |
| A written belief state | 3 points of Brier Index on one model, none on another | BLF | Mixed |
| Sub-questions | 0.141 to 0.132, with research two days fresher | FutureSearch | Weak |
| A supervisor | 0.114 to 0.1125, in separate tests | Bridgewater. BLF found the idea worse | Weak |
| Checking linked questions | A gain of 0.0003 to 0.0031 | FutureSearch | Small |
| Training a small open model | 0.186 to 0.165 | Lightning Rod, Mantic, AlphaBet and others | Strong for small models, all own tests |

The gains come from different question sets, so you can't add them up.

One result should worry anyone designing a clever system. In spring 2026 Metaculus asked bot-makers about 33 features of their bots, from debate to web scraping, and compared the answers of 42 of them with their scores. After allowing for the number of things tested, [none of the 33](https://www.metaculus.com/notebooks/45382/) was linked to doing better. With 42 bots, a real but small effect could hide. Still, nobody's favourite trick stood out.

Makers also report what [didn't work for them](https://www.metaculus.com/notebooks/43357/): panels of invented personas, a pipeline with 13 roles, and rolling dice thousands of times inside the forecast. These are stories, not tests.

### Two leading designs

**A strong general model in a careful scaffold.** laertes, GreeneiBot2 and FutureSearch, as far as they describe themselves. These won, or nearly won, the live tournaments of 2026. You pay dollars per forecast, and you get better for free each time a new model comes out.

**A smaller model trained to forecast.** Mantic since November, AlphaBet, Lightning Rod. In their makers' tests these reach the level of mid-priced frontier models for cents. The best frontier models are still ahead of them.

They aren't opposites. Nothing stops you from training the model *and* averaging it with others, and Mantic's study of mixes did use its own trained model.

### The recipe

If I had to build the strongest system I could from what has been published, this is what I would do. It is a synthesis. No lab has published this exact system, and nobody has tested the whole of it.

{% include fc101/sota-recipe.html %}

**First, the core.** This gets you most of the score.

1. Parse the rules, find the page that will decide the answer, and read that page.
2. Compute a base rate where there is data. Otherwise ask for two or three groups of similar cases.
3. Give the research to an agent that picks its own next search, with two or more search services and a list of what it still doesn't know.
4. Run 5 to 10 forecasts at high thinking effort, on at least two families of model. Give at least one of them *different* evidence.
5. Take the mean or the median.

**Second, the test.** Build a backtest on frozen pages with 1,000 questions or more, to choose between versions, and enter a live tournament to confirm. Without it you can't tell whether anything below helps.

**Third, the extras.** Add them one at a time, and keep each only if it wins on your own questions.

6. A correction fitted to your own record, refitted with every new model.
7. A fresh critic that can search.
8. Structured notes that are rewritten at every step.
9. Linked questions forecast together.
10. A new forecast every day, or when the news or the price jumps.

**Guardrails from day one.** Clip at 1 or 2%, and send yourself a message when a run is missed, the credit runs out or the units look wrong.

**Last, training.** It makes sense when you make so many forecasts that dollars each is too much.

**Key idea.** Search, a strong model and an average get you most of the way. After that, the best tool you can build is the test.
{: .fc-key}

## 16. Is AI as good as the best human forecasters? {#ai-vs-humans}

On short questions with clear answers, yes, about as good: tests can no longer clearly separate the best AI systems from elite human forecasters. AI has not been shown to be better, and on long-range and "what if" questions the evidence is thin and mixed.

It got there quickly. In 2022, the best model on a set of tournament questions got [65% of the true-or-false ones right](https://arxiv.org/abs/2206.15474), against 92% for the human crowd. In 2023, GPT-4 without search was entered in [a live tournament](https://arxiv.org/abs/2310.13014) of 23 questions and could not be told apart from always answering 50%. In 2024 the Berkeley system scored [0.179 against the crowd's 0.149](https://arxiv.org/abs/2402.18563) on 914 questions, in a backtest.

Since then there have been two independent live tests. They use different questions and different humans, and they agree.

### ForecastBench

ForecastBench is run by the Forecasting Research Institute (FRI), where Tetlock is chief scientist. Every two weeks it asks 500 new questions, half from data series and half from prediction markets. It reports the Brier Index from chapter 1, where 50 means always saying 50% and 100 is perfect.

| Forecaster | Brier Index |
|---|---|
| Best AI system (NeuroFusion) | 68.0 |
| Superforecasters, median | 67.3 |
| Google DeepMind entry | 67.2 |
| Best plain model with web search (Claude Opus 5.5) | 66.1 |
| General public, median | 62.2 |

As of 31 December 2026, from the [leaderboard](https://www.forecastbench.org/leaderboards/). The top two are too close to separate: their 95% ranges are 66.8 to 69.4 and 66.0 to 68.9. I found no public description of how NeuroFusion's system works.
{: .fc-asof}

In July 2026 FRI said models had [likely reached parity](https://forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity) with superforecasters, and that the evidence fits parity better than AI being ahead.

There is a catch. The superforecasters answered once, in July 2024. Their forecasts never changed, but in the [published data](https://github.com/forecastingresearch/forecastbench-datasets) their score slid from 70.6 in March to 67.3 in December. The best AI stayed between about 68 and 70. Those are index scores on a scale that moves. On a fixed scale the leaders improved through 2025, and 2026 is too noisy to judge (my calculation). The current leader's market score also rests on a single round, and more than half of those questions were about elections (my count).

Part of the reason is in the scoring from chapter 12: the difficulty of the data questions is estimated again as other models' results come in. Today's models also answered different questions from the people, so the whole comparison leans on that adjustment.

So by my reading, part of the crossover is the human bar being re-measured. Good Judgment, which sells human superforecasts, [makes a related complaint](https://goodjudgment.substack.com/p/what-forecastbench-doesnt-measure): one old session, little teamwork, and models that may be copying prices. It has a point about prices: a market question that hasn't been settled yet is scored against the current price.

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

It is *systems* that have closed the gap, not models on their own. When Metaculus gives a model [a single prompt](https://www.metaculus.com/futureeval/), usually with [a set of news articles](https://www.metaculus.com/futureeval/methodology/) attached, the best one listed scores about 16, the community 24 and the professionals 34. The newest models aren't on that board.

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

The best evidence is a [randomised trial with 991 people](https://arxiv.org/abs/2402.07862) from 2024, with Tetlock among the authors. Everyone got a chatbot, so it says nothing about people working alone. Those given a good one made about 24% smaller errors than those given a weaker one that was told not to forecast. Oddly, a chatbot that was made overconfident on purpose cut errors by about 28%, no clear difference, so good advice may not be what did it. It covered only six questions.

Does a person plus an AI beat the AI alone? I found no convincing live, randomised test that shows it. In the summer 2026 cup, [two people steering Preseen's bot](https://blog.preseen.com/p/symbiosis-human-ai-forecasting) scored 932 and the bot by itself 918, which its makers call inconclusive. Outside forecasting, a [review of 106 experiments](https://www.nature.com/articles/s41562-024-02024-1) found that human and AI pairs did worse on average than the better of the two alone. Treat "the two together are best" as a hope for now.

### Where AI still fails

- **Long horizons.** There is very little evidence beyond six months, and what exists isn't encouraging. On ForecastBench's one-year data questions, the best systems of 2025 were behind the superforecasters by 0.027 in Brier score (my calculation, range 0.004 to 0.048). [Mantic tested 12 models](https://blog.mantic.com/p/evaluating-long-horizon-ai-forecasting) up to 12 months ahead, on economic data only, in its own backtest. The best model's score, where higher is better, fell from about 82 two days ahead to 39 at six months. (Those come from a smoothed curve, partly extended by calculation.) I found no scored AI forecasts beyond a year. For people there is a little: Tetlock and colleagues [scored forecasts made in 1988 and 1997](https://faculty.wharton.upenn.edu/wp-content/uploads/2016/11/Long-range-subjective-probability.pdf) at 5, 10 and 25 years. Experts beat non-experts on which countries would get nuclear weapons, and not on which borders would move.
- **What-if questions.** The evidence is mixed. In [one study](https://arxiv.org/abs/2610.38883) GPT-6 Astra forecast the results of real economics trials with a typical error of 0.053 standard deviations, against 0.082 for a simple average. But in a strategy game run by FRI, [no model beat ignoring the "if"](https://arxiv.org/abs/2611.35160). For real decisions it is still open.
- **Rare and extreme events.** They get these wrong in both directions, going by [FRI's simulated worlds](https://arxiv.org/abs/2611.35160), where the true odds are known. For a rare yes/no event with a true chance of 1.5%, models said 5 to 30% on average. For the top end of a number they went too low: values they gave a one-in-four chance of being passed were passed 56% of the time in the strategy game. Most of those were things that grow fast.
- **Shared mistakes.** In the 2026 midterm test, seven different models [leaned the same way](https://arxiv.org/abs/2612.17741) in the competitive races.

**Key idea.** "About as good as the best people on short, clear questions" is well supported. "Superhuman" is not.
{: .fc-key}

## 17. Can AI beat the market? {#ai-vs-market}

Not convincingly, if you mean a busy market, live, and after costs. In new and quiet markets the evidence is more encouraging, though most of it comes from one company testing itself.

This is a separate question from the last chapter, and people mix the two up. "AI matches superforecasters" is about right. "AI beats the market" is not shown.

### Quiet markets

Mantic published a [backtest against Polymarket](https://blog.mantic.com/p/backtesting-against-polymarket) in September 2026. It replayed its system on 817 resolved events from February to August and compared it with the price at different points in each market's life.

Follow one market through it. On the day it opens, almost nobody has traded, and the price may be little more than one person's opening guess. By the time $100,000 has changed hands, more people have usually done their homework and argued with their money. Move the slider between those two moments.

{% include fc101/model-vs-market.html %}

The model was closer to the outcome than the price in 84% of markets at the open, 72% once $1,000 had traded and 62% at $10,000. From $100,000 there was no significant difference.

The figure also shows how much weight to give each side if you blend them. At the open and at $1,000, the best mix was 100% model. At $10,000 it was 96%. At $100,000 it was about half and half, and in its own test the blend beat both.

Read this with care. Mantic is grading its own system on past questions, and the system can see the Polymarket price when it forecasts. One [small independent study](https://arxiv.org/abs/2604.04220) points the same way: its best model beat the price near a market's opening and lost badly near its close. Over a market's whole life, every model in it lost to the price. (It covers 150 markets and gives no error bars.)

The pattern makes sense to me. The model is best where markets are worst: new questions where nobody has done the work yet.

### Busy markets

The cleanest recent test is [SwingState](https://arxiv.org/abs/2612.17741). It ran seven models live on 506 US midterm races in 2026, before the votes were counted. Every one did worse than Polymarket. The best model scored 0.044 and the market 0.035. (Most races are easy to call, which is why all the scores look tiny.)

In its own backtest, Bridgewater's system also trailed busy markets, [0.126 against 0.111](https://arxiv.org/abs/2511.07678). One other live study reports [beating both Polymarket and Kalshi](https://arxiv.org/abs/2609.05905) with one of its models. That is the AuditForecast study from chapter 6, with the caveats given there: it measures accuracy and not profit after costs, there is no significance test that I could find, it is mostly questions about prices passing a level, and two other models beat Polymarket but lost to Kalshi.

### Being right and making money

These are different things. A model can be more accurate than the price on average and still lose, because it has to pay the gap between the buying and selling price, plus fees, and because the trades it wants most may be the ones where it is wrong.

Mantic's backtest shows how fast the profit shrinks. Betting one share on every disagreement gained 15 cents a share on average at the displayed price. On only the gaps wide enough to trade, at real buying and selling prices, it gained 3.8 cents. That is still before fees.

With real money it has mostly looked worse. In [Prediction Arena](https://arxiv.org/abs/2604.07355), six models traded their own accounts on Kalshi for 57 days. All six lost, between 16% and 31%. There is an exception on paper. In [one small pilot](https://arxiv.org/abs/2607.06166), $200 grew to about $361 in 26 trading days, even though the model was *not* more accurate than the market. About two thirds of that gain was on positions still open, and without the three best markets it was a loss. It shows only that it can happen.

People can beat a price too. In July 2024 the superforecasters did better than the market by 0.017 in Brier score on ForecastBench's 57 market questions (my calculation, range 0.001 to 0.035).

### Model plus market

A model and a market price can be blended, and sometimes the blend beats both. Go back to [the slider above](#v-model-vs-market) and read it as a recipe this time: how much weight should the model get? Nearly all of it when nobody has traded, and about half at $100,000.

The evidence is thin, and most of it looks backwards:

- In Mantic's backtest, the blend beat both at $100,000 of trading, on events kept out of choosing the weight.
- In [Bridgewater's](https://arxiv.org/abs/2511.07678), the blend scored 0.106 against 0.111 for the market alone, with about a third of the weight on the model. I found no significance test.
- In [ForecastGym](https://arxiv.org/abs/2611.23045), a blend did *worse* than the market.

The first two are companies testing their own systems on old questions. I looked for a live test, with the weight fixed in advance, that shows a blend beating the market, and found none. The nearest live result is on ForecastBench's market questions, where an entry that mixes in the crowd's view [scored 68.5](https://raw.githubusercontent.com/forecastingresearch/forecastbench-datasets/main/leaderboards/csv/leaderboard_tournament.csv). Its twin without the crowd scored 66.2, and simply copying the price scored 68.9. The ranges on those scores overlap, so this shows neither a win nor a tie.

**Key idea.** The less trading there has been, the more a model can add. Against a busy market, start by assuming the price is better.
{: .fc-key}

## 18. What are the best results, and where do the labs disagree? {#best-results}

In live tests the best AI and the best humans can't be told apart, while market prices are usually still ahead of AI. The claimed exceptions are thin markets, and questions about prices where a formula exists. Neither has been confirmed by an outsider.

### The scoreboard

"Outside" means somebody other than the maker kept the score.

| Test | Best AI | Compared with | Kind | Verdict |
|---|---|---|---|---|
| [ForecastBench](https://www.forecastbench.org/leaderboards/), 31 December 2026 (index, higher is better) | 68.0, NeuroFusion | 67.3, superforecasters | Live, outside | No detectable difference. The human forecasts are from 2024 |
| [Metaculus, professionals against a bot team](https://www.metaculus.com/notebooks/46787/futureeval-summer-2026-results/), summer 2026 | −0.26 points | 0 is a tie | Live, outside | No detectable difference |
| [Metaculus Cup](https://www.metaculus.com/notebooks/45734/announcing-the-metaculus-cup-summer-2026-winners/), summer 2026 | laertes, 1st | 885 forecasters | Live, outside | First bot win, on 58 questions |
| [SwingState](https://arxiv.org/abs/2612.17741), 506 US midterm races (Brier) | 0.044, Claude Opus 5.5 | 0.035, Polymarket | Live, outside | Market better |
| [ForecastGym](https://arxiv.org/abs/2611.23045), autumn 2026 (Brier) | 0.212, Gemini 3.8 Flash with its best search tool | 0.176, market | Evidence collected live, models run later | Market better |
| [Forecast-Dojo](https://arxiv.org/abs/2609.28876), March to May 2026 (Brier, 0 to 2 scale) | 0.546, GPT-5.6 Sol | 0.498, market | Backtest | Market better |
| [AIA on busy markets](https://arxiv.org/abs/2511.07678), 2025 (Brier) | 0.126 | 0.111, market | Backtest, own test | Market better, just short of significant |
| [AuditForecast](https://arxiv.org/abs/2609.05905), April to May 2026 (Brier) | 0.123 and 0.087 | 0.149 Polymarket, 0.106 Kalshi | Live, own test | AI better. Mostly price questions, no error bars, and two of its three models lost to Kalshi |
| [Prediction Arena](https://arxiv.org/abs/2604.07355), early 2026, real money | −16% | 0%, breaking even | Live | All six models lost |

One row needs a footnote. The top system on ForecastBench, entered under the name NeuroFusion, comes with no public description that I could find. Nobody outside can say why it wins. Its lead comes from the market questions, where entrants can see the price. On the data questions that entry trails several rivals.

### Where the labs disagree

**Push forecasts away from 50%?** Bridgewater said yes in 2025 and found it hurt in 2026. Metaculus's test says yes, if you fit it yourself. The team at Cassi, a UK company, says its models no longer need it. Fit it and see.

**Train, or prompt a big model?** Mantic, Lightning Rod and others train. FutureSearch, laertes and xAI prompt and average. So far prompting wins tournaments, and training wins on cost.

**Reward the result, or the work?** Most reward the outcome. DeepForecaster rewards good research and hides the outcome. Nobody has compared the two fairly in one set-up.

**Does training teach skill?** AlphaBet finds better reading of the same evidence. Forecast-Dojo finds that, at best, a simple correction could have given most of a similar gain. Probably both happen, so ask for the corrected baseline.

**Search while training?** Newer work puts search inside the loop. AlphaBet's own test says better reading was worth much more than better searching.

**Should the model see the market price?** Seeing it improves the model's own score. But if you plan to blend the model with the price later, [one study](https://arxiv.org/abs/2609.12101) found that showing it first halved the value of the blend. Two copies of the same information aren't worth much more than one.

**Is ForecastBench a fair referee?** Google, xAI and FutureSearch enter it. Mantic stopped, and Good Judgment objects: old human forecasts, models that can copy the price, and many questions that move together. Mantic and Good Judgment both sell forecasts, so they have an interest. The points about copying and linked questions still hold up when you look at the data and the code.

### What nobody has solved

- A live win over a busy market, after costs, with error bars.
- A test showing *which part* of a winning system does the winning.
- A training result repeated by a neutral party.
- The size of an update. In a game world where the true odds are known, models moved in the [right direction 86 to 94% of the time](https://arxiv.org/abs/2611.35160) on the clear cases, by the wrong amount. On average over all cases they gained about nothing.
- Shared mistakes. When every run reads the same bad brief, they all agree.

**Key idea.** Before you believe a "best" result, check what it was compared with, and who kept the score.
{: .fc-key}

## 19. Who builds and uses AI forecasting? {#who-builds-forecasting}

AI forecasting is built by a handful of small companies, a few large labs, a couple of hedge funds that publish, and hobbyists who sometimes beat all of them. This chapter will date faster than the others. What a forecast costs to make is in [chapter 13](#cost-and-code).

As of 30 December 2026. Scores marked "own test" were produced by the company itself.
{: .fc-asof}

### Companies

- **[Mantic](https://blog.mantic.com/p/mantic-raises-25mn-to-scale-superhuman)** (London) sells forecasts to firms and governments. It raised $25M in September 2026, led by Radical Ventures. It came second in the summer 2026 Metaculus Cup.
- **[FutureSearch](https://futuresearch.ai/about)** sells a forecasting app and an API, so other software can call it. It came fifth in that cup, and second of 282 bots in Metaculus's summer bot tournament.
- **[Lightning Rod Labs](https://www.lightningrod.ai/about)** trains forecasting models on resolved questions. Its 2025 model scores 63.9 on ForecastBench, well below the superforecasters' 67.3, and its newer ones are no higher.
- **[Preseen](https://www.southparkcommons.com/news/preseen-why-we-invested)** was the best bot in the spring 2026 cup, and came third in the summer bot tournament.
- **[Cassi](https://mishcon.com/news/mishcon-de-reya-advises-ai-strategy-startup-cassi-on-pre-seed-funding-round)** (UK) does forecasting for strategy teams. It had the top AI entry on ForecastBench in July 2026.
- **Bridgewater** built the [AIA Forecaster](https://arxiv.org/abs/2511.07678) in-house. Its paper found no detectable difference from superforecasters, and trailed busy markets (own test, mostly a backtest).

### Labs and referees

Google DeepMind has 25 entries on ForecastBench under codenames, with no description of what is behind them, and three other Google team names have 18 more. xAI submits its own Grok entries, and its method is known: eight forecasts with ordinary tools, averaged. I found none submitted by OpenAI or Anthropic, though FRI runs their models.

The referees are [Metaculus](https://www.metaculus.com/futureeval/), which runs the main live tournaments (and since December 2026 also sells a forecaster, Autocast, in the same market as companies it ranks), and [FRI](https://forecastingresearch.org/), which runs the main benchmark. [Good Judgment](https://goodjudgment.com/services/), the company that came out of Tetlock's project, sells human superforecasts and is a regular critic of the parity claims.

### Who is buying?

Mostly finance, as far as anyone will say in public. I found no named customer who acted on an AI judgmental forecast and published what happened.

What exists is vendors and funds reporting on themselves. Mantic says its [Q3 2026 earnings forecasts](https://blog.mantic.com/p/putting-mantics-earnings-forecasts) for over 400 companies, made four weeks ahead, had 20% lower error on earnings per share than the analyst consensus. Its odds of a company *beating* consensus were significantly better than the historical rate for revenue, but not for earnings per share.

Balyasny, a hedge fund firm, reported a model that judged [whether a merger would turn out well or badly for shareholders](https://arxiv.org/abs/2607.09921) better than the odds implied by market prices, in its own backtest of 404 deals. (The score gave extra weight to the rare deals that failed.)

Suppose you are the buyer and two vendors come in. One says "we beat the crowd by 20%". The other says "we came fifth in a public tournament". The first sounds better. The second is worth more, because somebody else kept the score. Ask the first vendor the four questions from chapter 12.

**Key idea.** Benchmark results are public. Customer results mostly aren't, so weigh a public tournament above a private percentage.
{: .fc-key}

<p class="fc-part">The research frontier</p>

## 20. Which papers should you read? {#papers}

If you read only three: Halawi and others on how to build a forecaster, Paleka and others on why its test may be wrong, and SwingState on how today's models did in a live election. Below are twelve, in an order that follows the field's own argument, and then a map of the rest.

"Company test" means the authors scored their own system. Unless I say otherwise, numbers are Brier scores from 0 to 1, lower is better, and always saying 50% gets 0.25. The papers use different questions, so don't compare a score in one with a score in another.

### Twelve papers, in reading order

**1. [Forecasting Future World Events with Neural Networks](https://arxiv.org/abs/2206.15474)** (Zou and others, 2022). *Can a language model forecast real events if you give it the news?* They collected 6,707 tournament questions and a news archive sorted by date, and let the model read only what came before. The best model got 65% of the true-or-false questions right, and the human crowd 92%. The models are older than ChatGPT. The set-up, resolved questions plus dated news, is still the one almost everybody uses.

**2. [Approaching Human-Level Forecasting with Language Models](https://arxiv.org/abs/2402.18563)** (Halawi, Zhang, Chen and Steinhardt, 2024). *How close can a full pipeline get to the crowd?* This is the Berkeley system from chapter 10. It scored 0.179 against the crowd's 0.149 on 914 questions, and the paper shows what each part added. It is a backtest, and a later audit found that at least 3.8% of its questions gave away their own answer.

**3. [Wisdom of the Silicon Crowd](https://arxiv.org/abs/2402.19379)** (Schoenegger and others, 2024). *Is a crowd of models wise, like a crowd of people?* The median of 12 models scored 0.20 on 31 live questions, against 0.19 for 925 people. Read it for the idea, and for a lesson in statistics: the gap that the test would have accepted as "equal" was so wide that always saying 50% [fits inside it](https://www.lesswrong.com/posts/uGkRcHqatmPkvpGLq/).

**4. [ForecastBench](https://arxiv.org/abs/2409.19839)** (Karger and others, 2024). *How do models do on questions that have no answer yet?* It asks new questions every two weeks and scores them as they resolve. In the final version of the paper, superforecasters scored 0.096, the public 0.121 and the best model 0.122, and that model had been shown the crowd's forecast on market questions. The human side still rests on that one round in July 2024. Read the method, and not only the ranking.

**5. [Pitfalls in Evaluating Language Model Forecasters](https://arxiv.org/abs/2506.00723)** (Paleka and others, 2025). *Which claims should you distrust?* It takes other people's tests apart. In one well-known set at least 3.8% of the questions give their answer away just by being in it, and in another at least 10% (chapter 12 has an example). It is a critique with examples, not a count of the whole field. After it, go back and doubt papers 1 to 3.

**6. [AI-Augmented Predictions](https://arxiv.org/abs/2402.07862)** (Schoenegger and others, 2024). *Do people forecast better with an AI helper?* 991 people were given helpers at random. A good helper cut errors by about 24% compared with a weak one, and a deliberately overconfident helper by about 28%. Nobody has fully explained the second number. Only six questions.

**7. [Outcome-based Reinforcement Learning to Predict the Future](https://arxiv.org/abs/2505.17989)** (Turtel and others, 2025). *Does rewarding a model for its score make it better?* Yes: from 0.215 to 0.190, averaging seven copies. The market price scored 0.151 on the same 1,265 past questions. It is frank about what goes wrong, including the runaway confidence from chapter 11. Company test by Lightning Rod Labs, and a backtest.

**8. [AIA Forecaster](https://arxiv.org/abs/2511.07678)** (Alur and others, 2025). *What does a complete modern system look like, and which part does the work?* Ten agents, a supervisor and a correction. On ForecastBench questions it could not be told apart from superforecasters, and in busy markets it scored 0.126 against the price's 0.111. Company test by Bridgewater, mostly a backtest.

**9. [Diversity is the Strength of the AI Crowd](https://arxiv.org/abs/2606.29661)** (Aitchison and others, 2026). *If you can afford five forecasts, should they all come from the best model?* It tries 101 ways to split them, with at most three from any one model, so it never tests five from the best. Within that, the hardest model to replace was not the strongest one, but the one whose mistakes were different. It is short. Company test by Mantic: a backtest on 113 questions, with the best mix picked on those same questions and no error bars.

**10. [SwingState](https://arxiv.org/abs/2612.17741)** (Watson and others, December 2026). *How do AI agents handle a real election as it approaches?* Seven models forecast 506 US midterm races live in five waves, and the authors then replayed saved moments to see what changed a model's mind. In the last week the best scored 0.044 and Polymarket 0.035. It is one election, and most races were easy to call.

**11. [CruxBench](https://arxiv.org/abs/2609.35879)** (Dai and others, September 2026). *Can a model find the smaller question that would most change our mind about the big one?* It measures how far the market moved when the smaller question resolved. The best model found about an eighth of what was there with hindsight. A price can move for other reasons, so only the averages mean anything.

**12. [Forecasting Simulated Worlds](https://arxiv.org/abs/2611.35160)** (Lee and others, November 2026). *If you could rerun history, how close would a model come to the true odds?* 24 models forecast a strategy game, a city and an epidemic, which can all be replayed. The models that are better in general were better here too. But on 750 mid-range questions about the strategy game, none beat the simple base rate. Whether *training* in such worlds helps with real questions hasn't been tested. This is where forecasting and [simulation](/drafts/how-ai-simulation-works-cfgyecha/) meet.

I found no full peer review for papers 8, 9, 10 and 12.

If you want one paper on people first, read [how superforecasters were found](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf) (Mellers and others, 2015).

### How the field moved

{% include fc101/field-timeline.html %}

The big question has changed three times.

- **2022 to 2024: can a machine do this at all?** It starts at 65% against 92%. In the second half of 2023 GPT-4 enters a live tournament and can't be told apart from always saying 50%. In February 2024 three papers arrive in one month: a system with search, a crowd of models, and people with AI helpers.
- **2024 to early 2026: is the test fair?** The "superhuman" claim of September 2024 is challenged within four days. ForecastBench starts asking only about the future. In 2025 the Pitfalls paper raises the standard of proof, and training on outcomes begins. Early in 2026 two papers show that [date filters](https://arxiv.org/abs/2602.00758) and ["pretend it is 2023"](https://arxiv.org/abs/2601.13717) don't stop leaks.
- **Since mid-2026: what about everything else?** In July FRI says the best systems have likely reached parity on its benchmark, and Good Judgment disagrees. Attention moves to what an average score hides: fake news, contradictions, extremes, "what if", and which question to ask.

The full list of dates, with links, is in [the timeline in Part 1](/drafts/ai-forecasting-gzqglguo/#timeline).

### The map: ten lines of research

| Direction | The question | Start with | Where it stands |
|---|---|---|---|
| **Systems** | What should you build around a model? | [AIA](https://arxiv.org/abs/2511.07678), [BLF](https://arxiv.org/abs/2604.18576), [AuditForecast](https://arxiv.org/abs/2609.05905) | Search and averaging are settled. The rest isn't |
| **Training** | Can outcomes teach a model? | [OpenForecaster](https://arxiv.org/abs/2512.25070), [scoring rules](https://arxiv.org/abs/2608.28482), [AlphaBet](https://arxiv.org/abs/2610.22684) | Lifts small models. Gains can [vanish on other people's questions](https://arxiv.org/abs/2612.19335) |
| **Making questions** | Can a machine write and settle good ones? | [FutureSearch's pipeline](https://arxiv.org/abs/2601.22444), [CruxBench](https://arxiv.org/abs/2609.35879) | Writing them works. Choosing the ones that matter is barely better than chance |
| **Benchmarks** | Who is better, on fair terms? | [ForecastBench](https://arxiv.org/abs/2409.19839), [ForecastGym](https://arxiv.org/abs/2611.23045), [Forecast-Dojo](https://arxiv.org/abs/2609.28876) | Many, small, hard to compare |
| **Broken tests** | How do the numbers fool us? | [Pitfalls](https://arxiv.org/abs/2506.00723), [leaky date filters](https://arxiv.org/abs/2602.00758), [models remembering the answer](https://arxiv.org/abs/2504.14765) | The strongest results in the field |
| **Combining and correcting** | How do many numbers become one? | [Diversity](https://arxiv.org/abs/2606.29661), [when models add value](https://arxiv.org/abs/2609.12101), [sorting, not calibration](https://arxiv.org/abs/2612.19068) | Mix different models, and keep retesting any correction |
| **Consistency and updating** | Do the answers fit together, and move with the news? | [Consistency checks](https://arxiv.org/abs/2412.18544), [EvolveCast](https://arxiv.org/abs/2509.23936) | Models contradict themselves and move too little |
| **People with machines** | Do the two together do better? | [AI-augmented predictions](https://arxiv.org/abs/2402.07862), [judging written reasons](https://arxiv.org/abs/2606.30987) | Few good trials |
| **Attacks** | Can somebody fool a forecaster on purpose? | [One fake article](https://arxiv.org/abs/2611.15102), [five of them](https://arxiv.org/abs/2609.22246) | Yes, easily, in the lab |
| **Science, policy and money** | Does it work on studies, policies and trades? | [Economics trials](https://arxiv.org/abs/2610.38883), [AI research results](https://arxiv.org/abs/2605.22681), [profit without accuracy](https://arxiv.org/abs/2607.06166) | Early and mixed |

One pair of papers is worth reading together, as a warning. [Better models, worse extremes](https://arxiv.org/abs/2605.22672) shows that when something grows fast and can turn around, the abler models gave worse long-range numbers, because they followed the curve too far. On yes/no questions about the same things, ability helped. And in [Can Language Models Forecast Inductively?](https://arxiv.org/abs/2612.33534) much of a trained model's "skill" turned out to be the price in its prompt (chapter 11).

**Key idea.** Read one paper that builds, one that doubts and one that tests live. In a field this young, the paper that explains why a number is wrong is often the most useful.
{: .fc-key}

## 21. Who should you follow? {#researchers}

Start with Ezra Karger for the scoreboard, Daniel Paleka for the doubts and Philip Tetlock for the long view. This is my ranking of ten. It favours people who publish often, show their method, and add something the others don't.

Jobs were read on 31 December 2026, mostly on the person's or employer's own page. They change, so check before you quote one.
{: .fc-asof}

### Ten to follow

| Who | Where they are | Why | Where to read them |
|---|---|---|---|
| **1. Ezra Karger** | Research director at FRI, economist at the Chicago Fed | Co-wrote ForecastBench, CruxBench and the simulated-worlds paper | [Site](https://ezrakarger.com), [FRI's Substack](https://forecastingresearch.substack.com) |
| **2. Philip Tetlock** | University of Pennsylvania; president of FRI | Wrote the book on human forecasting and now co-writes papers on models | [FRI page](https://forecastingresearch.org/team/philip-tetlock) |
| **3. Daniel Paleka** | METR, which tests AI models | The clearest writer on why a forecasting result may be wrong | [Newsletter](https://newsletter.danielpaleka.com) |
| **4. Nick Merrill** | FRI | Looks for what average scores hide: extremes, cause and effect | [FRI's open questions, December 2026](https://forecastingresearch.substack.com/p/notes-on-the-ai-forecasting-agenda) |
| **5. Shashwat Goel and Nikhil Chandak** | PhD students in the Tübingen group behind OpenForecaster | Training and replay, with open models, code and data | [Goel's Substack](https://shash42.substack.com) |
| **6. Ben Wilson** | Metaculus | Writes up the bots-against-professionals matches plainly, even when nothing is significant | [Summary of 11 analyses](https://www.lesswrong.com/posts/a82q6yd8zKpYk56cF/), 8 July 2026 |
| **7. Scott Jeen and the Mantic team** | Mantic | The most open company account of how a forecaster is trained. They sell one | [Mantic's blog](https://blog.mantic.com) |
| **8. Haifeng Xu** | University of Chicago, on leave at Google | Asks whether accuracy turns into money. Helped to organise the field's 2026 workshop | [Site](https://www.haifeng-xu.com) |
| **9. Robert de Neufville** | Superforecaster since 2014, now working with Preseen | Knows the human craft from the inside and is building agents | [Telling the Future](https://tellingthefuture.substack.com) |
| **10. Ryan Adler and Warren Hatch** | Good Judgment | The sceptics. Adler is putting [the same Supreme Court questions](https://www.scotusblog.com/2026/12/machines-versus-humans-in-forecasting-the-supreme-court/) to models and people. They sell human forecasts | [Good Judgment's Substack](https://goodjudgment.substack.com) |

For a general reader's view of the argument, add the blogger Scott Alexander, who wrote about it [three](https://www.astralcodexten.com/p/the-ai-superforecasters-are-here) [times](https://www.astralcodexten.com/p/does-forecasting-have-room-at-the) in [2026](https://www.astralcodexten.com/p/the-ai-forecasting-agenda).

The field also has a meeting now. In July 2026 the machine learning conference ICML hosted a [workshop on forecasting](https://forecasting-workshop.github.io/) in Seoul, with 84 papers. Its [paper list](https://forecasting-workshop.github.io/papers) is the nearest thing to a syllabus that I found.

### What happened to the people from *Superforecasting*?

The leaders moved on to AI. The book came out in 2015, and three people behind it or its project have since put their names on papers about language models:

- **Philip Tetlock**, its author with Dan Gardner, has co-written papers on [prompting](https://arxiv.org/abs/2506.01578), on [what to reward in training](https://arxiv.org/abs/2608.28482) and on [marking written reasons](https://arxiv.org/abs/2606.30987) since June 2025.
- **Barbara Mellers**, who led the Good Judgment Project with Tetlock, is on [the prompting paper](https://arxiv.org/abs/2506.01578).
- **Don Moore**, of Berkeley, who also worked on the project, co-wrote [a study of how overconfident models are](https://arxiv.org/abs/2605.23909). It is about confidence in general and not about forecasting events.

**Dan Gardner** writes [about AI and forecasting](https://dgardner.substack.com/p/the-future-belongs-to-four-year-olds) for general readers.

I looked for work on AI *forecasting* by the volunteers who became known through the project in its early years, and found none. They are private people, so I'll leave it there. Those who do work on AI forecasting, like de Neufville and Adler, are in the table.

### One man, both sides

The argument of 2026 has Tetlock on both sides of it. He co-founded Good Judgment, which sells human superforecasts, and he is president of FRI, which runs ForecastBench.

On 16 July FRI said that several AI systems [couldn't be told apart from superforecasters](https://forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity). Eight days later Good Judgment answered with a post called ["Not So Fast"](https://goodjudgment.substack.com/p/not-so-fast): the human score is a frozen snapshot from 2024, by people who mostly worked alone and hardly updated.

Both have a point. A new round of human forecasts is meant to settle it, and as of 31 December I found no result.

### The missing link

Between the book and today's models there is a chapter that hardly anyone mentions. After its first tournament, IARPA ran a second one, the **Hybrid Forecasting Competition**, to test people and machines *together*. That was three years before ChatGPT.

One team's system, [SAGE](https://arxiv.org/abs/2412.10981), gave people charts and statistical forecasts to work with. In 2019, 1,085 people took part over eight months and 398 questions. SAGE's best final answer, which mixed the helped people, the unhelped people and machine forecasts, scored 0.307. The best people-only answer scored 0.340 (0 to 2 scale).

Look closer and it gets more interesting. Only the *skilled* users clearly beat the control group, and nearly all of the gain came before machine forecasts were added at the last step. Seven years later people are asking the same question about chatbots, with better machines and hardly more trials.

**Key idea.** Follow people who publish their misses. And when two experts disagree, check what each one sells.
{: .fc-key}

## 22. What is holding AI forecasting back? {#blockers}

Mostly data, but a special kind: **clean feedback**. That means many separate questions, with known answers, and with the evidence frozen as it stood before anybody knew. Compute isn't the limit when you make a forecast, and smarter models help slowly.

That is my conclusion from the evidence, and nobody has tested it directly. The rest of this chapter is the evidence, for and against, so you can disagree.

It helps to split the question in three, because the answers differ:

| What do you want? | What is in the way | How sure? |
|---|---|---|
| A better forecast today | Finding the facts | Fair. One study splits the loss into causes |
| A forecaster better than the best people | Clean feedback, to train on and to prove it | My inference |
| A forecast somebody uses | Knowing what to ask | Often said, rarely measured |

### Where is the gap?

Before you ask why AI loses, look at where. I compared the leading AI systems of 2026 with the superforecasters of 2024 on ForecastBench's data questions, allowing for difficulty. A minus sign means the AI did better.

{% include fc101/gap-by-question.html %}

| Questions about... | Gap in Brier score | 95% range | Clear? |
|---|---|---|---|
| Weather | −0.034 | −0.066 to −0.007 | AI ahead |
| Wikipedia facts | −0.013 | −0.055 to 0.034 | No |
| Conflict counts | 0.009 | −0.026 to 0.038 | No |
| Stock direction | 0.009 | −0.008 to 0.026 | No |
| Economic series | 0.015 | −0.025 to 0.054 | No |
| Data questions, one year ahead (2025 systems) | 0.027 | 0.004 to 0.048 | People ahead |

(My calculation from [the public files](https://www.forecastbench.org/datasets/). The two sides answered different questions, and I picked the leaders after the fact, which flatters the AI. The ranges don't allow for testing several groups at once, so one "clear" row could be luck.)

So there is no single subject where machines collapse. The clear weakness is distance in time. For 2026's systems, no one-year questions have resolved yet.

The other weak spot is the format. On Metaculus, multiple choice has been the bots' worst format in every season that published a split.

### Why does AI lose?

Very few people have counted. The best attempt is [ForecastGym](https://arxiv.org/abs/2611.23045), which took 111 cases where a model did much worse than the Kalshi price and asked what went wrong.

{% include fc101/error-breakdown.html %}

| Cause | Share of the gap |
|---|---|
| The fact was public, and the system didn't find it | 40% |
| Nothing decisive existed yet | 31% |
| It existed, but not as text a search can read, such as a live dashboard | 15% |
| The system had the fact and misread it | 14% |

Say the question is whether a film will pass $100 million by Sunday. In the first case the Friday figure was in a trade paper and nobody searched for it. In the second the weekend hadn't happened. In the third the figure sat in a chart. In the fourth the model read it and still said 30%. (My example.)

Three cautions. These are the worst cases, not all errors. A language model did the labelling, and it was one of the models being tested. And no human check is reported.

A second study points elsewhere. FutureSearch had experts read [130 of its agent's worst forecasts](https://arxiv.org/abs/2604.26106). In 24 of them, 18%, they found a serious mistake of judgement: believing a leader's stated plan, missing somebody's incentives, or doing good analysis and then retreating to a safe number. Most of the rest were good forecasts that lost.

One says the machine didn't find the facts, the other that it had them and misjudged people. Both can be right, because the second study gave its agents a fixed library where facts are easier to find.

One more cause deserves its own line: **shared mistakes**. Models from different companies still tend to miss together (chapter 8). That puts a limit on what averaging can do.

### Is it data?

Probably, if the goal is to pass the best people.

**For.** Raw questions are plentiful and good ones are scarce. Here is what happened when [Mantic](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/) went looking for numerical questions to train on:

{% include fc101/question-funnel.html %}

| Step | Questions left |
|---|---|
| Resolved in 2026 | 848,000 |
| Without duplicates | 304,000 |
| Without sports, weather and crypto prices | 6,600 |
| After a quality check | 3,900 |

Those are Mantic's own filters. Somebody who wants sports would keep far more.

Quality also matters more than the count. In [OpenForecaster](https://arxiv.org/abs/2512.25070), 10,000 carefully filtered questions taught a model about as much as 30,000 looser ones, and unfiltered ones made it *worse*. Still, accuracy was rising at the largest size they tried, about 52,000.

And each answer teaches little. As chapter 11 showed, one outcome often rewards the wrong forecast.

**Against.** Machines can write questions. Mantic's wrote 45,000, and training on them worked. That raises the count, but it doesn't make the questions separate: 10,000 questions about one election are close to one question. Also, training has so far been shown to lift small models. Nobody has shown the same lift on a top system.

### Is it testing?

Yes, for proving anything. This is the other half of clean feedback, and I think it is underrated.

A small improvement needs a lot of questions before you can tell it from luck:

{% include fc101/questions-needed.html %}

| True gap between two forecasters (Brier) | Separate questions needed |
|---|---|
| 0.02 | 48 to 179 |
| 0.01 | 191 to 715 |
| 0.005 | 763 to 2,860 |

(My calculation, using the spread of scores in ForecastBench's 2024 data, for an 80% chance of noticing the gap. The low end is for two similar forecasters. Linked questions push all of these up.)

Now remember chapter 15, where most tricks were worth a few thousandths. The professionals-against-bots match had 97 questions. A team could make a real improvement in it and never know.

The shortcut is to test on the past, and the past leaks (chapter 12). In 2026 several companies began selling search that claims to show the web as it was on a given date. I found no outside audit of any of them.

### Is it smarter models?

Partly. Better models are the steadiest source of gains, and a slow one.

**For.** On ForecastBench the best plain model went from 60.5 (GPT-4, a 2023 model) to 66.1 (Claude Opus 5.5 with search, September 2026). That is about 1.7 points a year, and part of the later rise comes from adding search.

**Against.** Metaculus reckons a good system around a model is worth [about nine months](https://www.metaculus.com/notebooks/43363/) of model progress, so there is more to it than the model. And in [Mantic's own backtest](https://blog.mantic.com/p/evaluating-long-horizon-ai-forecasting) on economic data, newer models showed no clear gain beyond about six months. (The longest values for the newest models were estimated.)

This is also where the forecasts about forecasting went wrong. In October 2025, FRI drew a line through the best plain models and [expected them to reach superforecasters in November 2026](https://forecastingresearch.substack.com/p/ai-llm-forecasting-model-forecastbench-benchmark). They hadn't. Its data file [now says July 2027](https://raw.githubusercontent.com/forecastingresearch/forecastbench-datasets/main/datasets/parity_dates/parity_dates.tournament_leaderboard.json), and the date moves from month to month. What the line missed is that systems built *around* the models would get there first.

### Is it compute?

Not when you make a forecast. The research for one costs [about a dollar](https://blog.mantic.com/p/training-a-scalable-forecasting-agent), and the summer 2026 winner spent [$3 to $5](https://www.lesswrong.com/posts/aE2tGcQ3gxgWRjkvf/). In Bridgewater's own test, most of the gain from running the forecast again came in the first five runs, and only a little after that. Letting a model think longer does help, but that costs cents or dollars, not data centres.

Compute for *training* is an open question. Mantic lists more of it among its next steps. I found no study that varies it on its own.

### Is it information?

Yes, for a forecast made today, and it can be fixed. In Bridgewater's tests, good search beat every other addition. In ForecastGym the choice of search service mattered more than the choice of model, though one weak service explains most of that (chapter 7).

But finding every public fact only makes you as good as a well-read person or a busy market. The market has read them too. So I doubt that search alone takes a machine *past* either.

### Is it calibration?

No. It is worth fixing, on your own record, and checking again as time passes. But it isn't what keeps AI behind. Two studies looked at what separates AI from the market price, and both found that it is mostly telling likely events from unlikely ones. In [one of them](https://arxiv.org/abs/2612.19068) that was 79 to 99% of the gap, though most of those models were given no news, which is unfair to them.

### Is it distance?

Yes, for long-range and rare questions, and here the feedback problem is at its worst. You find out whether a one-year forecast was right after one year. Try 1,000 separate events that each have a 1-in-1,000 chance, and 37% of the time you will not see a single one.

### So which is it?

Clean feedback, for three reasons:

1. It is the only shortage that hurts both training and proof.
2. AI is weakest where feedback is rarest: long horizons and rare events.
3. It would explain why the field has a long list of tricks and hardly any confirmed ones.

The builders say something similar. [Mantic](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/) names clean questions and noisy rewards. [FutureSearch](https://thetranscriptdesk.substack.com/p/ai-superforecasters-are-here-futuresearch) names waiting for reality to answer.

What would change my mind? A system that jumps clearly ahead of professionals just by adding better search. Or a public study showing that ten times more clean questions adds nothing.

**Key idea.** The shortage is honest feedback: separate questions, real answers, and no peeking.
{: .fc-key}

## 23. What would a superhuman forecaster take? {#superhuman}

Three things: more clean questions to learn from, training signals less noisy than one yes or no, and a live test big enough to show that it worked. No published result says it can't be done, and none shows that it has been.

### What should "superhuman" mean?

People use the word for at least five different things:

| Meaning | Has it been shown? |
|---|---|
| Better than most individuals, or level with a crowd | Claimed by the Center for AI Safety in 2024, and disputed |
| First among humans in one contest | Once, by a hair (summer 2026) |
| Clearly above the 2024 superforecasters on ForecastBench | No |
| Winning a match on the same questions at the same time | No |
| Far beyond the best people, as in chess | No |

I would keep the word for the fourth and fifth.

Look at what the humans had to do. Superforecasters were picked on one year of results, and then tested on new questions for two more. [Their lead grew](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf). (They were also put into elite teams at the same time, so it isn't pure proof of individual skill.) An AI that tops one table once hasn't met that standard.

### What would count as proof?

This is my list:

1. The same fresh questions, answered at the same time, by a current team of top human forecasters who may update.
2. No market price shown. Or show it to everyone, and then the bar is to beat the price.
3. One system, named before the start. Not the best of several hundred afterwards.
4. The margin and the number of questions fixed in advance. For a gap of 0.01, plan on several hundred separate events.
5. Mixed subjects and distances, with one election counted as one event.
6. A second season, won by the same system.

Metaculus's match between professionals and bots meets the first point. It had 97 questions, and its range runs from −6.47 to 5.96, so a small lead for either side would not show. FRI has a new human round of 200 questions. The answers are [reportedly collected](https://goodjudgment.substack.com/p/what-the-forecastbench-rematch-still) and no results are out. At 200 questions it can only reveal a gap of roughly 0.01 to 0.02.

### Is there any room above the best people?

Nobody has measured the ceiling. An event happens once, so you never see its true chance.

Some of the score can't be won by anyone. If a coin is fair, the best possible forecast is 50%, and it scores 0.25. At a true chance of 10%, the best you can expect is 0.09. So a score of 0.08 may be poor or perfect, depending on the questions.

**Reasons to think there is room.** Individual superforecasters still [carried noise and missed information](https://faculty.wharton.upenn.edu/wp-content/uploads/2022/03/mnsc.2020.3882.pdf). Prices a long way from the event [lean towards 50%](https://arxiv.org/abs/2602.19520), at least for politics on Kalshi. The blogger Scott Alexander puts it at [about 70-30](https://www.astralcodexten.com/p/does-forecasting-have-room-at-the) that AI goes well past the top humans, and says himself that this can't be shown convincingly.

**Reasons to doubt it.** Two Princeton computer scientists, Sayash Kapoor and Arvind Narayanan, [predict](https://knightcolumbia.org/content/ai-as-normal-technology) that AI won't do meaningfully better than trained people on geopolitics. In American football, betting markets with all their information beat a very simple model [by about 3%](https://5harad.com/papers/pred-wo-markets.pdf). And when 160 research teams used rich family data to predict how children's lives would turn out, they [barely beat a model with four variables](https://pmc.ncbi.nlm.nih.gov/articles/PMC7165437/). Neither of those is about world events. They show that the limit can be close, not that it is.

If there is room, I know where it isn't. Superforecasters were already well calibrated in the 2024 data: only 0.005 to 0.016 of a score of 0.083 to 0.136 came from saying the wrong number (my calculation, a coarse one). A big gain has to come from *telling likely from unlikely*, which means knowing or understanding something that others don't.

### How to get there

This is the order I would work in. The ranking is my judgement. I asked how strong the evidence is, whether it can be tested soon, and whether it helps you go *past* the best people or only reach them.

| | What is needed | Why | Who is on it |
|---|---|---|---|
| 1 | **A big, clean, live test against people**, 500 separate events or more | Without it, no claim of "better" can be settled | FRI, Metaculus. Good Judgment has invited the labs |
| 2 | **Question factories with quality control**: separate events, dated evidence, leak checks | Quality has mattered more than count | Mantic, Lightning Rod, FutureSearch, the OpenForecaster team |
| 3 | **Better search**, scored by how many known facts it finds | The biggest cause in the one study that splits the loss | FutureSearch, the ForecastGym team, search companies |
| 4 | **Less noisy rewards** than one yes or no | One outcome often misleads | Mantic, AlphaBet, Lightning Rod with Tetlock |
| 5 | **Different evidence for each run**, not more runs | Copies agree with each other, mistakes included | Hardly anyone |
| 6 | **Simulated worlds** where the true odds are known | The only quick way to practise rare events and "what if" | FRI |
| 7 | **Honest ranges** for numbers | A clear failure that yes/no scores hide | FRI, the QuantSightBench team, Mantic |
| 8 | **Long-range skill without the wait** | It matters most for decisions and is the hardest to test | Mantic, FRI |
| 9 | **Choosing the questions that matter** | It could matter more than accuracy, but nobody agrees how to score it | FRI with the University of Chicago, Metaculus, Good Judgment |

Number 6 is where forecasting and [simulation](/drafts/how-ai-simulation-works-cfgyecha/) meet. In a simulated world you can run the same year a thousand times, so you know the true odds and get your score at once. The doubt is whether the skill carries over. FRI compared how models did in its simulated worlds and on real questions, and the link was somewhere between [strong and nothing](https://arxiv.org/abs/2611.35160). [Part 3 has the full story](/drafts/how-ai-simulation-works-cfgyecha/#simulate-then-forecast) of where the two fields meet.

Can you score a forecast before the answer arrives? Partly. You can check how close it is to a good crowd, or whether it contradicts itself. Both work somewhat on short questions. Neither has been shown to work for long ones, which is where you'd want it.

### So how do we get to superhuman?

Here is my answer in one paragraph. Better search and a stronger model bring a machine to where tests can no longer tell it from the best people, and that has happened on short questions. To go past them it has to learn something they don't know, and for that it needs far more honest practice than the world hands out: probably tens of thousands of separate, dated, leak-free questions, and a reward that doesn't punish a good forecast for bad luck. Then it has to win a live match, against people, on several hundred events, twice.

I don't know whether that takes two years or ten. Early in 2026 FRI asked about a lower bar, when AI would clearly beat the 2024 superforecasters' score on ForecastBench: superforecasters said [2028, other experts 2030 and the public 2033](https://forecastingresearch.substack.com/p/expert-and-superforecaster-forecasts) (medians).

**Key idea.** Reaching the best people took better search and better models. Passing them will take better practice, and a test big enough to prove it.
{: .fc-key}

## 24. What could you build? {#what-to-build}

The clearest gaps are in testing, clean data, and helping people find the right question. The evidence that anyone will *pay* is thin, so read this as a map of open problems and not as a shopping list.

I found no named organisation that acted on an AI's judgement forecast and published what happened, and no controlled trial of whether AI forecasts improve real decisions. The sellers name types of customer, not customers. When I say "missing" or "hard" below, that is my reading.

### If you do research

| Open problem | What exists | Why it is hard |
|---|---|---|
| **Audit the "web as it was" search tools** | Several on sale since 2026, each vouching for itself | You must count leaks *and* real evidence lost. A leak looks like skill |
| **Label errors the same way for people and machines** | One machine-labelled study, one human review | It takes expert time, and everyone is wise afterwards |
| **Are the stated reasons the real reasons?** | For one small model, when removing an article clearly moved the forecast, the explanation [didn't change 23% of the time](https://arxiv.org/abs/2607.08046) | Runs differ on their own, so you need many repeats |
| **Do forecasts improve decisions?** | Assistants improve people's *forecasts* (chapter 16) | Real decisions are private, slow and have no control group |
| **A sealed record of forecasts** | Contest sites, and companies' own pages | Sellers must agree to lose in public |

The last one needs no AI at all: a neutral place where anyone locks in a forecast with a date, and an outsider scores it.

### If you build products

| Product | Who offers it now | What is missing |
|---|---|---|
| **"What if" forecasts for decisions** | [FutureSearch](https://futuresearch.ai/blog/decision-forecasts), Mantic, Preseen, [Hinsley](https://www.cultivatelabs.com/hinsley/methodology) | A published accuracy record. None of the four has one for these |
| **Turning a worry into good questions** | [Autocast](https://www.metaculus.com/notebooks/46909/) (Metaculus, December 2026), Hinsley, Mantic | Any test that the questions helped |
| **Watching a risk over time** | Mantic, Hinsley, [Sentinel](https://blog.sentinel-team.org/about), which uses human forecasters | Published quality of updates: speed, false alarms |
| **Test and training data** | FutureSearch, Lightning Rod, search companies | An outside auditor, and data licensed for commercial use |
| **Forecasts of a company's own numbers** | Lightning Rod, FutureSearch | A live test on private questions with private data |
| **Earnings and economic numbers** | Mantic | An outside repeat, and proof that it pays after costs |

Turning a worry into a question is harder than it sounds. Ask a shop owner what they worry about and you hear "the economy". The useful question might be "Will the factory across the road announce job cuts before June?" [CruxBench](https://arxiv.org/abs/2609.35879) tested whether models can pick the question whose answer would most move a market. The best model managed 0.016 on its scale, random timing 0.007, and perfect hindsight 0.129.

"What if" forecasts have a trap of their own. FutureSearch's model gave [62% for an AI disaster](https://futuresearch.ai/blog/decision-forecasts) if a law to pause AI passes, and 8% if it doesn't. The law isn't causing disasters. Laws like that get passed when trouble is already visible. *If we see it* and *if we do it* are different questions, and a buyer will usually mean the second.

### If you run a market or a contest

Somebody has to write the questions and settle them, and the work can be counted. In about two hours on 31 December 2026, some 1,200 new markets appeared on Polymarket, at least 41% of them crypto or weather lines (my count).

AI is decent at the easy cases. In [one test on old questions](https://arxiv.org/abs/2605.30802), models that answered only when they agreed and were confident got 97.87% right, and answered 47% of the questions. The other 53% is the job. On [259 disputed Polymarket events](https://arxiv.org/abs/2604.15674) the best models matched the final vote about 88 to 90% of the time, but couldn't tell in advance which ones would be disputed. And matching a vote isn't the same as being right.

### Who wants this today?

| Use | Evidence of demand | How strong? |
|---|---|---|
| Trading and finance | Bridgewater says it [trades its own system](https://www.bridgewater.com/aia-labs). A Mantic investor told [Reuters](https://whtc.com/2026/09/18/ai-startup-mantic-raises-25-million-for-superhuman-forecasting/) that trading firms are keenest | The best of the private uses, and all self-reported |
| News | Kalshi supplies [CNN](https://news.kalshi.com/p/kalshi-cnn-prediction-market-partnership) and [CNBC](https://news.kalshi.com/p/cnbc-kalshi-exclusive-partnership) | Real, but these are market prices, not AI forecasts |
| AI labs | A FutureSearch [job advert](https://futuresearch.ai/careers/director-of-partnerships) calls them major customers | One seller's word |
| Conflict and aid | An EU grant of [€2.5M](https://cordis.europa.eu/project/id/694640) for a conflict forecasting project, 2017 to 2022 | Real, but statistical models and research money |
| Government analysis | The maker of Hinsley says a think tank, IISS, [used it in two papers](https://www.cultivatelabs.com/posts/iiss-uses-hinsley-to-assess-future-threats-from-russia-and-iran). RAND's public platform drew [3,433 forecasters](https://www.randforecastinginitiative.org/) and then closed | Mixed |

There is evidence against, too. The main charity funder of forecasting [closed its dedicated fund](https://web.archive.org/web/2026/https://coefficientgiving.org/funds/forecasting/) in March 2026, after more than $50M in grants. (I found no reason given, and some grants continue elsewhere.) A former UK Treasury official who now sells forecasting advice says officials want help finding the questions, and that [2% more accuracy doesn't matter to them](https://www.lesswrong.com/posts/KrN8er2mALEJa83vw/). FutureSearch's CEO showed an early forecaster to dozens of people, who [couldn't think what to ask it](https://thetranscriptdesk.substack.com/p/ai-superforecasters-are-here-futuresearch).

### Where I would start

With things that resolve often. A forecast of next week's sales, or of the next inflation figure, marks itself within days or weeks. You find out quickly whether you're any good, and you collect the clean feedback that chapter 22 says everybody is short of. The catch is that plain statistics are strong there, so run them alongside and be ready to lose.

**Key idea.** Many people can make a forecast now. Fewer can show it was honest, and fewer still can say which question was worth asking.
{: .fc-key}

<p class="fc-part">Your turn</p>

## 25. How do you get started? {#getting-started}

The best way to start is to make ten forecasts of your own, by hand, before you touch any AI. It takes an hour, and it teaches you more about probability than these posts can. Here is a first week that a beginner can really do.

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

### What to read

If you read three things, read these:

- [*Superforecasting*](https://www.abebooks.com/9780804136693/Superforecasting-Art-Science-Prediction-Tetlock-0804136696/plp) by Tetlock and Gardner, on the human side.
- [Ten Commandments for Aspiring Superforecasters](https://goodjudgment.com/philip-tetlocks-10-commandments-of-superforecasting/), if you have ten minutes and not a week.
- [Approaching Human-Level Forecasting with Language Models](https://arxiv.org/abs/2402.18563), for a complete AI system described step by step.

The longer list is in [chapter 20](#papers).

**Key idea.** Keep score from the first day. Ten written-down forecasts beat a hundred opinions.
{: .fc-key}

## 26. What is still unsolved? {#open-problems}

The big open question is whether AI can beat busy markets and handle long, "what if" questions.

### The list

- **Beating a busy market, live, after costs.** I found nobody who has convincingly shown it.
- **A fresh human benchmark.** ForecastBench's claim of parity rests on forecasts that people made in July 2024.
- **Clean feedback.** Separate, dated, leak-free questions are scarce, and I think that is the main thing in the way ([chapter 22](#blockers)).
- **Long horizons.** Very few AI forecasts beyond six months have been scored, and what exists isn't encouraging. For people there is a little more.
- **What-if questions.** These are the ones decisions need, and only one branch ever happens. The first tests are [economics trials](https://arxiv.org/abs/2610.38883) and [simulated worlds](https://arxiv.org/abs/2611.35160), with mixed results (chapter 16). Simulating the people who would react is the other road, and [Part 3 covers how that is going](/drafts/how-ai-simulation-works-cfgyecha/#simulate-then-forecast).
- **Knowing which part works.** No tournament winner has published a test of its own pieces.
- **Knowing what to ask.** A perfect answer to a question nobody has is worth nothing.

### What would change my mind

I would call AI better than the best humans if it beat a *fresh* group of superforecasters, on the same questions at the same time, by more than the margin of error. FRI's new round is a start, though at 200 questions it can only show a fairly big gap. [Chapter 23](#superhuman) has the full list.

I would believe AI beats markets if somebody published a year of live trades on busy markets, after costs, with an outside party keeping the record.

**Key idea.** Whoever makes the claim, ask when it was locked in and who kept the score.
{: .fc-key}

## Glossary {#glossary}

Agent
: In forecasting, a model that chooses its own next step, such as what to search for. [Chapter 7](#finding-evidence)

Backtest
: Running a system on questions that have already resolved, while trying to hide the answers from it. [Chapter 12](#testing-a-forecaster)

Base rate
: How often this kind of thing usually happens. The place to start before looking at what is special about the case. [Chapter 6](#asking-the-question)

Belief state
: A short, structured note that a model must rewrite after every step: its current probability, the evidence for and against, and what it still doesn't know. [Chapter 7](#finding-evidence)

Benchmark
: A shared set of questions used to rank different systems. [Chapter 12](#testing-a-forecaster)

Brier score
: The average squared gap between the probability you gave and what happened. 0 is perfect, and always saying 50% gives 0.25. [Chapter 1](#brier-score)

Calibration
: Whether your percentages match reality: of the things you call 70% likely, about 70% should happen. [Chapter 2](#calibration)

Ensemble
: Several forecasts combined into one, usually by averaging. [Chapter 8](#combining-forecasts)

Extremizing
: Pushing a probability away from 50%, to correct a system that is too timid. [Chapter 9](#correcting-the-number)

Frontier model
: One of the strongest general-purpose AI models at a given time. [Chapter 11](#training-a-forecaster)

Leakage
: Information from after the event getting into a test that was supposed to know only the past. [Chapter 12](#testing-a-forecaster)

Liquidity
: How easily you can buy or sell in a market without moving the price. A busy market with many traders is liquid, a quiet one is thin. [Chapter 4](#prediction-markets)

Log-odds
: The natural logarithm of p / (1 − p). It turns a probability into a number with no upper or lower limit, which is easier to stretch and average. [Chapter 9](#correcting-the-number)

Odds multiplier
: How much one piece of evidence raises or lowers the odds. 2 doubles them and 0.5 halves them. Statisticians call it a likelihood ratio. [Chapter 6](#asking-the-question)

Platt scaling
: A two-number formula that corrects a system's probabilities, using its own past record. [Chapter 9](#correcting-the-number)

Prediction market
: A market where people trade contracts that pay out if an event happens, so that the price works as a forecast. [Chapter 4](#prediction-markets)

Proper score
: A scoring rule under which your best strategy, on average, is to say what you really believe. The Brier score is one. [Chapter 11](#training-a-forecaster)

Reinforcement learning (RL)
: Training a model by letting it try, rewarding good results and repeating. In forecasting the reward is a score such as the Brier score. [Chapter 11](#training-a-forecaster)

Research agent
: A model that chooses its own next search from what it has just read. [Chapter 7](#finding-evidence)

Resolution
: Two meanings. In scoring, it is how well your numbers separate what happens from what doesn't. For a question or a market, it is the moment the answer is settled. [Chapter 2](#calibration)

Retrieval
: Searching for news, data and documents and putting them in front of a model before it answers. [Chapter 7](#finding-evidence)

Rollout
: One complete attempt at a question during training, searches included. [Chapter 11](#training-a-forecaster)

Scaffold
: The code around a model that decides what it does in which order and gives it tools. [Chapter 5](#how-ai-forecasting-works)

Superforecaster
: One of the people the Good Judgment Project picked as its most accurate forecasters, roughly the top 2%. [Chapter 3](#human-forecasters)

## Common questions {#faq}

<details markdown="1"><summary>Is AI better than superforecasters?</summary>

On short, clear questions the two can no longer be clearly separated, and AI has not been shown to be better. On ForecastBench on 31 December 2026, the best AI system scored 68.0 and the superforecaster median was 67.3, which is too close to separate. The human forecasts date from July 2024, and a fresh human round has not been published yet. See [chapter 16](#ai-vs-humans).

</details>

<details markdown="1"><summary>Can ChatGPT or Claude forecast events?</summary>

ChatGPT and Claude will give you a probability if you ask, and with web search the number can be sensible. A model given one prompt does clearly worse than a full system, though. On Metaculus's test, with one prompt and a set of news articles, the best listed model scores about 16, against 34 for professional forecasters, though the newest models aren't listed. Turn on search, ask several times, and average the answers.

</details>

<details markdown="1"><summary>Can AI beat prediction markets?</summary>

AI has not convincingly beaten busy prediction markets live and after costs. In a live test on 506 US midterm races, all seven models did worse than Polymarket. In new markets with little trading, one company's own backtest, in which the model could see the price, found its model closer to the outcome than the price in 84% of cases at the open. See [chapter 17](#ai-vs-market).

</details>

<details markdown="1"><summary>What is holding AI forecasting back: data, compute or smarter models?</summary>

Mostly data, of one kind: separate questions with known answers and no leaks, both to train on and to prove a win. That is my reading of the evidence, not a tested result. Better search helps a forecast today, smarter models help slowly, and compute isn't the limit when making a forecast. [Chapter 22](#blockers) has the evidence for and against.

</details>

<details markdown="1"><summary>How do you build an AI forecasting bot?</summary>

Start from Metaculus's free template bot, which searches once, asks a model five times and, for a yes/no question, takes the median. Then add a search loop in which the model picks its next query, a second family of model, and a log of every number. Test each further addition on questions with frozen evidence before you keep it. [Chapter 15](#what-moves-accuracy) has the full recipe.

</details>

<details markdown="1"><summary>What is a good Brier score?</summary>

A good Brier score is one that beats other forecasters on the same questions. On the usual 0 to 1 scale, 0 is perfect and always saying 50% gives 0.25, so anything above 0.25 is worse than a shrug. Hard questions push everybody's score up. Some older papers use a 0 to 2 scale, which doubles the number for yes/no questions.

</details>

**Read next:** [Part 3, how AI simulation works](/drafts/how-ai-simulation-works-cfgyecha/), or go back to [Part 1, the introduction](/drafts/ai-forecasting-gzqglguo/).
{: .fc-key}

## References {#references}

### Human forecasting

- Brier (1950), [Verification of forecasts expressed in terms of probability](https://journals.ametsoc.org/view/journals/mwre/78/1/1520-0493_1950_078_0001_vofeit_2_0_co_2.xml)
- Tetlock and Gardner (2015), *Superforecasting* ([publisher's excerpt](https://www.abebooks.com/9780804136693/Superforecasting-Art-Science-Prediction-Tetlock-0804136696/plp))
- Tetlock et al. (2014), [Forecasting tournaments: tools for increasing transparency and improving debate](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2014---forecasting-tournaments-tools-for-increasing-transparency-and-improving-debate.pdf)
- Mellers et al. (2014), [the first results of the IARPA tournament](https://escholarship.org/content/qt4rg4n9vr/qt4rg4n9vr_noSplash_4ff67e56b3dac616e0163b75090705e6.pdf)
- Mellers et al. (2015), [the superforecasters paper](https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---superforecasters.pdf)
- Goldstein, Hartman, Comstock and Baumgarten (2015), [Good Judgment Project vs the intelligence community's prediction market](https://goodjudgment.com/wp-content/uploads/2020/11/Goldstein-et-al-GJP-vs-ICPM.pdf)
- Chang et al. (2016), [forecasting training and what it changed](https://sjdm.org/~baron/journal/16/16511/jdm16511.html)
- Benjamin, Morstatter et al. (2023), [SAGE, a hybrid of people and machines](https://arxiv.org/abs/2412.10981), *AI Magazine*
- Tetlock, Karvetski, Satopää and Chen (2024), [forecasts at 5, 10 and 25 years](https://faculty.wharton.upenn.edu/wp-content/uploads/2016/11/Long-range-subjective-probability.pdf)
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
- Halawi, Zhang, Chen and Steinhardt (2024), [Approaching Human-Level Forecasting with Language Models](https://arxiv.org/abs/2402.18563)
- Schoenegger, Tuminauskaite, Park and Tetlock (2024), [Wisdom of the Silicon Crowd](https://arxiv.org/abs/2402.19379)
- Phan et al. (2024), [LLMs are superhuman forecasters](https://safe.ai/blog/forecasting), and [FutureSearch's reply](https://www.lesswrong.com/posts/uGkRcHqatmPkvpGLq/)
- Karger et al. (2024), [ForecastBench](https://arxiv.org/abs/2409.19839)
- Turtel et al. (2025), [reinforcement learning on outcomes](https://arxiv.org/abs/2505.17989)
- Paleka, Goel, Geiping and Tramèr (2025), [Pitfalls in evaluating language model forecasters](https://arxiv.org/abs/2506.00723)
- Schoenegger, Jones, Tetlock and Mellers (2025), [on prompting for forecasts](https://arxiv.org/abs/2506.01578)
- Alur, Stadie, Kang et al. (2025), [AIA Forecaster](https://arxiv.org/abs/2511.07678), Bridgewater
- Schneider and Schramm (2025), [on debate between models](https://arxiv.org/abs/2512.22625)
- Li et al. (2026), [InfoDelphi, on giving agents different evidence](https://arxiv.org/abs/2607.01661)
- Barrera-Lemarchand, Sigman and Navajas (2026), [on discussion among models](https://arxiv.org/abs/2609.22497)
- Yuan, Ding and Vlachos (2025), [EvolveCast, on updating](https://arxiv.org/abs/2509.23936)
- Paleka et al. (2024), [consistency checks](https://arxiv.org/abs/2412.18544)
- Zhang and Stadie (2026), [one fake article](https://arxiv.org/abs/2611.15102), and Lu and Zhang (2026), [on poisoned news](https://arxiv.org/abs/2609.22246)
- Karvetski et al. (2026), [on judging written reasons](https://arxiv.org/abs/2606.30987)
- Wu et al. (2026), [CUSP, on forecasting research results](https://arxiv.org/abs/2605.22681)
- Gu, Kagan, Sun, Wu and Xu (2026), [When do prophets profit in prediction markets?](https://arxiv.org/abs/2607.06166)
- Nel (2025), [KalshiBench](https://arxiv.org/abs/2512.16030)
- Mostafa, Shastri and Lee (2026), [TimeSeek](https://arxiv.org/abs/2604.04220)
- Bosse et al. (2026), [on researching sub-questions first](https://arxiv.org/abs/2601.22444), FutureSearch
- Jeen, Aitchison and Mantic, with Thinking Machines (March 2026), [Training LLMs to Predict World Events](https://thinkingmachines.ai/news/training-llms-to-predict-world-events/)
- Zhang et al. (2026), [Prediction Arena](https://arxiv.org/abs/2604.07355)
- Mantic (September 2026), [Backtesting against Polymarket](https://blog.mantic.com/p/backtesting-against-polymarket)
- Mantic, with Thinking Machines (November 2026), [Training a scalable forecasting agent](https://thinkingmachines.ai/news/training-a-scalable-forecasting-agent/)
- Tao, Li and Fan (2026), [ForecastGym](https://arxiv.org/abs/2611.23045)
- Watson, Cho, Huyen, Jabarian and Mireshghallah (2026), [SwingState](https://arxiv.org/abs/2612.17741)
- FRI (July 2026), [AI models have likely reached parity](https://forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity)
- Good Judgment (2026), [What ForecastBench Doesn't Measure (Yet)](https://goodjudgment.substack.com/p/what-forecastbench-doesnt-measure) and [Not So Fast](https://goodjudgment.substack.com/p/not-so-fast)
- Metaculus (2026), [summer pros vs bots results](https://www.metaculus.com/notebooks/46787/futureeval-summer-2026-results/), [summer cup winners](https://www.metaculus.com/notebooks/45734/announcing-the-metaculus-cup-summer-2026-winners/) and [What 11 analyses say](https://www.metaculus.com/notebooks/43363/ai-forecasting-in-2026/)

### Building and training forecasters

- Bereket and Leskovec (2025), [on training and overconfidence](https://arxiv.org/abs/2508.11800)
- Turtel et al. (2026), [Future-as-Label](https://arxiv.org/abs/2601.06336) and [on which scoring rule to train with](https://arxiv.org/abs/2608.28482), Lightning Rod Labs
- Chandak, Goel et al. (2026), [OpenForecaster](https://arxiv.org/abs/2512.25070)
- FutureSearch (2026), [BTF-2, a test on frozen web pages](https://arxiv.org/abs/2604.26106)
- Murphy (2026), [BLF](https://arxiv.org/abs/2604.18576)
- FutureWorld (2026), [training on live questions](https://arxiv.org/abs/2604.26733)
- FutureSim (2026), [replaying three months of news](https://arxiv.org/abs/2605.15188)
- Mantic (2026), [on mixing trained and frontier models](https://arxiv.org/abs/2606.29661)
- Cao et al. (2026), [AuditForecast](https://arxiv.org/abs/2609.05905)
- Tiwari, Bandaru and Ji (2026), [When do language models add value?](https://arxiv.org/abs/2609.12101)
- Ye, Wang et al. (2026), [Forecast-Dojo](https://arxiv.org/abs/2609.28876)
- Afifi et al. (2026), [Do Your Own Research](https://arxiv.org/abs/2610.01955)
- Ye et al. (2026), [AlphaBet](https://arxiv.org/abs/2610.22684)
- Dhawka, Wilson and Head (2026), [interviews with prize-winning bot builders](https://arxiv.org/abs/2611.12834)
- Yuan, Alur, Raghavan and Shah (2026), [the reconciler](https://arxiv.org/abs/2611.17735), Bridgewater
- DeepForecaster (2026), [training with a judge that can't see the outcome](https://arxiv.org/abs/2611.27286)
- Merrill, Lee and Karger (2026), [Is Capability a Liability?](https://arxiv.org/abs/2605.22672), FRI
- Razin et al. (2026), [on reading the number from inside a model](https://arxiv.org/abs/2612.19335)
- d'Aliberti et al. (2026), [Can Language Models Forecast Inductively?](https://arxiv.org/abs/2612.33534)
- Agrawal (2026), [on how long a correction lasts](https://arxiv.org/abs/2612.37000)
- Lopez-Lira, Tang and Zhu (2025), [on models remembering the answer](https://arxiv.org/abs/2504.14765)
- El Lahib et al. (2026), [on leaky date filters](https://arxiv.org/abs/2602.00758), and Li et al. (2026), [on asking a model to pretend](https://arxiv.org/abs/2601.13717)
- Lee, Merrill, Rocha and Karger (2026), [forecasting in simulated worlds](https://arxiv.org/abs/2611.35160), FRI
- Metaculus (2026), [bot survey, spring](https://www.metaculus.com/notebooks/45382/), [bot survey, fall 2025](https://www.metaculus.com/notebooks/43337/) and [a test of calibration methods](https://www.metaculus.com/notebooks/43356/)

### Limits, blockers and uses

- Satopää et al. (2021), [on noise, bias and information in human forecasts](https://faculty.wharton.upenn.edu/wp-content/uploads/2022/03/mnsc.2020.3882.pdf), *Management Science*
- Goel et al. (2010), [Prediction Without Markets](https://5harad.com/papers/pred-wo-markets.pdf)
- Salganik et al. (2020), [predicting life outcomes with 160 teams](https://pmc.ncbi.nlm.nih.gov/articles/PMC7165437/)
- Kapoor and Narayanan (2025), [AI as Normal Technology](https://knightcolumbia.org/content/ai-as-normal-technology)
- Alexander (August 2026), [Does forecasting have room at the top?](https://www.astralcodexten.com/p/does-forecasting-have-room-at-the)
- ForecastGym (2026), [why models trail the market](https://arxiv.org/abs/2611.23045)
- Vivalt (2026), [forecasting the results of economics trials](https://arxiv.org/abs/2610.38883)
- CruxBench (2026), [choosing the question that matters](https://arxiv.org/abs/2609.35879)
- FRI (2026), [when experts expect AI to pass superforecasters](https://forecastingresearch.substack.com/p/expert-and-superforecaster-forecasts)
