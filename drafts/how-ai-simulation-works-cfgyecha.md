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
- id: social-simulacra
  t: 2. Social Simulacra
- id: generative-agents
  t: 3. Generative Agents
- id: thousand-people
  t: 4. 1,000 People
- id: park-arc
  t: 5. Park since then
- id: sim-reference-pipeline
  t: 6. All the parts
- id: building-the-people
  t: 7. Building people
- id: getting-answers
  t: 8. Getting answers
- id: trained-on-people
  t: 9. Trained models
- id: agents-interacting
  t: 10. Agents talking
- id: sim-cost-and-code
  t: 11. Cost and code
- id: simulation-metrics
  t: 12. The numbers
- id: checking-a-simulation
  t: 13. Checking it
- id: how-good-is-simulation
  t: 14. How good is it?
- id: what-improves-fidelity
  t: 15. What helps
- id: simulation-recipe
  t: 16. The recipe
- id: who-builds-simulation
  t: 17. Who sells it
- id: sim-use-cases
  t: 18. Use cases
- id: sim-economics
  t: 19. The money
- id: sim-papers
  t: 20. Papers
- id: sim-researchers
  t: 21. Who to follow
- id: sim-blockers
  t: 22. Blockers
- id: sim-frontier
  t: 23. What comes next
- id: sim-what-to-build
  t: 24. What to build
- id: simulate-then-forecast
  t: 25. Joining the two
- id: getting-started
  t: 26. Getting started
- id: open-problems
  t: 27. Open problems
- id: glossary
  t: Glossary
- id: faq
  t: Common questions
- id: references
  t: References
extra: fc101
---

<p style="border:1px solid var(--line);border-radius:6px;background:var(--surface);padding:.6em .9em"><strong>Draft for review. Please don't share.</strong></p>

Updated 31 December 2026. About 103 minutes to read in full; the index is there so you don't have to.
{: .fc-meta}

<p class="fc-key"><a href="/drafts/ai-forecasting-gzqglguo/">Part 1. The introduction</a>: what each one is, why it matters, and when to use which<br>
<a href="/drafts/how-ai-forecasting-works-bwddehdh/">Part 2. How AI forecasting works</a>: scoring, building, testing, and who is ahead<br>
<strong>Part 3. How AI simulation works</strong> (you are here): building the people, checking them, and the research behind it</p>

This is the deep half on simulation: building a crowd of AI people, showing them something, and reading off what they do. It is written for somebody who wants to know how the machine works, and could build one. For what a simulation is, and how it differs from a forecast, start with [Part 1](/drafts/ai-forecasting-gzqglguo/).

Chapter 1 is the short tour. Chapters 2 to 5 go through the work of Joon Sung Park, who did more than anyone I know of to start this field. Then come the parts of the machine, how to test it, the best recipe I can put together, and what it is used for. The last third is the research: which papers to read, who to follow, what holds the field back, and where it meets forecasting.

## The short version {#short-version}

- A simulation has six steps: choose the people, describe them, show them something, collect answers, add them up, and check against real people. The last one gets skipped.
- The best study of copying real people got their exact survey answer 72.8% of the time. The people themselves managed 79.5% two weeks later. Giving everyone the most common answer gets 59.3% for free, and simple statistics on other people's answers get 72.6%.
- That study's 2024 version was famous for claims that its own authors have since dropped or corrected. If somebody quotes "85%" or "0.98" at you, they are quoting the old version.
- What helps is data close to the question. More simulated people, longer reasoning and long personas about other things mostly don't.
- Simulations are decent at telling you which way a big effect goes. They are weak at picking the best of several messages, and poor at how big the effect is, at how much people differ, and at copying one particular person.
- Ask the model for the answer before you simulate anyone. In most comparisons asking did as well or better. The two exceptions I found built their people from real records, and neither was an even match.
- What holds the field back, as I read it, is real answers close to the question. In one test, twelve extra models added the value of 1.5 real people. The real results of three other questions from the same survey added 7.
- Simulation and forecasting now share a scoreboard. Joining them has mostly not helped yet.
- Letting agents talk to each other makes the best demos. In the tests I found, it hasn't bought accuracy overall. The famous million-agent social network has not been compared with a real event.
- I found no accuracy claim from a simulation company that somebody unconnected has reproduced.

<details open id="contents"><summary>Contents</summary>
<div>
<div><p class="fc-part">The basics</p><ol>
<li><a href="#how-simulation-works">1. How does an AI simulation work?</a></li>
</ol></div>
<div><p class="fc-part">Joon Sung Park, paper by paper</p><ol>
<li><a href="#social-simulacra">2. Social Simulacra (2022): can a model fill an empty forum?</a></li>
<li><a href="#generative-agents">3. Generative Agents (2023): what is inside one agent?</a></li>
<li><a href="#thousand-people">4. 1,000 People (2024 to 2026): can you copy a real person?</a></li>
<li><a href="#park-arc">5. Training, a thesis and a company: where has Park's work gone?</a></li>
</ol></div>
<div><p class="fc-part">How to build one</p><ol>
<li><a href="#sim-reference-pipeline">6. What are the parts of the machine?</a></li>
<li><a href="#building-the-people">7. Building the people</a></li>
<li><a href="#getting-answers">8. Getting answers and adding them up</a></li>
<li><a href="#trained-on-people">9. Can you train a model to be a person?</a></li>
<li><a href="#agents-interacting">10. What happens when agents talk to each other?</a></li>
<li><a href="#sim-cost-and-code">11. What does it cost, and what can you run?</a></li>
</ol></div>
<div><p class="fc-part">Does it work?</p><ol>
<li><a href="#simulation-metrics">12. Which numbers should you ask for?</a></li>
<li><a href="#checking-a-simulation">13. How do you check a simulation?</a></li>
<li><a href="#how-good-is-simulation">14. How good are simulations today?</a></li>
<li><a href="#what-improves-fidelity">15. What has been shown to help, and by how much?</a></li>
<li><a href="#simulation-recipe">16. The recipe at the end of 2026</a></li>
</ol></div>
<div><p class="fc-part">Who does it</p><ol>
<li><a href="#who-builds-simulation">17. Who builds and uses simulation?</a></li>
<li><a href="#sim-use-cases">18. What is it used for, and does it work there?</a></li>
<li><a href="#sim-economics">19. The biggest developments, and the money</a></li>
</ol></div>
<div><p class="fc-part">The research frontier</p><ol>
<li><a href="#sim-papers">20. Which papers should you read?</a></li>
<li><a href="#sim-researchers">21. Who should you follow?</a></li>
<li><a href="#sim-blockers">22. What is holding simulation back?</a></li>
<li><a href="#sim-frontier">23. What comes next?</a></li>
<li><a href="#sim-what-to-build">24. What could you build?</a></li>
</ol></div>
<div><p class="fc-part">Where simulation meets forecasting</p><ol>
<li><a href="#simulate-then-forecast">25. Are simulation and forecasting becoming one field?</a></li>
</ol></div>
<div><p class="fc-part">Your turn</p><ol>
<li><a href="#getting-started">26. How do you get started?</a></li>
<li><a href="#open-problems">27. What is still unsolved?</a></li>
</ol></div>
<div><p class="fc-part">At the end</p><ol>
<li><a href="#glossary">Glossary</a></li>
<li><a href="#faq">Common questions</a></li>
<li><a href="#references">References</a></li>
</ol></div>
</div>
</details>

<p class="fc-part">The basics</p>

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

The first two ask people one at a time, like a survey. The third lets them influence each other, like a town. The next four chapters follow the researcher who tried all three. After that, [chapter 7](#building-the-people) is about the first two and [chapter 10](#agents-interacting) about the third.

**Key idea.** Choose the people, describe them, show them something, count, and then check. The last step is the one that gets skipped.
{: .fc-key}

<p class="fc-part">Joon Sung Park, paper by paper</p>

## 2. Social Simulacra (2022): can a model fill an empty forum? {#social-simulacra}

Social Simulacra showed that a language model could fill an online community that doesn't exist yet with believable people. It is where Joon Sung Park's line of work on simulated people starts, and it asked the easiest version of the question: does this *look* real?

Say you are designing a new forum. You write the rules and decide whom to invite. Five testers won't show you what happens with a thousand members, because trolls and pile-ons need a crowd. By the time the crowd arrives, the damage is done.

### How it works

The [paper](https://arxiv.org/abs/2208.04024), from Stanford and Google, built a tool called SimReddit. It is a chain of prompts, where the output of one call feeds the next. The model was GPT-3, from before chatbots.

{% include fc101/social-simulacra.html %}

1. **You give it** the goal of the forum, the rules, and 10 short descriptions of members.
2. **It invents more people**, 1,000 by default, in the same style.
3. **It writes posts.** Each prompt describes the member, the forum and the rules.
4. **It writes replies.** Ordinary code flips a weighted coin to decide if there is another reply, and a thread can't run much past eight. Half the time the next speaker is new, and half the time it is somebody already in the thread.

Two buttons sit on top. *WhatIf* swaps one person in a thread, a troll for instance, and writes what follows again. *Multiverse* runs the same thing again to get a different outcome.

There is no memory. A member doesn't know what they posted yesterday. The rules are only a nudge as well: nothing blocks a post that breaks them, because rule-breaking is what the designer wants to see.

### What it showed

The team rebuilt 50 real subreddits from their descriptions alone. Then 200 people saw pairs of threads, one real and one generated, and picked the real one.

| Compared with a real thread | How often people picked wrong |
|---|---|
| The full system | 41% |
| Without the invented members | 33 to 34% |
| Threads written by paid people | 32% |
| Without the description of the forum | 21% |

Guessing would give 50%, so people could still tell, but only just. The surprise is in the last row. Telling the model *what the place is for* mattered more than telling it *who is speaking*.

In a second test, 16 designers tried the tool, and 15 of them changed their design after seeing something go wrong. There was no comparison group, so an hour with a colleague might have done the same.

### What it doesn't show

It doesn't show that a real community would go the same way. The authors say so themselves. A [later study](https://arxiv.org/abs/2508.21740) by others asked that harder question, with a similar design on a real forum called Voat. The number of posts and users came out about right. My reading is that this is because those rates had been set from data. The tone was off: opening posts were almost four times as toxic as the real ones.

You can't see that by reading one thread. You have to count over the whole forum.

**Key idea.** "Looks real" and "is right" are different tests. The first paper only took the first one, and said so.
{: .fc-key}

## 3. Generative Agents (2023): what is inside one agent? {#generative-agents}

Generative Agents is the paper with the small town, and its real contribution is a design for memory. An agent writes down everything that happens to it, looks up what matters now, thinks about it now and then, plans its day, and acts.

The [paper](https://arxiv.org/abs/2304.03442) put 25 agents in a game town called Smallville for two days. A chatbot can stay in character for one conversation. The question was whether an agent could hold together over two days of waking up, working and meeting people.

The obstacle is practical. The full history of an agent doesn't fit in a prompt, and a prompt full of trivia gives bland answers. So most of the paper is about *what to put in the prompt*.

### The loop

Follow the arrows from the world, round through memory, and back to the world.

{% include fc101/agent-loop.html %}

**Remember.** Everything goes into one long list, the <dfn>memory stream</dfn>. Each entry is a sentence with two times on it: when it was made and when it was last used. The model rates each one from 1 (brushing teeth) to 10 (a break-up).

**Look up.** Before each decision, code scores every memory and keeps the best ones that fit:

```
score = recency + importance + relevance
```

- **Recency:** 0.995 for each game hour since it was last used, multiplied together. After a day that is about 0.89.
- **Importance:** the 1 to 10 rating.
- **Relevance:** how close in meaning the memory is to the current question.

Each part is first stretched to run from 0 to 1, so that they count equally. Closeness in meaning comes from an <dfn>embedding</dfn>, a list of numbers that stands for what a sentence says.

**Reflect.** When the ratings of recent events add up to more than 150, two or three times a day, the agent stops to think. The model reads its latest 100 memories, asks three big questions about them, and writes five conclusions, each pointing to the memories behind it. Those go back into memory. Later conclusions can build on earlier ones.

**Plan.** Ask a model every half hour "what now?" and it eats lunch at 12:00, 12:30 and 1:00. So the agent plans from coarse to fine: the day in five to eight chunks, then hours, then pieces of 5 to 15 minutes.

**Act.** At each step the agent sees what is nearby and decides whether to carry on or react. If it reacts, the rest of the plan is rewritten.

### A worked lookup

The agent is asked what is going on in town. It has four memories and room for two. (I made up the inputs. The arithmetic is the paper's.)

| Memory | Recency | Importance | Relevance | Score |
|---|---|---|---|---|
| Brushed teeth, 1 hour ago | 1.00 | 0.00 | 0.00 | 1.00 |
| Rent is due on Friday, 30 hours ago | 0.36 | 0.71 | 0.58 | **1.65** |
| Planning a party at the cafe, 6 hours ago | 0.88 | 1.00 | 1.00 | **2.88** |
| Sam is running for mayor, 48 hours ago | 0.00 | 0.86 | 0.50 | 1.36 |

The party and the rent go into the prompt. The election doesn't, and the agent will answer as if it had never heard of it. That happened in the real run too: one agent had been told about the election and said it hadn't.

### The code is not the paper

If you plan to copy this design, read the [released code](https://github.com/joonspk-research/generative_agents), because it does something else. It weights recency 0.5, relevance 3 and importance 2. And its recency runs backwards: the *oldest* memory gets the top score. An outsider [reported this](https://github.com/joonspk-research/generative_agents/issues/212) in November 2026 and found that fixing it changed about a third of the memories picked. With those settings, my example picks the mayor and drops the rent.

The code came out three months after the paper, so nobody outside can say whether the published run used it. The lesson for your own build is cheap: write one test in which two memories differ only in age.

### The two tests

**Interviews.** Each agent was asked 25 questions. Then 100 people watched a replay of its life and ranked five sets of answers by how believable they were. The scores work like ratings in chess, so only the gaps matter.

| Version | Rating |
|---|---|
| Full system | 29.89 |
| No reflection | 26.88 |
| No reflection or planning | 25.64 |
| A paid person writing in character | 22.95 |
| No observation, reflection or planning | 21.21 |

Every part helped, on this measure. I found nobody who has repeated the test, so it is still the authors' own. And the human in the table was one crowdworker per agent, which the authors call a basic comparison.

**The party.** One agent, Isabella, was going to throw a Valentine's party. By the end of two days 13 of the 25 knew about it, counting Isabella, and five guests turned up. News of Sam's run for mayor went from one agent to eight.

This is the part everyone remembers, so it's worth being exact about. In the [starting file that was released](https://github.com/joonspk-research/generative_agents/blob/main/environment/frontend_server/storage/base_the_ville_n25/personas/Isabella%20Rodriguez/bootstrap_memory/scratch.json), Isabella "is telling everyone to join the party". So the first invitations were in the prompt. What nobody scripted is who would pass the news on, who would remember it, and who would come.

It was also one run. A [modified rerun](https://arxiv.org/abs/2506.13783) by others got similar numbers: about 13 agents knew, and between six and eight came. A sharper [challenge](https://arxiv.org/abs/2608.11215) used no agents at all. Two small formulas on a network of 25 people gave 11.4 who heard and 4.5 who came. How many people each agent knows may explain most of that number.

### What went wrong in the town

The paper is open about it. Agents failed to look up things they knew, and made up details. They walked into shops after closing time. And they were too polite: formal with their own spouses, and bad at saying no.

The last one matters most for simulation. Real people refuse, ignore and argue. A town where nobody says no will overstate how well an idea spreads.

It was slow and expensive as well. Two game days with 25 agents took several real days and "thousands of dollars".

**Key idea.** The loop is worth copying: store, look up, reflect, plan, act. But it was scored on whether people found it believable, and there were no 25 real people to compare it with.
{: .fc-key}

## 4. 1,000 People (2024 to 2026): can you copy a real person? {#thousand-people}

You can copy part of a real person: about two thirds of the way from a free guess to the person's own consistency, on survey questions. That is the result of the best study I know of, and it exists in four versions that don't all say the same thing.

The question changed here. Smallville's agents were invented, so there was no right answer. In [this study](https://arxiv.org/abs/2411.10109), each agent stands for somebody who was interviewed, and you can check what that person said.

### How it was built

Follow the three bands: collect, build, score.

{% include fc101/interview-to-twin.html %}

**Collect.** Americans, recruited to roughly match the country on age, sex, region and so on, talked to an AI interviewer for two hours. (1,458 finished the first round. The study is about the 1,052 who also came back for the second.) The interviewer had 99 scripted questions, from their life story to their views on politics. Two model calls ran behind it. One kept short notes on the person, and the other read the notes and decided whether to ask a follow-up. It asked about 82 per person, and people spoke about 6,500 words each.

Then they took a survey, a personality test, five economic games and five experiments. About two weeks later they did all of it again, except the interview.

**Build.** In the 2024 version, the agent was the whole transcript in a prompt, plus notes written by four pretend experts, such as a psychologist and an economist. The 2026 version is simpler: the transcript, or the survey answers, or both, and a short instruction to answer as this person. The expert notes were dropped because they no longer helped. The question being tested, and anything close to it, is taken out first.

**Score.** Did the agent give exactly the answer the person gave, on 150 survey questions? Look at where the bars start, not only at who comes first.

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

The last row is the other half. People don't agree with *themselves* all the time. This is called the <dfn>retest</dfn> score, and it is a sensible ceiling. So the real race runs from 59.3 to 79.5, and the best prompt covers about two thirds of it.

### Where "85%" came from

You may have seen this study quoted as "85% accurate". That comes from the 2024 version, on a slightly different set of questions. Agents matched 69% of answers, people matched themselves 81% of the time, and 69 divided by 81 is 0.85.

The idea is fair: don't blame the agent for answers the person would change. But see what it hides. On the 2026 numbers, the free guess scores 59.3 / 79.5, which is 0.75. Knowing nothing about you gets "75%". The whole contest is squeezed into the space between 0.75 and 1.

### What changed in version 4

Version 4 came out on 16 November 2026, with a newer model and corrected analysis. Its authors deserve credit for printing the corrections. Many articles still quote the old claims.

| The 2024 version said | The 2026 version says |
|---|---|
| Interviews beat surveys | A tie: 69.4% and 69.3% |
| Interviews reduce racial bias | Reversed. The accuracy gap between racial groups is *wider* with interviews: 3.6 points, against 1.8 |
| Simulated effect sizes track real ones, r = 0.98 | A formula error. Corrected for the same agents, 0.68. The newer model gets 0.91. With only five experiments, the range is so wide that neither says much |
| 85% as the headline | Raw accuracy first, plus eight ways a crowd can be wrong |

(*r* is a correlation. 1 means two things move together perfectly, 0 means knowing one tells you nothing about whether the other is high or low, and −1 means they move in opposite directions.)

The authors say the corrections don't change their main results.

### Where it is still weak

**Games.** For the five economic games, such as splitting money with a stranger, richer data gave no clear gain. (One of the five paid real money.) Giving everyone the average had about the same error.

**Size.** In the five experiments, the agents mostly got right *whether* there was an effect. But they typically made it about five times too large, even with the interview and the survey together. With demographics alone it was eight times.

**Simple statistics.** A standard machine-learning model, trained on other people's answers to the same questions, scored 72.6%. That is level with the best prompt. It needs real answers to each question, so it can't help with a new one.

### Eight ways a crowd can be wrong

This is the new idea in version 4, and I think it is the most useful one. A crowd can match many individuals and still be a bad crowd: too similar, too neatly sorted by politics, too consistent. The paper measures eight such <dfn>distortions</dfn>, and asks how much of each goes away when agents know more than demographics.

{% include fc101/distortions.html %}

With interview and survey together, about half of the typical gap closes. Effect sizes improve but stay bad. Being too rational in games doesn't improve at all.

### Who checked it?

I found no exact repeat by outsiders. The transcripts are closed, for good privacy reasons, so the interview part can't be rerun on the same people. The nearest outside tests are smaller and less kind. In [one](https://arxiv.org/abs/2605.29458), 46 people had an hour-long AI interview, and their agents scored 40.0% on moral dilemmas. The most common answer scored 40.7%.

[Another group](https://arxiv.org/abs/2609.13995) aimed at the scoring: a ratio to the ceiling hides the distance from the floor.

Three of the authors, Park, Percy Liang and Michael Bernstein, co-founded Simile, which sells simulations. Version 4 says so. It also says the interviews will never be used commercially.

**Key idea.** 72.8% with everything, 59.3% for free, 79.5% for the person themselves. Never quote one of these without the other two.
{: .fc-key}

## 5. Training, a thesis and a company: where has Park's work gone? {#park-arc}

Park's work went from asking whether agents look real, to asking whether they match real people, to training models on real people. As the tests got stricter, one thing dropped out: the society.

### Socrates (2025): train the model instead

[Socrates](https://arxiv.org/abs/2509.05830), with Akaash Kolluri as first author, starts from a complaint: prompted models give answers that are too alike. Can you fix that by training a small model on what people really said?

The data came from an archive of US survey experiments: 210 studies, 400,491 people and 2.9 million answers. The model saw a person's demographics, the text they were shown and the question, and learned to give that person's answer. Then it was tested on 40 studies it had never seen.

| Model | Accuracy | Distance from the real spread |
|---|---|---|
| Random guess | 61.2 | .203 |
| Qwen 14B, untrained | 72.9 | .205 |
| GPT-4o | 72.9 | .174 |
| GPT-4o with examples | 73.2 | .161 |
| **Qwen 14B, trained** | 69.5 | **.151** |
| Estimated best, from real people | | .125 |

(Here "accuracy" is one minus the average miss, as a share of the scale. For the distance, lower is better.)

Training made the *crowd* better and the *individual* worse. That sounds odd until you think about it. If you want the smallest miss per person, play safe and say something in the middle. If you want the right crowd, sometimes say something extreme. You have to choose which one you are building.

The headline gain over GPT-4o is 13%. Against GPT-4o with a few examples in the prompt, it is about 6% (my arithmetic). The paper doesn't report whether the model gets the *effects* in those experiments right.

### The thesis (2025)

Park's [dissertation](https://purl.stanford.edu/jm164ch6237) joins the papers into one argument, and says in its introduction that believability is not enough. Its new part is advice: write down what you are predicting before you run, fix the model version, report the spread over many runs, and prefer a well-chosen small sample to a huge run that only looks impressive. It also says where to go next: from single people, to tested groups, to very large simulations.

### Simile (2025 to now)

Park runs [Simile](https://www.simile.com) as chief executive, with Liang, Bernstein and Lainie Yallen as co-founders. The product is no longer the 2024 design. From what the company has said:

- The simulator it has described starts from an open model, Qwen3.5-27B, trained further on interviews, surveys and purchase records. Simile's own version isn't public, and it hasn't said if customers get the same size.
- It needs 15 to 30 minutes with each person, not two hours.
- There are two kinds of model, one for populations and one for individuals.
- A [second model](https://www.simile.com/blog/confidence) estimates how far to trust each answer.

The post on that second model is the best technical thing the company has published. It is a model of *doubt*, though. I found no published accuracy for the current simulator, and no outside check of it. [Chapter 17](#who-builds-simulation) has more.

### The arc

{% include fc101/park-arc.html %}

Follow the two bars. In 2022 and 2023 the agents interact, and nobody checks them against real people. From 2024 the agents are checked against real people, and they no longer interact. I found no paper by Park that does both.

### What Park says comes next

Park the scientist and Park the chief executive don't quite agree. The papers say the hard part left is the ways in which crowds are wrong, and that a better general model still helps: changing only the model raised the interview score by about four points. In interviews in 2026, Park has said that gains from bigger models [have levelled off](https://sequoiacap.com/podcast/simulating-humans-at-scale-similes-joon-sung-park), so models must be [trained on behaviour](https://www.latent.space/p/simile), and that the goal is whole markets and societies.

Park also still talks of predicting behaviour with ["85% plus accuracy"](https://www.generalist.com/p/a-portrait-of-eight-billion-people). The 85% was a ratio, about survey answers, in a version that has been replaced.

I'd trust the papers on what works, and the interviews on what they plan to build.

**Key idea.** Smallville had interaction without checking. The later work has checking without interaction. Whoever joins the two will have the next big paper.
{: .fc-key}

<p class="fc-part">How to build one</p>

## 6. What are the parts of the machine? {#sim-reference-pipeline}

A full simulation has about a dozen parts: a source of people, a model that plays them, a way to collect answers, and a lot of checking around it. Most published systems leave several of these out, and the missing ones are usually the checks.

This part of the post is written for someone who would like to build one. If that isn't you, look at the picture and skip to [chapter 12](#simulation-metrics).

### The reference pipeline

Trace the main line from the question to the decision first. Then look at the dotted arrows, because that is where the quality comes from.

{% include fc101/sim-reference-pipeline.html %}

| Part | What it does | Chapter |
|---|---|---|
| 1. Question | Fixes the decision, the people and the exact wording | 1 |
| 2. Population frame | A census, a panel or a customer list, with real proportions | 7 |
| 3. Sample | Draws or copies people from the frame | 7 |
| 4. Agent | Turns a person's data into a prompt, a memory or a model | 3, 7 |
| 5. Fine-tuning (optional) | Trains the model on real people's answers | 9 |
| 6. Environment | Shows the question, or a world | 10 |
| 7. Collect | Takes an answer, or lets the agent act (7b) | 8 |
| 8. Add up | Weights, averages and measures the spread | 8 |
| 9. Correct (optional) | Fixes the total with a few real answers | 8 |
| 10. Lock | Stores the prediction with a date | 13 |
| 11. Compare | Scores it against real people | 13 |
| 12. Dull baselines | The scores to beat | 12 |
| 13. Use | Only for this kind of question | 16 |

### Five things that can stand for a person

The picture hides one big choice: what *is* the simulated person?

| Design | The person is | Do they interact? | Example |
|---|---|---|---|
| Silicon sample | A few traits in a prompt | No | Out of One, Many |
| Digital twin | One real person's interview or answers in a prompt | No | 1,000 People |
| Trained respondent | A model's weights, shaped by many real people | No | Socrates, Centaur |
| Simulated society | A character with memory and plans | Yes | Smallville, OASIS |
| No people at all | Nothing. You ask the model for the total | No | "Direct" entries in contests |

The last row belongs in every comparison. It is the cheapest, and often the hardest to beat.

### Survey mode and world mode

Part 6 can be two very different machines. In <dfn>survey mode</dfn>, everybody answers the same question alone. In <dfn>world mode</dfn>, agents see each other's actions, and a clock decides who moves next.

| | Survey mode | World mode |
|---|---|---|
| Who acts when? | All at once. Order doesn't matter | A clock or a narrator decides, and order can change the result |
| What is stored? | Nothing between questions, unless you ask for it | Memory, relationships, the state of the world |
| Model calls, at most | People × questions × repeats | People × steps × calls per step |
| Random error | Shrinks as you add people | Can grow, because an early accident steers what follows |
| Usually checked against | A real survey or experiment | A general pattern, or by eye |

One mistake to avoid: a town of 1,000 agents run once is *one* observation of a town, not 1,000. To compare two policies in world mode, run each many times from the same start and report the spread.

**Key idea.** Start in survey mode. Go to world mode only when the question is about people affecting each other.
{: .fc-key}

## 7. Building the people {#building-the-people}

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

### Where do the descriptions come from?

| Source | Example | What to know |
|---|---|---|
| Census rows | Age, sex, region, income | Right proportions, and almost nothing about the individual |
| Census plus a model that writes prose | [Nemotron personas](https://huggingface.co/datasets/nvidia/Nemotron-Personas-USA), 1 million records, free | Ready-made. Some traits are assumed to be independent of each other |
| An interview | Park's two hours | Reasons and a life story. Expensive to collect |
| A long survey | [Twin-2K-500](https://arxiv.org/abs/2505.17479): 2,058 people, 500 questions, $37 each | Free to download, and people were asked again two weeks later |
| Records of behaviour | Purchases, clicks, votes | What people did, not what they say. Mostly private |

### How much must you know about someone?

Knowing age, sex and region barely helps with the individual. In [Park's study](#thousand-people), demographics added one point to a free guess, and an interview or a survey added ten.

But more is not always better. A Columbia group took the 500 answers above, built twins, and tested them on 19 *new* studies. The paper is called [Digital Twins are Funhouse Mirrors](https://arxiv.org/abs/2509.19088), and *Science Advances* published it in September 2026. The correlation between a twin and its person was about 0.20, against 0.15 with demographics alone. On accuracy, 500 answers bought nothing you could measure: 74.8% against 74.6%.

Why does rich data help in one study and not the other? My reading is that what counts is having information *close to the question*. If you want to know whether someone will buy oat milk, one question about what they put in their coffee beats 500 about politics.

Two more studies fit this. In [one with 3,063 people](https://arxiv.org/abs/2609.13995), demographics gave a correlation of 0.08 with people's attitudes. Adding their other attitudes from the same study took it to 0.57. In [another](https://arxiv.org/abs/2612.03130), adding 20 earlier answers to "would you buy this at this price?" clearly improved predictions of the next ones.

### Writing the person into a prompt

The order of the prompt is simple: a short instruction, then the person, then the question, then the format of the answer. Put the person first and the question last. The long part then stays the same between calls, and most providers charge much less for text they have just seen.

A few things have been tested:

- **Keep exact answers.** Turning "does not apply at all" into the prose "it does not" loses information. In most tests, raw answers beat a prose summary, by 1 to 7 points.
- **A summary that keeps the numbers is fine.** In the Columbia study, a summary a tenth as long did just as well as the full history.
- **Search helps a little.** Picking the past answers closest to the new question added [one point of exact matches](https://arxiv.org/abs/2605.10659) in a test on 500 Dutch people, and improved the spread more.
- **Take the answer out.** Remove the question you are testing, and its near-copies, from the person's data. Otherwise you are testing whether the model can read.

**Key idea.** One relevant fact beats a hundred irrelevant ones. Spend your effort on finding data near the question.
{: .fc-key}

## 8. Getting answers and adding them up {#getting-answers}

How you ask changes the result about as much as whom you ask. Ask for a probability on every option, shuffle the options, average a few prompts, and use a small number of real answers to correct the total.

### Ask for percentages, not one pick

There are three common ways to get an answer out of a model.

1. **One pick.** "Which do you choose?" Repeat and count.
2. **Look inside.** Read the probability the model gives to "A", "B" and "C" as its next word.
3. **Say the percentages.** "Give a probability for each option."

The third has won most tests. In [one](https://arxiv.org/abs/2411.05403), reading GPT-4's inner probabilities did worse than assuming every option was equally likely.

There is a fourth way for "how likely are you to buy this, 1 to 5?", where models love to say 3. Let the model answer in a sentence, then measure which of five reference sentences it is closest to. PyMC Labs and Colgate [tried this on 57 product surveys](https://arxiv.org/abs/2510.08338), and the shape of the answers became much more human: 0.88 on a scale where 1 is identical, against 0.26 for asking directly. (Their own test, about what people *said* they would buy, with reference sentences tuned on the same surveys.)

### Shuffle the options

Models have favourite positions. [One study](https://doi.org/10.1371/journal.pone.0319159) gave GPT-4 pairs where neither answer should win. It picked the first one 63% of the time, and in the worst set-up it picked one label 92% of the time. Averaging over balanced versions brought it back to 50%.

So shuffle the order and the labels. If the options are a scale, from "disagree" to "agree", reverse it and don't shuffle it.

### Average a few prompts, not a million people

The study behind the [*Nature* paper on experiments](https://www.nature.com/articles/s41586-026-10742-x) shows how much you gain by averaging different prompts. Each one had its own wording *and* described a different person, so the gain comes from both. This is the correlation with the real effects:

| Prompts averaged | 1 | 2 | 4 | 8 | 30 | 120 |
|---|---|---|---|---|---|---|
| Correlation | .64 | .68 | .75 | .80 | .83 | .84 |

Eight got most of the gain. More people don't help much either, because they are all the same model. In Park's study, agents asked twice gave the same answer 95% of the time or more. Real people manage about 80%.

And don't pay for long reasoning. In the same study, the highest effort setting cost 3.8 times as much as medium and scored the same.

### Correct with real answers

This is the step I would never skip. Take 100 real people, *drawn at random* from the group you care about. Keep their answers away from the simulator, and build their copies the same way as the rest of the crowd. Ask them the same question, look at how far off the simulation is *for those same people*, and move the total by that much.

{% include fc101/correct-with-real.html %}

Say the simulated crowd says 62% yes. For your 100 real people, their copies said 60% and they themselves said 52%. The copies were 8 points too high, so the corrected estimate is 62 − 8 = 54%.

That version trusts the simulation completely, and it is often a mistake. The better version has a dial, λ (lambda), for how much to trust it:

```
estimate = λ × crowd
         + (real − λ × copies)
```

| Trust, λ | The sum | Estimate |
|---|---|---|
| 1, full trust | 62 + (52 − 60) | 54% |
| 0.2 | 12.4 + (52 − 12) | 52.4% |
| 0, no trust | the real people alone | 52% |

The data can tell you the best setting. In [a test with 100 real answers](https://arxiv.org/abs/2510.11408), it was between 0.05 and 0.3. The numbers are sobering. Full trust made 100 real people worth about 65, because the simulation added noise. With the dial set well, they were worth 101 to 107.

So a simulation adds a little to real answers. The real answers do much more for the simulation: in that test they cut its bias from over 50% to about 5%.

### What weighting does and doesn't do

Weighting, from [chapter 7](#building-the-people), fixes *who* is in the crowd. Correcting fixes *what they say*. They are different repairs, and you may need both.

**Key idea.** A hundred real answers will tell you more than a hundred thousand simulated ones, because they can tell you that you are wrong.
{: .fc-key}

## 9. Can you train a model to be a person? {#trained-on-people}

You can train a model to act more like people, and it helps most with crowds. Training on real answers brings back the variety that chatbots lose. It doesn't reliably help a model copy one particular person.

### Why change the model?

A chatbot has been trained to be helpful, polite and right. People are often none of those. A [large comparison](https://arxiv.org/abs/2605.07632) covering 208,021 people found that models predicted people slightly better *before* they were turned into assistants, and that the gap has grown in newer generations. The effect is small, but it points the wrong way.

The usual method is <dfn>fine-tuning</dfn>: take an open model and train it a bit more on examples. A cheap form, called LoRA, freezes the model and trains a small add-on. In Park's version the add-on was 0.43% of the model.

### Four models to know

| Model | Learned from | What it learns to predict | Result, by its makers |
|---|---|---|---|
| [Socrates](https://arxiv.org/abs/2509.05830), 2025 | 2.9 million survey-experiment answers | One person's answer | Closer to the real spread than GPT-4o, on studies it hadn't seen |
| [SubPOP](https://arxiv.org/abs/2502.16761), 2025 | 3,229 poll questions, 22 US groups | A group's percentages | Distance from the real spread .138 to .094. The floor is .031 |
| [Centaur](https://doi.org/10.1038/s41586-025-09215-4), 2025 | 10.7 million choices in 160 experiments | The next choice | Beat the models that psychologists built for each task, in all but one experiment |
| [Chiron](https://arxiv.org/abs/2611.24830), 2026 | 1.4 million decisions, plus 78 rebuilt experiments | A decision, a trait, or a crowd | Error on effect sizes .224, against .798 for the model it started from |

**SubPOP has the neatest trick.** Suppose a poll says that 42% of a group answered "somewhat likely". Most people would create 100 fake respondents, 42 of whom say it. SubPOP trains the model so that its *probability* for that answer is 0.42. The poll itself is the lesson.

{% include fc101/train-on-shares.html %}

**Centaur is the most argued about.** It is very good at guessing somebody's next move when it can see their earlier ones. But when outsiders let it [act on its own](https://arxiv.org/abs/2508.07887), it was poor at producing human patterns. It also repeated lists of up to 32 digits perfectly, which people can't. And on four tasks it [kept its lead when its instructions were false or missing](https://doi.org/10.1360/nso/20250053), so much of its skill comes from patterns in past choices. It is a strong predictor in lab tasks, and not a stand-in for a person.

**Chiron is the one to watch.** Papers publish averages, and rarely the individual answers. So its team built made-up people whose totals match the published ones, and trained on those crowds. Getting the *size* of effects right is exactly where other models fail. But the result is weeks old, comes from 25 effects in eight studies, and nobody else has checked it.

### Crowd or person: choose one

In study after study, training fixed the spread and hurt the match with individuals. When the Columbia group fine-tuned its twins, the spread went from too narrow to about right. The correlation with the real person fell from 0.20 to 0.14.

An [outside analysis](https://arxiv.org/abs/2608.29455) explains it. After training, the crowd varied more, but the part of that variety which identified the person *shrank*. Random noise adds spread too.

Park's version 4 is the exception, and it is easy to see why. The model was trained on *other people's answers to the same questions*, and exact matches went from 69.0% to 75.2%. That is useful for filling holes in a survey you have already run. It says nothing about new questions.

### Does it beat a good general model?

Not automatically. [BehaviorBench](https://arxiv.org/abs/2606.24162), an outside benchmark for most of these, ranks 20 models twice. Centaur came 2nd at matching groups and 18th at matching individuals. A general model, Gemini 3.1 Pro, came 1st and 2nd.

What Centaur kept was variety: 93% of the human spread, against 53 to 70% for the best general models.

**Key idea.** Train for a crowd you will ask often. For one question, prompt a good model.
{: .fc-key}

## 10. What happens when agents talk to each other? {#agents-interacting}

When agents talk to each other they produce lifelike behaviour: news spreads, groups form, prices move. In the tests I found, it has not made the results more accurate overall.

It is easy to see why people want it. Fashion, panic and gossip don't come from people answering alone. If you want to know how a rumour spreads, you need agents who can pass it on.

### The common skeleton

Every one of these systems is the same loop. When you meet a new one, ask the six questions on the arrows.

{% include fc101/simulator-skeleton.html %}

1. **Who is each agent?** Written by hand, copied from real accounts, or made up by a model.
2. **Who acts now?** Everybody on every step, or each at their own rate.
3. **What is true now?** The state of the world, kept in ordinary code.
4. **What does this agent see?** A feed, a map, or whatever a narrator tells it.
5. **What does it try to do?** This is the call to the language model.
6. **What really happened?** Code decides, or a second model does.

### How the published systems differ

| System | How it decides who sees what | Biggest run | Biggest run checked against people |
|---|---|---|---|
| [Concordia](https://github.com/google-deepmind/concordia), Google DeepMind | A game master, as in a role-playing game | Small groups | None in the core papers |
| [OASIS](https://arxiv.org/abs/2411.11581) | Copies of the X and Reddit feeds | 1,000,000 | 3,600 users, on Reddit votes |
| [AgentSociety](https://arxiv.org/abs/2502.08691), Tsinghua | A city with streets, friends, firms and a bank | 10,000 | 1,000, in a hurricane |
| [Project Sid](https://arxiv.org/abs/2411.00114), Altera | The game Minecraft | About 1,000 | None |
| [AgentTorch](https://arxiv.org/abs/2409.10568), led from MIT | A model of disease and jobs | 8.4 million | New York's Covid cases and unemployment |
| [Light Society](https://arxiv.org/abs/2506.12078) | A network of influencers and followers | 1 billion | None |

Compare the last two columns. That is the state of this branch of the field.

{% include fc101/scale-vs-check.html %}

A few design ideas are worth stealing.

**Concordia: say what you try, not what you do.** An agent writes "I try to buy the bread". The game master checks whether there is bread and money, and says what happened. Money and stock live in code, because a language model will happily let someone spend money they don't have.

**AgentSociety: let the model choose why, and let code choose where.** The model decides that an agent wants to eat, and what kind of place. An old formula from transport planning then picks the restaurant: big places attract, distance puts people off.

**Project Sid: one decision, then act on it.** Its agents run ten thinking modules at once. To stop them saying one thing and doing another, a single controller reads a short summary, decides, and tells all the others.

### What "a million agents" means

It rarely means a million calls to a big language model at every step. These systems use three tricks.

- **Most agents are asleep.** In OASIS's million-user run, about 10,000 were active in any one step. That is sensible, since most people aren't posting right now.
- **Groups share an answer.** AgentTorch asks the model about types of people, by age and sex. If 60% of the replies for a type say "stay home", each of its members flips a coin weighted at 60%. New York City took about 400 calls per weekly decision.
- **A small model stands in.** In Light Society's billion-agent runs, a small network that had learned to imitate the language model gave all the answers.

All three are good engineering, because they make big runs affordable. Light Society also showed that its totals barely changed over five runs. *Stable* isn't *right*, though, and neither OASIS's million-user run nor Light Society's billion-agent runs were compared with a real event. (AgentTorch's was.)

When OASIS replayed 198 real rumours, with 100 to 700 users each, the error was about 30%, and the rumours didn't spread deep enough. AgentSociety's hurricane was judged by eye. Its [2026 successor](https://arxiv.org/abs/2607.11895) does give error figures, for a wildfire and a storm with 100 agents, but I found no simple "same as last week" guess beside them.

### Good openings, wrong endings

The clearest study of how agent groups behave is [SILICA](https://arxiv.org/abs/2608.28182), from August 2026. It ran 12 open models through five classic group games with known human results.

In the game where players give to a common pot, 8 of 11 models matched people in the first round. By the tenth round, none did. In four of nine models, letting players punish free riders made the group give *less*. In people it does the opposite.

It also has the best cheap test I've seen: change something that shouldn't matter. Listing the two options in the other order moved one model's cooperation by 58 points.

### Economies

Agents can also run households, trade shares and set interest rates. In [one study](https://arxiv.org/abs/2310.10436), 100 simulated households reproduced the usual link between inflation and unemployment over 20 simulated years. That sounds impressive until you learn how weak this kind of evidence is. In [another](https://arxiv.org/abs/2510.12189), the typical patterns of a stock market appeared with no language-model traders in it at all.

The most careful check I found is a [simulated Fed committee](https://conference.nber.org/conf_papers/f244384.pdf), tested on 218 real interest-rate meetings. Agents played the members, discussed, and set a rate. The average error was 8.3 basis points (hundredths of a percentage point). Always assuming no change gave 12.6. So the simulation did carry information. But the model could recall 97% of the real decisions when asked, so it may partly have been remembering.

The same team also made forecasts before some 2026 meetings. By its own count it missed April and June. It got October right, in line with what markets expected.

### Does talking help?

The Fed study ran the obvious test: take out the discussion. The error went from 8.3 to 8.0. So the talking added nothing overall. (On the 74 meetings where the rate moved, the version with discussion did slightly beat a third method, which combined the opinions by formula: 12.8 against 13.6.)

Two more tests point the same way:

- [MiroFish](https://github.com/666ghj/MiroFish), whose tagline is "Predicting Anything", went viral in 2026. In an [independent test](https://arxiv.org/abs/2608.04009) on five real events in disguise, it scored 63.1 out of 100. The plain model it runs on scored 63.4.
- In [a test of simulated group discussion](https://arxiv.org/abs/2612.12613), the error was 1.135. Asking once, with no talk, gave 0.843, and assuming that nobody changes their mind gave 0.745. So talking beat thinking alone for just as long (1.450), and lost to both simple guesses. (More than half of the people did keep their opinion. Among those who changed it, the talking agents beat the "nobody changes" rule.) Then came a neat trick: the researchers played the agents a conversation from a *different* group on the same topic. It worked just as well as their own.

Three tests are not many, and somebody may find the setting where interaction earns its keep. Rumours and fashions would be my first guess. For now, if someone shows you a beautiful animated town, ask what it scored with the talking switched off.

One result points the other way, a little. In [a replay of how news of the Higgs boson spread](https://arxiv.org/abs/2611.24517), 768 agents on the real network of who follows whom had 28% less error than the same agents on a shuffled network. So the real *structure* helped. That is a different claim from "talking helps", and it is one group's own test.

**Key idea.** Interaction makes the best demos. Where it has been tested, it hasn't bought accuracy overall.
{: .fc-key}

## 11. What does it cost, and what can you run? {#sim-cost-and-code}

A simulated person costs from under a cent to a few dollars. The code is free, and so is some of the best data. The expensive part is the real people you need to check it.

### What a simulated person costs

| Run | Cost per simulated person |
|---|---|
| A 27-question survey, all in one call ([study](https://arxiv.org/abs/2608.14079)) | $0.005 |
| The same survey, one question per call | $0.010 |
| Park's study, 244 answers, from an interview | $0.72 |
| Park's study, from interview and survey | $1.91 |
| *A real person in Park's study, second round* | *$30* |

(Model costs at list prices. The agents in Park's study also needed the first round with real people, at $60 each.)

A twin run of about 2,000 people is cheap today. With a short summary of each person (about 3,000 tokens in, 1,000 out) and one call each, I get roughly $2 on the cheapest models and $66 on Claude Opus 5.6, at December 2026 prices. With the full 500 answers in the prompt (30,000 tokens) it is $7 to $288, and in the Columbia study the summary did just as well.

Three rules keep the bill down:

- Put the person first and the question last, so the long part can be reused.
- Ask several questions in one call, after checking on a small sample that it does no harm.
- Spend what you save on real answers. At [$3.50 for a finished survey](https://www.verasight.io/pricing), 100 people cost $350.

Societies cost more, because every agent acts many times. OASIS needed 24 large graphics chips and up to a week for 60 steps with a million users.

### How many real people is it worth?

Cheap answers are not the same as information. Ask a simulator a thousand times and you get its one opinion, a thousand times.

There is a neat way to put a number on it. A random sample of real people also misses, by an amount you can calculate. So ask: how many real people would miss by as much as this simulator does?

For a yes/no question where the truth is 60%, a simulator that says 70% is worth about 24 people. One that says 65% is worth 96. One that says 63% is worth 267.

[One comparison](https://arxiv.org/abs/2611.38214) did this for 16 models. On new polls they were worth between 7 and 49 people. An older round of the same poll was worth 286. (Thirteen of the 16 were asked for the percentage directly and did not play people.)

### Code you can run

I checked that these exist and are public. I haven't run them all.

| What | Why start here |
|---|---|
| [Twin-2K-500](https://huggingface.co/datasets/LLM-Digital-Twin/Twin-2K-500) and its [follow-up data](https://huggingface.co/datasets/LLM-Digital-Twin/Twin-2K-500-Mega-Study) | Real and simulated answers side by side. You can score them without calling a model |
| [EDSL](https://github.com/expectedparrot/edsl) | A Python library for running a survey over many people and models. The best start for your own |
| [GlobalOpinionQA](https://huggingface.co/datasets/Anthropic/llm_global_opinions) | 2,556 questions with real answers by country |
| [SimBench](https://huggingface.co/datasets/pitehu/SimBench) | A ready-made exam: 0 is an even guess, 100 is perfect |
| [ppi_py](https://github.com/aangelopoulos/ppi_py) | Does the correction with real answers for you |
| [Concordia](https://github.com/google-deepmind/concordia) and [OASIS](https://github.com/camel-ai/oasis) | Small societies |
| [genagents](https://github.com/StanfordHCI/genagents) | Park's public code. It is older than the 2026 method and has no interviewer |

If you do one thing, take the first row. Pick one study, and compute how well the twins match, and how well the average answer matches. You will see the central problem of the field in an afternoon.

**Key idea.** Simulated answers are nearly free. Spend the money on finding out if they are right.
{: .fc-key}

<p class="fc-part">Does it work?</p>

## 12. Which numbers should you ask for? {#simulation-metrics}

Ask for three things: how well it matches the crowd, how well it matches the person, and how well it predicts the effect of a change. For each one, ask what a dull guess would have scored. Nearly every argument about whether simulation works comes from mixing these up.

### Matching a person

Five people answered one question on a scale from 1 to 5, and so did their copies. (Invented numbers, here and below.)

| | Ana | Ben | Cho | Dev | Eve |
|---|---|---|---|---|---|
| Real | 4 | 2 | 5 | 3 | 1 |
| Copy | 4 | 3 | 4 | 3 | 3 |

- **Exact match.** Two of five are the same: 40%.
- **Closeness.** One minus the average miss, as a share of the scale. The misses are 0, 1, 1, 0 and 2, so 0.8 on average, on a scale that is 4 wide: 80%.
- **Correlation.** Do the people who score high also have copies that score high? Here it is 0.87.

Now the dull guess: answer 3 for everybody. Closeness is 70%. So "80% accurate" is ten points better than knowing nothing. Papers and vendors often call closeness "accuracy", so always ask which one it is.

### Matching a crowd

Now 100 people pick one of five options.

| Option | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Real | 10% | 20% | 40% | 20% | 10% |
| Simulated | 0% | 10% | 70% | 20% | 0% |

The usual score is the <dfn>total variation distance</dfn>, or TVD: how many people would have to change their answer to turn one row into the other? Here it is 30 in 100. Add up the gaps (10, 10, 30, 0, 10) and halve the total.

Look at the shape too. The averages are 3.0 and 3.1, so a report that shows only the average would call this nearly perfect. But the simulated crowd has no extremes at all.

<dfn>Spread</dfn> is worth a number of its own: the variation in the simulated crowd divided by the variation in the real one. One means the same amount of variety. The usual result is well below one. Above one isn't automatically good either, because random answers vary a lot.

### Predicting an effect

This is what most buyers want. You show people five messages, and each moves opinion by some points.

{% include fc101/order-not-size.html %}

| Message | A | B | C | D | E |
|---|---|---|---|---|---|
| Real effect | 0.5 | 1.0 | −0.5 | 2.0 | 0.0 |
| Predicted | 2 | 3 | 1 | 4 | −1 |

The correlation is 0.82, which looks excellent. The typical miss is 1.64 points. (That is the root mean square error, or RMSE, which gives big misses extra weight.) Predicting *zero* for every message has a typical miss of 1.05.

So the ranking is good and the numbers are worse than saying "nothing happens". Correlation can't see this, because it ignores size. Ask for both.

This toy example is the field in miniature, as [chapter 14](#how-good-is-simulation) shows.

### The two lines around every score

A score means nothing without a floor and a ceiling.

- **The floor** is the dull guess: the most common answer for a person, last time's result for a crowd, zero for an effect.
- **The ceiling** is how well real people match themselves two weeks later, or how well two halves of the crowd match each other.

Print the raw score with both lines. Don't divide by the ceiling and print only the ratio. That is how 59% turns into 75%.

**Key idea.** Person, crowd, effect. Ask which one a number is about, and what a dull guess would score.
{: .fc-key}

## 13. How do you check a simulation? {#checking-a-simulation}

You check a simulation by comparing it with real people facing the same situation, ideally with the simulation's answer locked away before the real one exists. An experiment is to a simulation what the outcome is to a forecast.

### Against surveys and experiments

The usual test takes a survey or an experiment that has already been run, simulates the same people answering the same questions, and compares.

Four comparisons are worth asking for:

- **Against real answers.** How many points off is it?
- **Against people's own retest.** People don't agree with themselves all the time ([chapter 4](#thousand-people)), so 100% is not the target.
- **Against a dumb baseline.** Everyone gives the most common answer, or nothing changes. A simulation that loses to this is worthless.
- **Against just asking the model.** Skip the people and ask, "What will the survey say?" If that does as well, the crowd was decoration.

The weak point is the same as with backtests. If the survey was published before the model was trained, the model may simply remember it.

The checking is thinnest where agents talk to each other. In [a review of 35 such papers](https://arxiv.org/abs/2504.03274) up to March 2025, 15 were checked only by somebody's judgment of whether the result looked right.

### Against the future

Elections are the best public test, because the date is fixed and the count is official. In 2026 Verasight, a company that sells surveys of real people, [froze simulated polls](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms) for 14 US Senate races about a month before the vote. Then it waited.

Measured against the count on 5 November, the simulated polls typically missed the winning margin by 8.3 points. Real polls from the same dates missed by 6.4, and the final polls by 4.9. (All three are RMSEs, so big misses count extra.) The simulation picked 9 of the 14 winners, against 10 for the real polls from the same dates.

Here are the other locked-in tests I trust most:

- **US president, 2024.** The best success I found. [PoSSUM](https://arxiv.org/abs/2503.05529), by Roberto Cerina at the University of Amsterdam and now peer reviewed, had a model read the posts of about 1,000 real X users and fill in a survey for each, then weighted the results. Its final report, public on 31 October, got 50 of 51 states right. (Its national figure had Harris slightly ahead, and Trump won.) Of the six published AI forecasts of that election, though, four pointed to Harris.
- **Swiss referendums, November 2026.** In a [pre-registered test](https://arxiv.org/abs/2612.41197), three models typically missed by 5, 8 and 17 points. Polls missed by 2 to 4. The weighting was changed shortly before the results. With the weights registered first, the misses were 9, 11 and 17.
- **Baltimore, 2026.** The study in chapter 1. Good on order, poor on some levels.
- **Moral judgments, 2023.** Researchers asked an older model, GPT-3, to rate 60 short stories for how right or wrong they were, [filed its answers](https://osf.io/6pf3x), then asked 940 people. The [order matched almost perfectly](https://www.nature.com/articles/s41598-025-24700-6), a correlation of 0.98. Yet 53 of the 60 ratings were significantly off, because the model was too extreme. (It rated the stories directly, without playing people.)
- **One big experiment, 26 teams.** In the [Silicon Sample Benchmark](https://janpfander.github.io/llm_predictions_megastudy/), teams predicted how 16 messages would change people's trust in climate scientists. The results from 21,602 real people had been collected but not released. Chapter 14 has the scores.
- **[Social Simulation Arena](https://social-simulation-arena.com)**, led from MIT, is the first live public scoreboard I have found. Most entries are locked 48 hours before the real numbers come out. When I last had a reading, the best entries were about 22% of the way from "same as last time" (0) to perfect (100). It has since changed how it ranks people, and the results are preliminary. Entrants forecast public numbers and don't have to simulate anyone.

The pattern I see most often is the right order with the wrong numbers. In elections, simulated voters usually pick most of the winners, because most races are safe, and usually lose to polls on the margin.

Outside elections and surveys it gets thin. The clearest product case I found is a [public list of locked forecasts](https://github.com/minds-ai-co/forecast-ledger) kept by Minds, a company that sells synthetic audiences. (It isn't clear that individual people are being simulated underneath.) For the weekend of 6 to 8 November 2026 in US and Canadian cinemas, it gave *The Cat in the Hat* 35.3% of ticket revenue and *Godzilla Minus Zero* 20.0%. The real figures were 16.5% and 25.3%, so it picked the wrong winner. Minds locks forecasts of weekly music and film charts too.

Credit to them for publishing it. By the company's own count, its average error was 0.026 on what people say they intend to do and 0.191 on what they actually do. (Treat that as a hint: the second group is mostly entertainment charts, which are a different kind of question.) It marks its own work, and only a coded fingerprint of each forecast is public beforehand, so outsiders can't confirm that the numbers shown later are the ones that were locked.

Policy is thinner still. In December 2026 [12 simulated Fed members](https://github.com/vanderbilt-ai-studies/shadow-fomc), in a student project, correctly called a quarter-point rise the day before. Markets already put about 95% on it, and one plain call to an AI model passed the same tests for about an eighth of the cost.

And that was a policy *decision*. I found nobody who has publicly predicted a new policy's *effect* on people with a simulation and then checked it. Outside entertainment, I also found no such test, locked in public beforehand, for the sales of a new product, the clicks on an advert, the effect of a price, or the numbers from an A/B test (showing two versions to two random groups). That means I looked and didn't find one, not that none exists.

Two come near. Alibaba says it wrote down four sales forecasts before a randomised test, and all four held up ([chapter 25](#simulate-then-forecast)). They weren't filed in public. The other is a look back. [Amazon simulated 40 finished A/B tests](https://arxiv.org/abs/2609.01038), 20 per measure, and called the direction right in 75% of the click tests. Tests with an unclear result had been left out, which makes the direction easier to call, and an appendix prints 70% for the same number.

### What a fair test looks like

<dfn>Pre-registered</dfn> means the plan was put on record beforehand. The strongest tests also store the *predictions* before the people making them can see the answers. Here is the whole harness, put together from five published tests.

{% include fc101/validation-harness.html %}

1. **Choose the decision and one main score.** Write the pass mark down now.
2. **Tune on old studies only.** Then freeze everything: model version, prompts, settings, scoring code.
3. **Run once, and keep every raw reply.** In the Baltimore study this is what allowed an honest repair of a coding error.
4. **Lock it.** Store the predictions somewhere public with a date on it.
5. **Let real people face the same situation.**
6. **Score it** against a poll, the dull baselines and the plain model.
7. **Publish the misses** along with the hits.

Why freeze first? One [researcher tried 252 reasonable set-ups](https://arxiv.org/abs/2509.13397) on the same 85 people. The link between two attitudes came out anywhere from −0.40 to 0.78. The real one was 0.65. Anyone who may choose the set-up after seeing the answer can report almost anything.

### Extra checks for a society

If agents interact, add three more:

- **Repeat it.** Run it 20 times or more (my number, not a published rule) and report the spread.
- **Shuffle it.** Same people and same network, mixed up at random. If the result doesn't change, the detail wasn't doing anything.
- **Swap something harmless,** such as the order of the options.

I also looked for a set of three: a hidden period, a shuffled copy, and a plain question to the model. None of the societies I read about was tested with all of them.

**Key idea.** Ask if the prediction was locked before its makers could see the answer. If it wasn't, ask what stopped them from fitting it to the answers.
{: .fc-key}

## 14. How good are simulations today? {#how-good-is-simulation}

Simulations today are decent at telling which way an effect goes, when it is big. They are weak at picking the best of several similar messages, and poor at the size of an effect, at how much people vary, and at individuals. They are useful for sorting ideas, and risky for deciding how much of something to buy.

Most of the scores in this chapter come from surveys and experiments whose results already existed. The few tests locked in beforehand are in [chapter 13](#checking-a-simulation).

### Direction, size and spread

These are three different questions, and one simulation can pass the first and fail the other two. Suppose you test a new label. *Direction:* does it raise sales or lower them? *Size:* by 1% or by 10%? *Spread:* does everybody like it a little, or do a few people love it while the rest shrug?

**Direction is the good part.** A [2026 paper in *Nature*](https://www.nature.com/articles/s41586-026-10742-x) asked GPT-4 to predict 469 effects from 70 US survey experiments. The predictions had a correlation of 0.85 with the real effects. (Correlation runs up to 1 and says whether two things move together, even if the sizes are off.)

Keep one number next to it: the pooled guesses of ordinary people scored 0.84. The model also did clearly worse on 15 bigger studies that tested many treatments at once.

In [a re-run of 156 experiments](https://arxiv.org/abs/2409.00128), 73 to 81% of the main effects came out the same way. The catch is that the models also "found" effects in most of the studies where there was none.

**Picking a winner is harder.** Those tests ask whether something works at all, or compare effects across many studies. Choosing between *messages* on the same topic is what most customers want, and the best test so far says it is weak. In the contest described below, the average correlation for "which message works better" was .22, where a perfect entry would get about .53. On the main question it was .21, against .91. Its authors say models aren't ready to choose the message.

Comparing two *groups* is weak too. In [a study of 74 countries](https://doi.org/10.1038/s41562-026-02611-4), simulated people had the direction of cultural differences right 56.6% of the time, where a coin toss gets 50%. In [another](https://arxiv.org/abs/2607.26348), one model named the wrong group as most in favour in half of the US cases.

**Size is poor when people are acted out.** An <dfn>effect size</dfn> is how much difference the change made. In the *Nature* paper the predicted effects were about twice too large. In five experiments that Park's team ran, they were typically about five times too large, even for the best-informed agents. It isn't a law, though. When [2026 models read the plans of economics studies](https://arxiv.org/abs/2610.38883) and were asked for the result, with no people simulated, the sizes came out nearly right. And ordinary people exaggerated as much as GPT-4 did.

**Spread is poor too.** Simulated people are too alike inside a group, and often too different between groups. In the Columbia study, twins varied less than real people on 154 of 164 outcomes. An average can hide this. In [one replication](https://doi.org/10.1017/pan.2024.5) of a real survey the averages looked fine, but 48% of the links between who people were and what they answered came out significantly different.

### Who gets misread?

Some groups more than others. Pew Research Center built twins of its own panel members and [missed by 12 points per answer option, on average](https://www.pewresearch.org/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/). The errors were largest for Republicans, Black adults and people without a degree.

An [earlier study](https://arxiv.org/abs/2303.17548) compared models' opinions with those of 60 groups of Americans. The gap was about as wide as the one between Democrats and Republicans on climate change, and telling the model who to be didn't close it.

If your customers are well-off, online and talkative, the crowd may resemble them. If they aren't, it is more likely to be wrong, and about exactly the people you know least.

### Ask first, act second

You can use a model in two ways here. You can have it *play* 1,000 people and count, or you can just *ask* it what 1,000 people would do. Ask first. It is cheaper, and in most of the comparisons I found it did as well or better.

**How answers go together.** Are people who expect a flood more willing to leave? In [ten surveys](https://arxiv.org/abs/2612.45751), 200 simulated people missed the strength of such links by 32 points on average. Assuming there was no link at all missed by 18.5. Asking the model missed by 12.5, slightly better than 200 real people. (For plain percentages, 200 real people still beat asking.)

**Classic experiments.** In [a benchmark of 30 famous effects](https://arxiv.org/abs/2611.28854), the best model had the direction right 92% of the time when asked, and 66% when made to act it out. The studies are famous, so asking may be partly memory.

**One new experiment.** The contest with 26 teams, the [Silicon Sample Benchmark](https://doi.org/10.31234/knjpy), is the best test design I found. The teams predicted 208 effects before the results were released. (Three teams had seen some early results, and one filed two entries late. Leaving them out changes nothing.) Each square below is one entry. Count the filled ones: those beat a prediction that the messages would do nothing at all.

{% include fc101/ask-vs-act.html %}

{% include fc101/blind-contest.html %}

| Average of the entries | Asked directly | Simulated people |
|---|---|---|
| Order (correlation; the ceiling is .68) | .53 | .38 |
| Size (typical miss in points, RMSE; predicting zero gets 1.40) | 1.52 | 4.49 |

Be careful with this one. Its authors say it does *not* show that asking beats acting, because the teams that asked more often used stronger models and hints about size. Five teams did both, and their correlations were level: .44 asking and .46 acting. What it does show is overshooting. Inside those five teams, the predicted effects averaged 1.58 points when asking and 3.78 when simulating. The real ones averaged 1.05.

The contest has a dull guess too. The entries got the direction right 70% of the time. Always saying "it works" got 69%.

The entries were better at knowing *which question* would move (.48, against a ceiling of .74) than *which message* would move it (.22, against .53). The second is usually what the customer pays for.

**When acting came out ahead.** Twice, in the tests I found, and neither was an even match. On Swiss votes it beat asking for two models out of three, but most of the direct answers were collected after the vote. On Amazon's own A/B tests it was right 75% of the time against 45%, with 935 calls to the model against one. Both built their people from real records, of what people had posted or bought. That is a different thing from inventing a 45-year-old nurse.

So the crowd isn't pointless. It gives you reasons, objections and people to look at more closely. But if you want a number, it should have to beat the simple question before you pay for it.

### The dull guess, three times

If you remember one picture from this post, take this one. In each study, look for the dull rule and see how far the twins get above it, if they do.

{% include fc101/accuracy-ladder.html %}

- **Survey answers (Park).** The most common answer gets 59.3%. Decision trees with no language model, trained on other people's answers, get 72.6%. The best prompt gets 72.8%, and people themselves 79.5%.
- **The Columbia data.** An [outside team](https://arxiv.org/abs/2608.29455) scored it again, on the study's own 0 to 100 scale of closeness, over 17 tasks. Giving everybody the *average* answer got 75.6. The released twin got 72.7. (People themselves, asked again: 81.6.) The same thing happened in all four public datasets they tried.
- **Groceries.** In [a study that asked "would you buy this at this price?"](https://arxiv.org/abs/2612.03130), ignoring the person reached 86% of the human retest score. The released GPT-4.1 twin reached 85%. The authors' own small model reached 92%, and a simple statistical model 92% as well.

The full scoreboard, with a dull guess beside every number, is in [chapter 20](#sim-papers).

**Key idea.** Trust a simulation most on "which way will this push people?", doubt it on "which message is best?" and "by how much?", and don't use it on "what will this one person do?"
{: .fc-key}

## 15. What has been shown to help, and by how much? {#what-improves-fidelity}

Three things have good evidence: data close to the question, training on real answers if you want a crowd, and correcting with a few real answers. Most of what is advertised, such as bigger crowds and longer personas, doesn't have it.

### What helps

| Change | Helps with | How much | How sure? |
|---|---|---|---|
| Give the model the person's answers to related questions | The person | Correlation .08 to .57 in one study; exact match 60 to 69% in Park's | Several groups agree |
| Train on real answers | The crowd | About a quarter to a third closer to the real spread, on new questions or studies | Several groups, each testing itself |
| Ask for a probability on every option | The crowd | Better in most tests | Several groups |
| Average about eight different prompts | Effects | Correlation .64 to .80 | One large study |
| Shuffle options and labels | Everything | Removes a bias that reached 92% for one label | Several groups |
| Shrink predicted effects | Size | Typical miss (RMSE) 1.51 to 1.05, same order | One team, in the blind contest |
| Correct with about 100 real answers | The crowd | Bias from over 50% to about 5% | One group, and a similar result from another |
| Use the real network of who follows whom | Societies | 28% less error, in one news story | One group |
| Use a newer model | The person | Four to five points in two years | One group |

### What doesn't

| Change | What happened |
|---|---|
| More simulated people | Less random wobble, the same bias |
| More reasoning | The same score, at 3.8 times the cost |
| Hundreds of answers on unrelated topics | No gain in accuracy; a small one in correlation |
| Adding twelve more models | Worth 1.5 extra real people, in one test |
| Turning up the randomness | It doesn't bring back the missing kinds of people |
| Notes by pretend experts | Part of Park's 2024 design, dropped in 2026 |
| Letting agents talk | No gain overall, where it was tested |

Nearly every row in both tables is about survey answers or stated choices. What moves real *behaviour*, such as sales and clicks, is close to untested.

### Where the researchers disagree

| Question | One side | The other side | My reading |
|---|---|---|---|
| Does rich personal data help? | Yes, clearly (Park; the attitude and grocery studies) | Hardly (Funhouse Mirrors) | Both. It helps when it is near the question |
| Better prompts or trained models? | Trained (Simile, Socrates) | A better general model also gained four points (Park, 2026) | Train for a crowd you ask often, prompt for a one-off |
| Do bigger models fix it? | [Most tasks improve with size](https://arxiv.org/abs/2607.02464) | Some human quirks, such as avoiding risk, don't | More knowledge of opinions, not more human |
| Play people, or just ask? | Play, if you have their real records (Swiss votes, Amazon's A/B tests) | Ask (links between survey answers, classic experiments). A tie inside the blind contest | Ask for totals. Play for reasons, then check |

**Key idea.** Get data near the question, ask for probabilities, and correct with real answers. The rest is small.
{: .fc-key}

## 16. The recipe at the end of 2026 {#simulation-recipe}

The best recipe I can put together starts by *not* simulating anyone. Ask the model directly, see if that is good enough, and build people only when you need individuals, subgroups or reasons.

This is my own combination of the evidence above. Nobody has published it as one recipe, and nobody has tested it as a whole.

{% include fc101/sim-recipe.html %}

1. **Write down the decision and one score.** What number would change your mind?
2. **Compute the dull guesses.** The common answer, last time's result, zero effect.
3. **Ask the model directly,** in about eight different wordings, and average. (The evidence for eight comes from prompts that also varied the person, so treat it as a guide.) If that is good enough, go to step 7.
4. **Get real records with answers near the question.** Ten or twenty relevant answers per person are worth more than 500 unrelated ones.
5. **Build the twins.** Person first, question last, a probability for every option, options shuffled (or reversed, if they form a scale), medium reasoning.
6. **Weight** the crowd to the real population.
7. **Shrink effects, and correct** with about 100 real answers, drawn at random from the same population and kept hidden from the simulator. Let the data set how far to trust the simulation. It is often 5 to 30%.
8. **Lock it:** a date, a fingerprint of the file, all the raw replies.
9. **Compare** with a new study. Does it beat every dull guess?
10. **Use it for this kind of question only.** A new model, topic or year means testing again.

Suppose it fails at step 9. If the result jumps around between runs, add people or repeats. If it is steadily wrong, more agents won't help. Go back to step 4 and get data nearer the question.

**When should agents talk?** Only when the question is about talking: rumours, group decisions, markets, queues. Then run the same town with the talking switched off, repeat both many times, and compare each with a simple formula.

### What nobody has shown

- A test, locked in beforehand, in which any of these changes improved the prediction of real behaviour across many cases.
- An interacting society that beat the same model without interaction, on real outcomes, across many cases.
- That scale adds realism.
- An outside check of a named vendor's main number.
- A simulated person who changes over months the way the real one does.

**Key idea.** Ask first, build people second, correct always. And stop when the dull guess wins.
{: .fc-key}

<p class="fc-part">Who does it</p>

## 17. Who builds and uses simulation? {#who-builds-simulation}

Simulation is sold mostly by young, well-funded companies to brands, banks and market researchers. I found no accuracy claim from any of them that somebody unconnected has reproduced. Their percentages also measure different things, so don't compare them.

As of 31 December 2026. Accuracy figures below are the companies' own.
{: .fc-asof}

### Companies

- **[Simile](https://www.simile.com/blog/series-b)** is Joon Sung Park's company, and the best funded: [about $300M](https://finance.yahoo.com/technology/ai/articles/ai-startup-raised-300-million-040101685.html), most recently at a $2B valuation. You define a population, ask a question, and get a spread of answers. [Gallup](https://news.gallup.com/opinion/methodology/709373/gallup-begins-research-simulated-responses.aspx) has tested it since 2025 and announced a [joint product](https://www.simile.com/blog/gallup-simile) in December 2026. Gallup says simulated answers will not feed its official estimates, and hasn't published an accuracy number.
- **[Aaru](https://www.redpoint.com/content-hub/written/a-step-towards-predicting-the-future-our-investment-in-aaru-/)** (New York) raised an $80M Series A led by Redpoint. It builds each person one trait at a time, then draws an answer. Its people don't interact. It has published a large self-test: on 2,993 questions, [about 7 answers in 100 were misplaced](https://aaru.com/stories/population-simulation-at-the-replication-floor-research). (That is a rerun after changes to the system. The first run got 7.6.)
- **[Electric Twin](https://www.electrictwin.com/accuracy)** (London) builds people from a real survey and has an ordinary language model answer the questions that were held back.
- **[Artificial Societies](https://societies.ai/eval)** (London) says it simulates networks of people. Its published tests don't show that the influence step adds accuracy. It has also published a good [public benchmark](https://arxiv.org/abs/2609.30030), in which its own product isn't scored.
- **[Fairgen](https://www.fairgen.ai/whitepaper)** (Israel) has the best-documented test: about 8 answers in 100 misplaced, against 5 for 200 real people and 27 for an even guess, on surveys that had never been published.
- **[Synthetic Users](https://outcomes.syntheticusers.com/posts/us-midterms-2026-first-count/)** (Lisbon) sells simulated interviews, and publishes its misses. In one test in Slovakia, 400 simulated people gave only 51 distinct sets of answers.
- **[Minds](https://github.com/minds-ai-co/forecast-ledger)** keeps the public list of locked forecasts from [chapter 13](#checking-a-simulation).
- **The incumbents.** Qualtrics, Toluna and YouGov now offer synthetic panels as well. Salesforce bought Listen Labs, which mostly interviews real people with AI.

Before the 2024 election Aaru [publicly favoured Harris](https://www.semafor.com/article/11/04/2024/an-ai-polling-startup-polls-bots-predicts-harris-will-win) in four of the seven swing states, and Trump won all seven. Its odds were close to even, so that is weak evidence either way.

The pollsters' association is wary. Its June 2026 code says AI answers shouldn't be called a "poll" ([chapter 19](#sim-economics)), and its May report called synthetic answers [the riskiest of the main survey jobs for AI](https://aapor.org/wp-content/uploads/2026/05/Responsible-AI-Integration-In-Survey-Research.pdf) that it looked at.

### The big AI labs

The big labs mostly use simulated people as test users for their chatbots, not as stand-ins for voters or shoppers.

- **Google DeepMind** has the broadest work I found: the Concordia library, and [code that evolves a varied cast of characters](https://arxiv.org/abs/2602.03545). The evolved cast covered 63% of the range of real personality answers. Real people covered 91%.
- **Microsoft** has a free persona toolkit, [TinyTroupe](https://github.com/microsoft/TinyTroupe), and trained [a model that writes like a chatbot's user](https://arxiv.org/abs/2510.06552). With that more realistic user, GPT-4o's score on coding and maths chats fell from 75% to 57%. Polite fake users hide faults.
- **Amazon** ran the 40-test comparison from [chapter 13](#checking-a-simulation).
- **Anthropic** had Claude interview 201 of its staff, briefly, and then [rank books for them](https://www.anthropic.com/research/project-swap). It agreed with the person on 61% of pairs. Popularity alone got about 53%.
- **OpenAI** has a method called [Deployment Simulation](https://openai.com/index/deployment-simulation/), which simulates the assistant and not the people. I found nothing from it on simulated survey panels.

### What do they charge?

The model is cheap and the product isn't. [Synthetic Users](https://www.syntheticusers.com/pricing) starts at $12,500 a year. [Electric Twin](https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud/services/763372757220010) lists £50,000 to £150,000 a year in the UK government's catalogue. I found no public price for Aaru, or a reliable one for Simile.

For comparison, [Verasight](https://www.verasight.io/pricing) charges $3.50 for each finished survey by a real American adult, at 30 to 39 questions. Survey prices vary about tenfold depending on how people are recruited, so there is no single "price of a survey".

### Reading a vendor's accuracy claim

Take "85% accurate" from [chapter 4](#thousand-people). It sounded like 85 right answers in 100. It was really a ratio: agents matched people 69% of the time, people matched themselves 81% of the time, and 69 divided by 81 is 0.85. Both numbers were honest. The headline just wasn't about what you thought.

The same thing happens with the others. Aaru's best-known number is that it [ordered 92% of 340 brand pairs correctly](https://aaru.com/stories/population-simulation-at-the-replication-floor-summary) by how often people really bought them. A survey measure got 78%. But just picking the bigger brand got 79% (on 333 of the pairs).

By its own account, Electric Twin's "96%" means the share for each answer *option* is off by about four points on average, so a question with more options looks better. Its own stricter score is 93%, by a formula I couldn't find. A "90%" quoted for Aaru's work with EY was [a rank correlation with an existing survey](https://www.ey.com/en_us/insights/wealth-asset-management/how-ai-simulation-accelerates-growth-in-wealth-and-asset-management), the middle value over 53 questions, where the typical error was 7.1 points. Simile's head of product has [quoted "85% to 99%"](https://www.thestar.com.my/tech/tech-news/2026/07/31/to-know-what-your-customers-think-just-ask-their-ai-twins) without saying what was measured.

So when you see a percentage, ask:

1. **Percent of what?** Right answers, a ratio, a correlation, or 100 minus the error?
2. **Compared with what?** What would "everyone gives the most common answer" have scored?
3. **Locked in when?** Before the real result, or after?
4. **Checked by whom?**

There is a better kind of claim. Simile has published a second model that [estimates how far to trust each answer](https://www.simile.com/blog/confidence). On its own test, answers marked "High" met the company's quality bar 95% of the time, and those marked "Low" 38%.

That bar was set by 14 of its staff, the cut-offs were set on the same data, and the post doesn't say how many answers get "High". So it isn't proof. But a tool that says when it doesn't know is more useful than one that is always 90% accurate.

**Key idea.** An accuracy percentage without a baseline and a date is an advert.
{: .fc-key}

## 18. What is it used for, and does it work there? {#sim-use-cases}

The two uses with the best evidence are the ones where the simulated person doesn't have to predict a real one: practising a hard conversation, and testing an AI agent. The uses you hear most about, market research and polling, have weaker evidence, or evidence that they lose.

I ranked these by evidence and not by market size. For each one I asked: was there a comparison group, was real behaviour measured, and did it beat a simple rule?

| Use | Best number for it | Best number against it | My verdict |
|---|---|---|---|
| 1. Practice and training | 29% more real sales calls | Most of that came from recruits staying in the job longer | Best supported |
| 2. Testing and training AI agents | An assistant trained on simulated users won 58% of comparisons, judged by real people | Agents succeed 64% of the time with people and up to 78% with simulated users | Works when fitted to real logs |
| 3. Piloting experiments | 0.85 correlation with real effects, in old US survey experiments | 70% right direction in the blind contest, where "it always works" gets 69% | Useful for spotting big effects, not for picking a message |
| 4. Web pages and A/B tests | 77% right direction, on 50 shops | 70% on 67 Amazon tests. Repeating the real test would agree 69% of the time | A first filter |
| 5. Market research | About 90% of the best possible correlation, on average scores for what people *say* they'd buy (own test, tuned on the same surveys) | I found nobody who shows sales | Matches surveys, for known products |
| 6. Polling | 50 of 51 states in 2024 | Past results alone called 49. Simulated Senate polls lost to real ones | Best tested, and it loses |
| 7. Adverts and headlines | Average ad ratings correlated above 0.8 | Rewording headlines moved simulated readers and not real ones | Can invent effects |
| 8. Price levels | Training on real answers fixed a wrong sign | Differed from real-money bids on four products out of four | Not for setting a price |
| 9. Wargames | No clear difference from experts on 16 of 21 actions | Only 9 of 21 with a later model | For discussion |
| 10. Public policy | I found no forecast of a new policy's effect that was checked afterwards | Agents failed to reproduce a real Korean debate | Weakest evidence, highest stakes |

Rows 3 to 6 mostly come from chapters 13 and 14. Here are the ones you haven't met.

### Practice

[187 sales recruits in China](https://emaadmanzoor.com/salestraining.pdf) were split at random. Half practised with AI prospects and half with each other. From hiring to two weeks after training, the AI group made 53 more real calls each, on a base of about 182. Between 61 and 65% of the gain came from people not quitting. (These are calls, not sales.)

In [another trial](https://pmc.ncbi.nlm.nih.gov/articles/PMC13683997/), 51 doctors and medical students practised giving bad news to an AI patient, or read about it. Then all of them talked to human actors, and the judges didn't know who had done what. The AI group improved more. The authors built the tool.

There is a warning too. In [a study of 94 novice counsellors](https://arxiv.org/abs/2505.02428), those who practised with AI patients and got *no feedback* became less empathetic.

It makes sense that this works. A practice partner doesn't have to be right about anybody. It has to be useful to practise on.

### Testing other AI agents

If you build a customer-service bot, you can test it on simulated customers before real ones suffer it. The catch is that simulated customers are too nice. In [a test with 451 people and 31 simulators](https://arxiv.org/abs/2603.11245), one bot succeeded 63.6% of the time with people and up to 77.8% with simulators. One model was polite in 49% of its turns, against 15% for people.

They also [walk away too rarely](https://arxiv.org/abs/2606.20708). In real sales chats with people who didn't buy, 25% of the moments tested showed resistance. In the simulation it was 13.5%. The customer you most need to understand is the one who leaves.

The fix is real logs. [A Berkeley team](https://arxiv.org/abs/2605.09808) trained the same small assistant twice and let 283 people judge. Trained against a model that was told to act like a user, it won 50.6% of comparisons, which is a coin toss. Trained against a simulator fitted to real chats, it won 58.1%.

### Web pages and adverts

The A/B results in the table are replays of tests that had already finished, run by the companies themselves. I read the Amazon number next to its neighbour: a real test, repeated, would agree with itself only about 69% of the time. So 70% sounds like all there is to get. But always guessing "the new one wins" scores 57%, and the authors themselves say that so narrow a band shows little about skill.

Adverts are harder. [One simulator](https://arxiv.org/abs/2612.27857) was tuned on a jelly campaign and then tried on baby food. It put the audiences in roughly the right order and still missed the number of clicks by 16 times as much as a simple rule.

### What nobody has published

I found no named customer who has said "the simulation told us this, we launched, and sales came out like that". What customers do publish is [speed and cost](https://nielseniq.com/global/en/news-center/2026/reckitt-accelerates-innovation-with-niq-ai-insights/).

**Key idea.** Simulated people are most useful where they don't have to be right about anyone. The more a use depends on a number, the weaker the evidence.
{: .fc-key}

## 19. The biggest developments, and the money {#sim-economics}

In 2026 the money arrived before the proof. One company raised about $300M in under six months, a neighbour was sold for a reported $1.9 billion, and in the same year the best outside tests came back sober.

{% include fc101/sim-money.html %}

### Six that matter most

Five are from 2026, and one is from just before. The ranking is mine.

1. **Simile raised about $300M.** $100M in [February 2026](https://www.simile.com/blog/the-simulation-company), and more than $200M at a $2B valuation in [July](https://www.simile.com/blog/series-b). Revenue isn't public. A [TechCrunch story](https://techcrunch.com/2026/09/09/ai-research-startup-listen-labs-scrubbed-a-1-5b-funding-round-for-salesforce-talks/), citing unnamed people, implies about $10M a year. Treat that as a hint.
2. **Salesforce bought Listen Labs.** The deal [closed on 2 November](https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-listen-labs/). The price of [$1.9 billion](https://www.sec.gov/Archives/edgar/data/1108524/000110852426000260/R68.htm) is my reading of one filing, which lists it under another company name, and I couldn't get it confirmed. Note what was bought, though: Listen Labs mostly uses AI to interview *real* people. Its [digital twins](https://www.research-live.com/article/news/listen-labs-launches-digital-twins/id/5154326) came out four days before the deal closed.
3. **The pollsters ruled on the words.** The [June 2026 code](https://aapor.org/wp-content/uploads/2026/06/AAPOR-2026-Code-of-Ethics-Final-.pdf) of the American pollsters' association says data made by AI should not be called a "poll" or a "survey". It binds members only.
4. **Real online surveys got weaker.** In a [paper in *PNAS*](https://doi.org/10.1073/pnas.2518075122) from November 2025, an AI built to take surveys passed 99.8% of the attention checks, the trick questions meant to catch careless or fake respondents. It cost about 5 cents a survey, against a typical $1.50 for a person. This cuts both ways. Simulations are built from online surveys, and marked against them. If bots fill them in, the answer key is spoiled. (The author showed that it can be done, not how often it happens.)
5. **Gallup will sell simulation, and keep it out of its own numbers.** The [product with Simile](https://www.mrweb.com/drno/news40730.htm) is due in early 2027.
6. **Use ran ahead of proof.** In an [industry survey](https://www.greenbook.org/grit/2026-grit-business-innovation-report/ai-readable), 62% of 60 large research firms, and 20% of 143 researchers at brands, had run a study in the past year with *only* simulated respondents. (People chose to take part in this survey, so it may flatter.) The same year, Pew published its 12-point average miss.

### Who has raised what

| Company | Raised | What is known about revenue |
|---|---|---|
| Simile (US) | About $300M, at a $2B valuation | About $10M a year, implied by unnamed sources |
| Aaru (US) | About $88M | [Under $10M a year](https://techcrunch.com/?p=3073521) in December 2025 |
| Electric Twin (UK) | [$14M](https://www.mrweb.com/drno/news39418.htm) | Not found |
| Artificial Societies (UK) | About [$5.3M](https://societies.ai/publications) | Not found |
| *Outset (US), mostly AI interviews of real people* | [$131M](https://unite.ai/outset-raises-80m-series-c-to-expand-its-simulations-lab-and-research) | Not found |

You will see market-size figures for this industry. I found none with a method behind it, so I won't quote one.

### Rules

Not many yet. The market-research industry's [own code](https://community.esomar.org/uploads/public/knowledge-and-standards/codes-and-guidelines/ICCESOMAR-International-Code_English.pdf) now defines synthetic data and asks for disclosure. In the UK, a [digital twins bill](https://www.freeths.co.uk/insights-events/legal-articles/2026/personal-data-digital-twins-bill-introduced-to-house-of-commons/) was introduced in September. Its sponsor wants explicit consent before anyone makes a twin of you. It has no published text and, as a private member's bill, long odds. I found no court case against a company that sells simulated respondents.

**Key idea.** Buyers are paying for speed. Whether they are also buying accuracy is still an open question.
{: .fc-key}

<p class="fc-part">The research frontier</p>

## 20. Which papers should you read? {#sim-papers}

If you read only three, read Park's 1,000 people, the 26-team blind contest, and Jessica Hullman's rules for evidence. They are the best case, the fairest test, and how to tell the difference.

### Twelve papers, in reading order

They follow the field's own argument: the promise, the doubt, the best case, the fair test, and how to know.

**1. [Out of One, Many](https://arxiv.org/abs/2209.06899)** (Argyle and others, September 2022). *Give a model a voter's background. Does it vote like them?* Yes, 85 to 89% of the time. This named the "silicon sample". Notice that the person's party was in the prompt.

**2. [Homo Silicus](https://arxiv.org/abs/2301.07543)** (Horton and others, January 2023, rewritten February 2026). *Can an economist experiment on a model?* As a cheap pilot, before paying for people. Read the second version. The authors have a stake in a company in this field, and say so.

**3. [Generative Agents](https://arxiv.org/abs/2304.03442)** (Park and others, April 2023). The town from [chapter 3](#generative-agents). It tested whether agents were believable, not whether they were right.

**4. [Synthetic Replacements for Human Survey Data?](https://doi.org/10.1017/pan.2024.5)** (Bisbee and others, May 2024). *Would you reach the same conclusions from fake answers?* The averages looked fine. But 48% of the links between who people are and what they answer came out different.

**5. [AI Simulations Grounded in Rich Self-Reports](https://arxiv.org/abs/2411.10109)** (Park and others, November 2024). The 1,000 people from [chapter 4](#thousand-people). Read version 4.

**6. [Digital Twins are Funhouse Mirrors](https://doi.org/10.1126/sciadv.aeh8260)** (Peng and others, now in *Science Advances*). The people who built a big open set of twins report how weak the twins are on new studies.

**7. [Centaur](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12390832/)** (Binz and others, July 2025), and then [its critics](https://arxiv.org/abs/2508.07887). *Can you train a model on behaviour?* It predicts people's next choice very well. Left to act alone, it doesn't behave like them.

**8. [Predicting the results of social science experiments](https://www.nature.com/articles/s41586-026-10742-x)** (Ashokkumar and others, July 2026). The strongest positive result, in *Nature*. Good order, sizes about 1.8 times too large, and level with the pooled guesses of ordinary people.

**9. [A many-team test](https://janpfander.github.io/llm_predictions_megastudy/paper.html)** (Pfänder and others, 30 December 2026). *How well do experts with models predict an experiment nobody has seen?* The fair exam, with the dull guesses printed beside the scores.

**10. [Validation is the central challenge](https://doi.org/10.1007/s10462-025-11412-6)** (Larooij and Törnberg, November 2025). Why impressive simulated societies prove little so far.

**11. [This human study did not involve human subjects](https://arxiv.org/abs/2602.15785)** (Hullman and others, February 2026). *When does a simulated answer count as evidence?* To explore, use what you like. To claim something, collect real answers to the same question and correct with them.

**12. [Why Silicon Sampling Fails](https://arxiv.org/abs/2612.45751)** (Blair and Tambe, 29 December 2026). A reason, and not only a result. More on it in [chapter 22](#sim-blockers). It is two days old, so handle with care.

Numbers 2, 5, 9, 11 and 12 hadn't been peer reviewed when I read them.

### How the question changed

{% include fc101/sim-field-timeline.html %}

- **2022 to 2023: does it look human?** Three papers in six weeks start the field: a fake forum, replayed classic experiments, and simulated voters. Then the little town.
- **2024: does it match the average?** Often, and the first doubts arrive: the order of the options matters, groups come out flat, and models find effects where people show none.
- **2025: can we train it?** Models trained on real answers match crowds better. Reviewers start asking for real tests.
- **2026: does it beat something dull, on answers nobody has seen?** Sometimes. This is the year of the sober results, and the first proper exams.

The idea is much older than the tool. For the Democrats' 1960 campaign, [a team of researchers](https://doi.org/10.1086/267012) sorted old poll interviews into 480 types of voter and had a computer work out how each would vote. Their scores for Kennedy across 32 states had a correlation of 0.82 with the real ones. The authors reported the catch themselves: last time's result plus one well-chosen correction got 0.83. (You could only pick that correction afterwards.) That is the whole field, sixty years early.

### The main lines of work

| Line | The question | Start with |
|---|---|---|
| Silicon samples | Can made-up people answer a survey? | [Out of One, Many](https://arxiv.org/abs/2209.06899); [74 countries](https://doi.org/10.1038/s41562-026-02611-4) for how it travels |
| Digital twins | Can you copy one real person? | [Park](https://arxiv.org/abs/2411.10109); [Funhouse Mirrors](https://doi.org/10.1126/sciadv.aeh8260) |
| Trained models | Can you train on behaviour? | [Centaur](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12390832/); [SubPOP](https://arxiv.org/abs/2502.16761); [Socrates](https://arxiv.org/abs/2509.05830) |
| Predicting experiments | Can a model say how a study will come out? | [The *Nature* paper](https://www.nature.com/articles/s41586-026-10742-x); [economics plans](https://arxiv.org/abs/2610.38883) |
| Societies | What happens when agents interact? | [OASIS](https://arxiv.org/abs/2411.11581); [does talking help?](https://arxiv.org/abs/2612.12613) |
| Customers | Can you test a product on them? | [Colgate's test](https://arxiv.org/abs/2510.08338); [customers who never walk away](https://arxiv.org/abs/2606.20708) |
| Checking | What is a simulation worth? | [Worth in real people](https://arxiv.org/abs/2611.38214); [252 set-ups](https://arxiv.org/abs/2509.13397) |
| Ethics | Should we? | [The Illusion of Artificial Inclusion](https://arxiv.org/abs/2401.08572) |

### The scoreboard: how close, by kind of task

Read across a row, never down the column. Every row has its own scale. The middle column is the one that vendors leave out.

{% include fc101/sim-scoreboard.html %}

| Task | A dull guess | The simulation | People, or the ceiling |
|---|---|---|---|
| One person's survey answers, exact match | 59.3%; decision trees 72.6% | 72.8% | 79.5% |
| One person on 164 new outcomes, correlation (Columbia) | about 0.15 from demographics | 0.20 | |
| One person in money games, average miss | 0.28 | 0.29 | 0.21 |
| One person's grocery choices, share of retest | 86.4%; simple statistics 91.6% | 84.5% prompted, 91.7% trained | 100% |
| Which country scores higher, 74 countries | 50%, a coin toss | 56.6% | |
| How answers go together, average miss in points | 18.5 for "no link" | 32.2 acting, 12.5 asking | 13.9 for 200 real people |
| 469 effects from old US experiments, correlation | | 0.85, asked | 0.84 for ordinary people's guesses |
| 22 new questions in Baltimore, order, locked first | about 0.2 | 0.62 as filed, 0.71 repaired | |
| One unseen experiment, right direction | 69% for "it works" | 70% | |
| The same experiment, typical miss (RMSE) | 1.40 for "no effect" | 3.09 | |
| Opinion after a group talk, error | 0.745 for "nobody changes" | 1.135 talking, 0.843 asked once | |
| 14 Senate races, typical miss on the margin (RMSE) | | 8.3 | 6.4 for real polls from the same dates |

The rows about one person, the 469 effects and Baltimore are the authors' own tests. "Good at crowds" and "good at persons" are different skills, and a product should say which one it sells.

**Key idea.** The question moved from "does it look human?" to "does it beat something dull?". Judge a new paper by whether it answers the second.
{: .fc-key}

## 21. Who should you follow? {#sim-researchers}

Follow some people who build, some who measure and some who doubt. If you follow only two, take Joon Sung Park and Jan Pfänder. One is building the product, and the other ran the fairest exam of the method.

What people work on, and where, is as their own pages or papers showed on 31 December 2026.
{: .fc-asof}

### The builders

- **[Joon Sung Park](https://www.joonsungpark.com/)** (Simile). Started the modern line of work, and now runs the company that grew out of it. From 2026 on, read it as company work.
- **[Michael Bernstein](https://hci.stanford.edu/msb/) and [Percy Liang](https://cs.stanford.edu/~pliang/)** (Stanford and Simile). Co-authors of that whole line. Bernstein also trains models on past experiments.
- **[John Horton](https://john-joseph-horton.com/)** (MIT). The economist of the field, and good at explaining it. Horton co-founded Expected Parrot, which makes the survey library from [chapter 11](#sim-cost-and-code).
- **[Yong Li](https://fi.ee.tsinghua.edu.cn/~liyong/)** (Tsinghua). Leads the lab behind AgentSociety, the simulated city.
- **[Joel Leibo](https://www.jzleibo.com/)** (Google DeepMind). Works on Concordia, the toolkit with a game master.

### The measurers and the doubters

- **[Jan Pfänder](https://janpfander.github.io/)** (Eawag, Switzerland). Led the 26-team contest. Main subject: trust in science, which may be why the contest is so careful.
- **[Jessica Hullman](https://www.mccormick.northwestern.edu/research-faculty/directory/profiles/hullman-jessica.html)** (Northwestern). Explains when a simulated result is evidence and when it is a hunch.
- **[Jamie Cummins](https://www.dig.psy.unibe.ch/about_us/staff/dr_cummins_jamie/index_eng.html)** (Bern). Ran one simulation 252 ways, to show how much the set-up decides.
- **[Petter Törnberg](https://www.pettertornberg.com/)** (Amsterdam). Builds simulated social networks, and argues that most work of that kind isn't properly checked.
- **[Eva Vivalt](https://evavivalt.com/)** (Toronto). Tests whether models can forecast economics studies from their plans.
- **[Angelina Wang](https://angelina-wang.infosci.cornell.edu/)** (Cornell Tech). Showed that a model playing a group often sounds like [outsiders imagining that group](https://arxiv.org/abs/2402.01908).

### Those who test their own work, and publish bad news

- **[Tianyi Peng](https://tianyipeng.github.io/) and Olivier Toubia** (Columbia). Released open data for building twins, and then showed in 19 studies how weakly twins track their person.
- **[Marcel Binz](https://marcelbinz.github.io/)** (Max Planck, Tübingen). Led Centaur, and then a large team that found chat training makes models *less* like people.
- **[Caleb Ziems](https://calebziems.com/)** (Stanford). Asked if bigger models will fix simulation. Mostly yes for opinions, and no for some human quirks.

I'd start with the last group. Someone who has published a result against their own tool is worth more of your time than someone who hasn't yet.

**Key idea.** Check two things about anyone in this field: what they sell, and whether they have ever published a miss.
{: .fc-key}

## 22. What is holding simulation back? {#sim-blockers}

My answer is a shortage of real answers close to the question you are asking. It isn't computing power, and it isn't the number of agents. I hold this with moderate confidence: it is my reading across many studies, and no single study has tested all the suspects side by side.

### Where the gap is

| What you want | How it stands | Are newer models better? |
|---|---|---|
| A crowd's average on a familiar topic | Fair | Yes |
| Which way an effect goes | Fair for big effects, weak for small ones | Yes, so far |
| Which of several messages works best | Weak: .22 in the 26-team contest, where about .53 was possible | I found no clear answer |
| Which *group* or *country* is higher | Weak: 56.6% right across 74 countries | No |
| How much people differ | Poor | No. In Park's study it got worse |
| What one person will do | Weak, unless you have their own related answers | Slowly with rich data: about four points in Park's study. Hardly at all with demographics only |

In [one test](https://arxiv.org/abs/2609.07987), a newer model halved the error on a group's average. The link to the individual person hardly moved, from 0.19 to 0.22. Copying a crowd is improving much faster than copying a person.

### Why simulations miss

**Everybody gives the most likely answer.** This is the best single idea I found, and it comes from [Why Silicon Sampling Fails](https://arxiv.org/abs/2612.45751). Ask a model to be a 60-year-old woman from Florida and it gives its best guess for such women. That is sensible for one person. Do it 200 times and your crowd is made only of best guesses. In that study, 81 to 88% of simulated people gave their group's most common answer, against 55% of real ones. *Being right about each person and looking like a crowd pull against each other.*

**Too alike inside a group, too different between groups.** Simulated Republicans agree with each other too much, and disagree with simulated Democrats too much. The two errors can cancel, so the total variety looks healthy. In [one study](https://arxiv.org/abs/2611.27449), a person's profile explained 19% of how real people differ and about 70% of how simulated ones do. The model isn't playing a person. It is following a rule about their type.

**It knows too much.** In Pew's test, simulated people got about 80% of knowledge questions right. About half of real people did.

**The wording moves it.** Rewriting the *same* persona in another format moved one model's cooperation in a game [from 98% to 23%](https://arxiv.org/abs/2610.28981).

There is a humbling test you can copy. [Two researchers](https://www.alphaxiv.org/abs/2612.silicon-crowd) gave a model silly personas, built from things like pets and breakfast. For predicting group results they worked about as well as real demographics. Much of what looks like "the persona is working" may only be the averaging of many different prompts.

### The suspects

| Suspect | Is it the thing holding us back? |
|---|---|
| Real answers near the question | **Yes.** The results of three questions beat a dozen extra models |
| Data on the individual | Yes, if you want to predict one person. Closeness beats volume |
| Playing people when you could ask | Yes, and it is free to fix |
| Fair tests | Yes, for trust. Without them nobody can see what works |
| Bigger models | Partly. Steady, slow and expensive |
| Training on behaviour | Partly. The gain shrinks as you move away from the training data |
| Agents that talk | Unknown. It hasn't beaten the simple guesses yet |
| Computing power | No |

### The case for real answers

The best measurement is [a study by ETH Zurich and Sungkyunkwan University](https://arxiv.org/abs/2611.38214) on 246 weekly US poll questions. It asks how many real people a model's answer is worth, as in [chapter 11](#sim-cost-and-code). (These are the questions of a single weekly poll. The "7 to 49 people" there came from a wider set of polls, where the best model did better.)

{% include fc101/real-answers.html %}

| The best model, plus... | Worth in real people |
|---|---|
| nothing | about 31 |
| twelve more models | 33 |
| the real results of three other questions in the same survey | 38 |
| the results of half the survey | 50 |

Twelve more models add 1.5 people. Three real results add 7, and half the survey adds 19. The models don't add up because they make the same mistakes: when the best one missed badly, the second best missed in the same direction 93% of the time.

For small groups the jump is much bigger. Alone, the model was worth 27 members of a group. Told the *overall* result, it was worth 163. (Much of that is plain arithmetic: the real total, plus the model's guess at the gap.)

And the cheapest real answer of all is last time's. On 44 questions asked twice within five weeks, the earlier result was worth 286 people.

### The case against

Asking 100 people your actual question still adds 100. So the best use of real people is to ask them, and a model is a way to stretch them a little.

The model matters too. Ordinary statistics, given the same real answers, were worth only 9 people. And bigger models do help. In [a Stanford study](https://arxiv.org/abs/2607.02464), the match with human behaviour rose smoothly with computing power. But five more points on predicting the same people years later would take more than 1,000 times as much, by the authors' projection.

What would change my mind? A model with no local data, worth more than 200 people on fresh polls. Or a crowd of talking agents that beats one plain question in a locked test.

**Key idea.** The same real answers are the training data and the answer key. Simulation is short of both, for the same reason.
{: .fc-key}

## 23. What comes next? {#sim-frontier}

The next step I would bet on is a loop: predict, lock, test on a small sample of real people, correct, and repeat. Bigger crowds are near the bottom of my list.

Here are nine bets that people are making, ranked by how good the evidence is today. The order is my judgment.

| # | The bet | Best evidence | Who is on it | Still missing |
|---|---|---|---|---|
| 1 | **Anchor on a few real answers** | 27 to 163 people, for small groups | ETH Zurich and Sungkyunkwan; [Stanford's David Broska](https://doi.org/10.1177/00491241251326865); [YouGov](https://yougov.com/articles/55129-yougov-parallax-the-worlds-first-research-product-to-combine-ai-twins-with-validation-from-real-consumers) sells a version | You still have to ask people |
| 2 | **Ask for the number, simulate for the reasons** | A miss of 12.5 points against 32.2 | [Harvard](https://arxiv.org/abs/2612.45751) | A fair test on many kinds of question |
| 3 | **Train on many human studies, and score the whole spread** | Socrates, Chiron and [CHOICE](https://arxiv.org/abs/2611.31613), each on its own test | Stanford, Peking University, McGill | An outside test on future results |
| 4 | **Records of behaviour in place of interviews** | Alibaba's four sales forecasts, in [chapter 25](#simulate-then-forecast) | Alibaba; Simile and Aaru say so too | Public data, and consent |
| 5 | **Locked scoreboards** | Baltimore, the 26-team contest | [Social Simulation Arena](https://social-simulation-arena.com); [the Prediction League](https://www.drivendata.org/competitions/317/ai-social-science-prediction-league/) | Time. The League's first deadline is 1 March 2027 |
| 6 | **Simulators that know when they are wrong** | Simile's labels score 0.73 at telling good answers from bad, where 0.5 is chance | Simile; [Columbia](https://arxiv.org/abs/2502.17773) | An outside test |
| 7 | **Bigger models** | Steady gains | Every lab | Nothing but money |
| 8 | **Follow the same people for years** | [61.6% against 58.2%](https://arxiv.org/abs/2606.11220) for ordinary machine learning, on life events | Users of German and US panel studies | Patience |
| 9 | **Agents that interact** | Beat agents thinking alone in one test, and lost to one plain question and to "nobody changes" | Tsinghua, CAMEL-AI, Artificial Societies | One locked test where talking beats "nobody changes" |

Number 2 needs a footnote. The 26-team contest points the same way on size, but its authors say it doesn't prove that asking beats acting. [Chapter 14](#how-good-is-simulation) has the details.

**Why number 9 is last and still worth trying.** Rumours, fashions and bank runs exist only because people react to each other. A one-off survey can't show that. But the test has to be a real group outcome, with "nobody changes" as the opponent.

### What good enough would look like

You don't need one bar. You need a bar for each use. These are mine:

| If you want to... | It must at least... |
|---|---|
| Find problems in a questionnaire | Beat a plain model that is asked for criticism |
| Estimate a percentage | Beat last time's answer |
| Compare groups | Have the right variety inside *each* group |
| Pick between two options | Beat "always pick the new one" |
| Predict what people do | Beat what they did last time |
| Decide on health, law or large sums | Nothing passes yet. Use it to design the real trial |

**Key idea.** Stop building bigger crowds, and start building a loop with real answers in it.
{: .fc-key}

## 24. What could you build? {#sim-what-to-build}

The most useful things to build are tests, not crowds. These are gaps I noticed while reading, and all of them are my own judgment.

### Research you could do

1. **An error budget.** How much of a simulation's miss is noise, how much is the persona, how much is the model, and how much could nobody know? Forecasting has a study like that. I found none for simulation, only papers that each split off one piece.
2. **Asked, acted, or both.** The same model, the same evidence and the same future questions. [The next chapter](#simulate-then-forecast) describes it.
3. **Does a simulated pilot make the real study better?** Give some studies a simulated pilot, some a human pilot, some a plain model's advice, and compare. I found ratings of advice, and no trial like this.
4. **Role-play, rerun with agents.** In 2011, [people who acted out a conflict](https://www.kestencgreen.com/group_shoes-2011.pdf) predicted its outcome 60% of the time, against 27% for unaided guesses. (The authors promote the method.) I found no rerun with AI agents. It would be cheap.

### Tools people need

5. **Simulated users fitted to your own logs**, with a regular report on whether they rank your versions the way live users do. The logs are the hard part.
6. **A test of the simulator.** In [one study](https://arxiv.org/abs/2611.24892), four existing ways of grading simulated users caught at most 6 of 10 faults that had been planted on purpose.
7. **Honest error bars.** 10,000 simulated people give a very narrow error bar around a number that may be wrong. The bar should reflect how many *real* people the simulator is worth.

### Records nobody has published

8. **From launch to sales.** "The simulation said this, we launched, and sales were that", including the misses.
9. **Losers, run live.** Simulated A/B tests are checked on versions that a team already liked. Somebody should also run a few that the simulation rejected.
10. **A simulated consultation, filed before the real one closes.** A town asks its residents about a new road, and the simulation's answer is locked in an envelope beforehand.

If I had a free month and no budget, I would do number 4. It needs a handful of old conflicts that aren't famous, one model, and some patience.

**Key idea.** The field has plenty of crowds. It is short of answer keys, error bars and published misses.
{: .fc-key}

<p class="fc-part">Where simulation meets forecasting</p>

## 25. Are simulation and forecasting becoming one field? {#simulate-then-forecast}

On scoring, yes, already. On method, mostly not yet. Simulators have started to lock answers in advance and get marked like forecasters. But handing a forecaster a crowd of made-up people has not made its forecasts better in the tests I found. (When to pick which is in [Part 1](/drafts/ai-forecasting-gzqglguo/#forecast-or-simulate).)

{% include fc101/convergence-map.html %}

One trap first. "30% of customers will leave" and "there is a 30% chance that customers leave" are different numbers. A simulated crowd gives you the first. Ask 10,000 agents and you get a very steady percentage, which can still be steadily wrong. How much a crowd varies doesn't tell you how unsure to be.

### The firmest link is scoring

Both fields now ask the same thing of a good result: write it down, with a date, before anyone knows. The Baltimore study and the Swiss referendums did. The [Social Simulation Arena](https://social-simulation-arena.com) scores its entries on a full range, using a method that forecasters use for numbers.

They also fail in the same places. Look at the right-hand columns.

| The failure | In forecasting | In simulation |
|---|---|---|
| Remembering the answer | [27% of one question set](https://arxiv.org/abs/2605.00844) flagged as possibly known | A model recalled [97% of past Fed decisions](https://conference.nber.org/conf_papers/f244384.pdf) |
| Everyone makes the same mistake | Models' errors were strongly linked, a correlation of 0.77, where 1 is a perfect link | 2,368 simulated economists disagreed about a fifth as much as real ones |
| Losing to a dull rule | [None of 24 models](https://arxiv.org/abs/2611.35160) beat the base rate in one simulated world | 1 of 35 simulated entries beat "no effect" |
| Getting the size wrong | Rare events rated too likely | Effects too large |

### Simulate first, then forecast

The obvious idea is to simulate the people and hand the result to the forecaster. Here is every serious test I found. "Forward" means the prediction was made before the answer existed.

| What was forecast | With simulated people | Compared with | Did they help? |
|---|---|---|---|
| [Euro-area economic numbers](https://arxiv.org/abs/2511.02458) | 2,368 personas | Same model, no persona: 0.01 points apart | No |
| [Effects of AI policy on 34 groups](https://arxiv.org/abs/2609.03553) | One agent per group | One prompt for all groups did better | No |
| [Five real events in disguise](https://arxiv.org/abs/2608.04009) | 63.1 out of 100 | Same model alone, 63.4 | No |
| [33 US Senate races](https://github.com/Matteomio16/simlab/blob/HEAD/docs/results-2026.md), forward | Missed by 6.3 points | Polls alone, 6.1 | No |
| [Three Swiss votes](https://arxiv.org/abs/2612.41197), forward | Missed by 5.3, 8.2 and 17.0 | Same models asked: 12.1, 13.4 and 14.7. Polls: 2.1 to 4.1 | Beat asking on two models of three, lost to polls |
| [Sales on an Alibaba platform](https://arxiv.org/abs/2611.36894), partly forward | Correlation of 0.84 with the real daily share of merchants who bought | The same simulated merchants run by simple rules, 0.70 | Better than rules. Not compared with asking |

The top rows use invented or thin personas. The two at the bottom, where acting did best, built their agents from real records: what voters had posted, and what merchants had done. My reading is that the gain comes from the records and not from the role-play. (Nobody has tested that directly, by giving the same records to a model that is simply asked. And most of the direct Swiss answers were collected after the vote.)

The same goes for crowds of forecasters. Ten agents that were given [real traders' profiles](https://arxiv.org/abs/2606.13038) did no better than ten that were given neutral text. A thousand biographies on one model repeat one set of mistakes. What may help is giving each agent [different evidence](https://arxiv.org/abs/2607.01661), and that rests on one study.

### The best case: Alibaba's four forecasts

Alibaba built AI merchants and sales agents from its own logs. Before a randomised test of more sales calls, its researchers say, they wrote down the gain they expected.

| | Forecast | What happened |
|---|---|---|
| 1 | +10.4% | +11.7% |
| 2 | +14.7% | +17.3% |
| 3 | +14.7% | +17.0% |
| 4 | +13.2% | +16.4% |

All four landed inside the test's error bars. This is the clearest example I found of the whole loop: simulate, state a number, run the trial, get marked.

Now the caveats. A company tested itself, and the forecasts weren't filed in public. The error bars were wide, about five points either way. Every forecast was too low. And nobody asked the plain model the same question, so we can't say the crowd was needed.

Why might it have worked here and not elsewhere? Merchants repeat themselves, the logs were of the same people, the change was small, and there was a score. Most projects have none of the four.

### Worlds you can replay

If you said 30% and it happened, were you wrong? In real life you can't know. In a simulated world you go back to the same moment, run it [about a thousand times](https://arxiv.org/abs/2611.35160), and count. That gives a very good estimate of the true odds inside that world.

The Forecasting Research Institute (FRI) does this with a strategy game, a city and an epidemic, to grade AI forecasters. (These worlds hold game bots and disease models, and no simulated people.) Whether *practising* there makes a better forecaster of real events hasn't been tested, as far as I can find. [Part 2 has more on it](/drafts/how-ai-forecasting-works-bwddehdh/#superhuman).

### The problem they share

"What changes if we do X?" is what decision-makers want to know. Neither field has solved it, because only one branch of history happens. There are four ways round that, and each has a hole.

| Way round | Example | The hole |
|---|---|---|
| Wait, and score only the "ifs" that came true | [The Covid scenario hub](https://www.nature.com/articles/s41467-023-42680-x) | Only 31% of its scenario-weeks were close enough to reality to score |
| Run a randomised trial | Alibaba; [economics trials](https://arxiv.org/abs/2610.38883) | Slow, and true for one setting |
| Replay a simulated world | FRI's worlds | The world may be wrong |
| Compare with experts | [FRI's policy ranking](https://forecastingresearch.substack.com/p/notes-on-the-ai-forecasting-agenda) | Agreeing with experts isn't being right |

You can copy the first one at home. Write "if we raise the price by 10%, we lose more than 5% of customers within three months: 30%". If you do raise the price, score it. If you don't, throw it away. After a couple of years you have a record on the only questions you really cared about.

### The test that is missing

I found nobody who has put asking, acting and both side by side: the same model, the same evidence, the same spending, on questions whose answers don't exist yet.

I would want about 400 questions, all about groups of people: trials, polls, votes. One arm asks the model many times and averages. One plays invented people. One plays people built from real records. One does both. The result that counts is whether *asking plus simulating* beats spending the same money on more asking.

If real records win and invented people don't, then data is what matters and role-play isn't. If simulation wins only on "what if we do X", then that is what it is for.

### Where they will stay apart

- **Questions about one person.** Many forecasts turn on what a single leader does. Crowds average out, and one person doesn't.
- **Questions with no people in them,** like the weather or a rocket launch.
- **Uses with nothing to mark,** like practice and brainstorming.
- **What you want back.** A forecaster wants one good number. Someone who simulates often wants a story they can open up and change.

My guess at the end state is a forecaster that calls a simulator as one of its tools, for questions about many people reacting to a change. For a plain "will it happen?", asking is cheaper, and I'd expect it to stay better.

**Key idea.** They already share a scoreboard. They don't yet share a method, and the test that would settle it hasn't been run.
{: .fc-key}

<p class="fc-part">Your turn</p>

## 26. How do you get started? {#getting-started}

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

Look at how alike your 20 people sound. That is the spread problem from [chapter 12](#simulation-metrics), and seeing it once is worth more than reading about it.

### What to read

If you read two things, read these. [Chapter 20](#sim-papers) has the full list.

- [AI simulations of 1,000 people](https://arxiv.org/abs/2411.10109), Park's paper, in its latest version.
- [A many-team test](https://janpfander.github.io/llm_predictions_megastudy/paper.html), the blind contest with 26 teams, for how it does in a fair exam.

**Key idea.** Always run the dull guess next to your crowd. It is free, and it often wins.
{: .fc-key}

## 27. What is still unsolved? {#open-problems}

The big open question is whether simulating people adds anything beyond asking a good model.

### The list

- **Does it add anything?** When does a simulated crowd beat the plain model, or a market price? So far, mostly when it is built from real records of the people ([chapter 25](#simulate-then-forecast)).
- **Tests locked in beforehand.** They exist for votes, surveys, interest-rate decisions, weekly charts and a film weekend, and many are run by the sellers. Outside entertainment, I found none filed *in public* for a new product's sales, advert clicks, prices, an A/B test, or a policy's effect on people. Alibaba reports four sales forecasts of its own.
- **Spread.** Getting the average right is the easy half. Real people disagree with each other more.
- **Size.** When models act people out, effects come out too big, about five times in Park's five experiments. Asking a 2026 model directly gets much closer.
- **Real stakes.** Knowing more about a person helps an agent copy what they say. In the economic games in Park's study it didn't help copy what they do.
- **Chatbot training pulls models away from people.** [Raw models get more human-like](https://arxiv.org/abs/2605.07632) with each generation. Turning them into assistants takes some of that away, and takes more in newer ones. The effect is small so far. One answer is to train on human behaviour directly, as [Centaur](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12390832/) does ([chapter 9](#trained-on-people)).
- **Interaction, checked.** I found no talking society that beat one plain question to the same model, on real outcomes, across many cases.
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

Baseline
: What a dull rule would have scored, such as giving everyone the most common answer. A simulation has to beat it. [Chapter 12](#simulation-metrics)

Closeness
: One minus the average miss, as a share of the scale. Papers often call it "accuracy". Answering the middle for everyone can score 70% or more. [Chapter 12](#simulation-metrics)

Digital twin
: A simulated copy of one particular real person, built from an interview, survey answers or past behaviour. [Chapter 1](#how-simulation-works)

Distortion
: A way in which a simulated crowd is wrong as a crowd, such as being too alike, even if many individual answers match. [Chapter 4](#thousand-people)

Decision tree
: An ordinary statistical method that learns yes-or-no splits from data. With no language model, it scored level with the best prompt in Park's study. [Chapter 14](#how-good-is-simulation)

Effect size
: How much difference a change made, as opposed to which way it went. [Chapter 14](#how-good-is-simulation)

Embedding
: A list of numbers that stands for what a sentence means, so that code can tell which sentences are similar. [Chapter 3](#generative-agents)

Fine-tuning
: Training an existing model a little more on chosen examples, such as real people's survey answers. [Chapter 9](#trained-on-people)

Game master
: In some simulated societies, the part that decides what really happens after an agent says what it tries to do. [Chapter 10](#agents-interacting)

Memory stream
: The running list of everything an agent has seen, concluded and planned, with times and an importance score. [Chapter 3](#generative-agents)

Persona
: The description of a person that goes into the prompt. [Chapter 7](#building-the-people)

Pre-registered
: Said of a test whose plan was put on record beforehand. The strongest ones also store the predictions before anyone involved can see the answers. [Chapter 13](#checking-a-simulation)

Retest
: Asking the same people the same questions again later. How often they agree with themselves is a sensible ceiling for a digital twin. [Chapter 4](#thousand-people)

Silicon sample
: A set of simulated survey respondents, each described by things like age, region and politics. [Chapter 1](#how-simulation-works)

Simulated society
: A simulation in which the agents talk, trade or vote with each other. [Chapter 10](#agents-interacting)

Spread
: How much people differ from each other. Simulated crowds usually have too little of it. [Chapter 12](#simulation-metrics)

Total variation distance (TVD)
: The share of answers you would have to move to turn the simulated result into the real one. 0 is perfect. [Chapter 12](#simulation-metrics)

Weighting
: Counting some simulated people more than others, so that each group has its real size. [Chapter 7](#building-the-people)

Worth in real people
: How many randomly chosen real people would give an equally good estimate. [Chapter 22](#sim-blockers)

World mode
: A simulation in which agents see each other's actions and a clock decides who moves next. In survey mode, everyone answers alone. [Chapter 6](#sim-reference-pipeline)

## Common questions {#faq}

<details markdown="1"><summary>What is a digital twin of a person?</summary>

A digital twin of a person is an AI agent built to answer as that person would, using an interview, their survey answers or their past behaviour. In the best study I found, twins gave a person's exact survey answer 72.8% of the time. Always guessing the most common answer got 59.3%, and people matched themselves 79.5% of the time.

</details>

<details markdown="1"><summary>Are synthetic survey respondents accurate?</summary>

Synthetic survey respondents are fair at telling which way a big effect goes. They are much weaker at choosing between similar messages, on exact percentages, on how much people differ and on individuals. When Pew Research Center copied its own panel members, the simulated answers missed by 12 points per answer option, on average. The pollsters' association calls them the riskiest of the main survey jobs for AI that it reviewed.

Most accuracy scores come from surveys that had already been run. Tests locked in beforehand are new and few, and outside entertainment I found none filed in public for a new product's sales, advert clicks, prices, an A/B test or a policy's effect on people. See [chapter 14](#how-good-is-simulation).

</details>

<details markdown="1"><summary>Who is Joon Sung Park?</summary>

Joon Sung Park is the lead author of Social Simulacra (2022), Generative Agents (2023) and the study of 1,052 interviewed Americans (2024, revised 2026), done at Stanford, and co-founder and chief executive of Simile. Chapters 2 to 5 go through the work, starting [here](#social-simulacra).

</details>

<details markdown="1"><summary>Is the "85% accurate" claim true?</summary>

It was a ratio, not a hit rate. In the 2024 version of the study, agents matched 69% of a person's survey answers, people matched 81% of their own two weeks later, and 69 divided by 81 is 0.85. The November 2026 version reports 72.8% against 79.5% for people themselves, and 59.3% for always guessing the most common answer. See [chapter 4](#thousand-people).

</details>

<details markdown="1"><summary>Is it better to ask a model directly or to simulate people?</summary>

Ask first. In most comparisons I found, asking a model for the result did as well as simulating people or better, and it costs far less. Simulating came out ahead on Swiss votes (for two models of three) and on Amazon's A/B tests. Both built their people from real records, and neither comparison was an even one. The authors of the largest blind contest say it doesn't settle the matter. See [chapter 14](#how-good-is-simulation).

</details>

<details markdown="1"><summary>What is holding AI simulation back?</summary>

Mostly a shortage of real answers close to the question being asked, as I read the evidence. On 246 US poll questions, the best model alone was worth about 31 real respondents. Twelve more models added 1.5. The real results of three other questions in the same survey added 7. See [chapter 22](#sim-blockers).

</details>

<details markdown="1"><summary>What is simulation used for?</summary>

Mostly for market research, testing messages, polling and testing AI agents. The best evidence is for practice, such as sales training, and for testing AI agents with simulated users fitted to real logs. See [chapter 18](#sim-use-cases).

</details>

<details markdown="1"><summary>Do more simulated people make the result better?</summary>

Only up to a point. A bigger crowd removes random wobble. If every simulated person runs on the same model, it can't remove that model's own bias. On new poll questions, 100 real people told researchers more than any model they tried. See [chapter 8](#getting-answers).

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
- Peng et al. (2026), [Digital Twins are Funhouse Mirrors](https://arxiv.org/abs/2509.19088), *Science Advances*
- Ashokkumar, Hewitt, Ghezae and Willer (2026), [Large language models can predict the results of social science experiments](https://www.nature.com/articles/s41586-026-10742-x), *Nature*
- Kazinnik and Sinclair (2026), [FOMC In Silico](https://conference.nber.org/conf_papers/f244384.pdf)
- Bafna, MacComas, Bader and Gligorić (2026), [the Baltimore forward test](https://arxiv.org/abs/2611.31532)
- Cerina (2025), [PoSSUM](https://arxiv.org/abs/2503.05529), *EPJ Data Science*
- Pfänder et al. (2026), [Silicon Sample Benchmark](https://doi.org/10.31234/knjpy) and its [public scores](https://janpfander.github.io/llm_predictions_megastudy/)
- Duch, Guenther and Low (2026), [the Swiss referendum test](https://arxiv.org/abs/2612.41197)
- Zheng et al. (2026), [REFLEX](https://arxiv.org/abs/2611.28854)
- Li et al. (2025), [on personas written by language models](https://arxiv.org/abs/2503.16527)
- Bang et al. (2026), [how many people a simulator is worth](https://arxiv.org/abs/2611.38214)
- Grizzard et al., [on GPT-3 predicting moral judgments](https://www.nature.com/articles/s41598-025-24700-6)
- Minds (2026), [forecast ledger](https://github.com/minds-ai-co/forecast-ledger)
- Verasight (2026), [synthetic polls vs real surveys in the midterms](https://www.verasight.io/reports/synthetic-polls-vs-real-surveys-2026-midterms)
- Pew Research Center (September 2026), [Can AI stand in for human survey-takers?](https://www.pewresearch.org/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/)
- Park on [Latent Space](https://latent.space/p/simile/), on what Simile's clients want
- Park (2025), [Generative Agent Simulations of Human Behavior](https://purl.stanford.edu/jm164ch6237), Stanford dissertation
- Kolluri, Wu, Park and Bernstein (2025), [Socrates and SocSci210](https://arxiv.org/abs/2509.05830)
- Suh et al. (2025, revised 2026), [SubPOP](https://arxiv.org/abs/2502.16761)
- *Chiron* (2026), [arXiv 2611.24830](https://arxiv.org/abs/2611.24830)
- Binz et al. (2026), [Psych-201, on how chat training changes the match with people](https://arxiv.org/abs/2605.07632)
- [BehaviorBench](https://arxiv.org/abs/2606.24162) (2026)
- Ahn, Mao and Lee (2026), [on what twins know beyond the average answer](https://arxiv.org/abs/2608.29455)
- Netzer and Sambandam (2026), [on information close to the question](https://arxiv.org/abs/2609.13995)
- *Jev Digital Twin* (2026), [on grocery choices in a survey](https://arxiv.org/abs/2612.03130)
- Krsteski et al. (2025), [on correcting simulated answers with real ones](https://arxiv.org/abs/2510.11408)
- Maier et al. (2025), [semantic similarity rating](https://arxiv.org/abs/2510.08338), PyMC Labs and Colgate
- Brucks and Toubia (2025), [on option order](https://doi.org/10.1371/journal.pone.0319159), *PLOS ONE*
- Cummins (2025), [on 252 ways to set up one simulation](https://arxiv.org/abs/2509.13397)
- Bin Tareaf (2026), [SILICA](https://arxiv.org/abs/2608.28182)
- Vezhnevets et al. (2023), [Concordia](https://arxiv.org/abs/2312.03664)
- Chopra et al. (2024), [AgentTorch](https://arxiv.org/abs/2409.10568)
- Altera (2024), [Project Sid](https://arxiv.org/abs/2411.00114)
- Guan et al. (2025, revised 2026), [Light Society](https://arxiv.org/abs/2506.12078)
- [ABSClaw](https://arxiv.org/abs/2611.24517) (2026)
- Itkin (2026), [Poor Man's Agentic Modeling](https://arxiv.org/abs/2608.11215)
- [Amazon's 40 A/B tests](https://arxiv.org/abs/2609.01038) (2026)
- Pool and Abelson (1961), [The Simulmatics Project](https://doi.org/10.1086/267012)
- Blair and Tambe (2026), [Why Silicon Sampling Fails](https://arxiv.org/abs/2612.45751)
- Hullman, Broska, Sun and Shaw (2026), [This human study did not involve human subjects](https://arxiv.org/abs/2602.15785)
- Namazova et al. (2025), [Not Yet AlphaFold for the Mind](https://arxiv.org/abs/2508.07887), and Liu and Ding (2026), [on Centaur and instructions](https://doi.org/10.1360/nso/20250053)
- Chen, Wang, Wang and Bhatia (2026), [on economic preferences across 74 countries](https://doi.org/10.1038/s41562-026-02611-4), *Nature Human Behaviour*
- Chen, Zhu and Zheng (2026), [When Synthetic Users Fail](https://arxiv.org/abs/2607.26348)
- Vivalt (2026), [forecasting the results of economics trials](https://arxiv.org/abs/2610.38883)
- Wulff and Cummins (2026), [on silly personas](https://www.alphaxiv.org/abs/2612.silicon-crowd)
- Westwood (2025), [on AI that passes as a survey-taker](https://doi.org/10.1073/pnas.2518075122), *PNAS*
- Wang, Morgenstern and Dickerson (2025), [on flattened groups](https://arxiv.org/abs/2402.01908)
- Zhou et al. (2026), [on simulated users that are too easy](https://arxiv.org/abs/2603.11245)
- Suh et al. (2026), [on training assistants with simulated users](https://arxiv.org/abs/2605.09808)
- Manzoor et al. (2026), [AI practice for sales recruits](https://emaadmanzoor.com/salestraining.pdf)
- *MAS4BE* (2026), [Alibaba's simulated merchants](https://arxiv.org/abs/2611.36894)
- Lee, Merrill, Rocha and Karger (2026), [forecasting in simulated worlds](https://arxiv.org/abs/2611.35160), FRI
- Green and Armstrong (2011), [on role-play as a forecasting method](https://www.kestencgreen.com/group_shoes-2011.pdf)
