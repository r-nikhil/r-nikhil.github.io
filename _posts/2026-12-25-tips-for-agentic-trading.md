---
layout: post
title: "Agent traces as evals: tips for agentic trading"
categories: [ai, markets]
---

> Give this post to your agent and ask it to check your bot against every tip below, and to tell you which ones you are missing.

Over the last couple of months, I've been building a bunch of trading tools to trade across different types of venues.

I started with prediction markets because they felt like the right place: there is enough knowledge work and abstract data that needs to be converted into very deterministic execution code, and that felt like a good place for an LLM to start. Plus, I am also the co-founder at [Agara](https://app.agara.xyz) 😀

Eventually I moved to other venues and started market making on a bunch of platforms. Here are some things I wish I knew before I started agentic trading.

### What is agentic trading?

The word "agent" has been bastardised left, right and centre over the last couple of years. I personally like the definition from Peter Norvig (Anything that can observe the state of its environment and takes actions.) I have also written about the various definition of agents in a previous blog post of mine which you can find [here](https://rnikhil.com/2025/03/14/intro-ai-agents#what-are-ai-agents).

Let's take some examples of what a trading agent could look like. You could have a prediction market analyst agent that automatically reads the Polymarket odds and the news behind them. It doesn't necessarily trade, or come up with the trading parameters for entry, exit or sizing. Rather, it continuously monitors the odds and the news and looks for places where the two diverge.

Another could be an execution agent. It looks at all your fills and how much they cost you. It never actually trades, but it works like your execution quant, analysing what changed and what didn't. In the past, to do this you needed to understand market microstructure and run a bunch of data analysis and scripting. Now you can just ask an AI. Is this a trading agent? Probably not.

Similarly, you can just tell an AI model, "Hey, create me a delta-neutral agent" that pairs a long with a short to go after, say, a funding gap between two exchanges. Or a market maker agent that quotes both sides, watches the fills, has a cap on margin, and so on. At the end of the day, these are just trading bots, because the trading is very deterministic. There is nothing agentic about the trading itself. The agentic part is everything around it: when to trade, what to trade, where to double down. This is where I believe people bastardise the term and call everything agentic trading.

### Who this post is for

This post is for beginners who are using the latest LLMs to code up trading bots and have a basic understanding of finance and programming.

The points below aren't made up randomly. I asked Claude to go through my last three months of coding sessions and come back with an evidence list of mistakes which we made together(I compiled the below from that massive list). This was partly inspired by Theo's [thread from twitter](https://x.com/theo/status/2136193760891724100?s=20) where he made evals for his project using his agent coding history. A lot of the things here are super obvious to somebody building these bots by hand. But I am seeing a lot of folks on my timeline entirely vibe coding trading bots (the "Hey Claude! Make me a profitable trading bot" type), and the people doing that would be well served by the examples below.

### Basic data recorder and simulator infra

- Before any strategy work, run a recorder that saves every incoming message unchanged, with its arrival time, for each market you will trade and each price feed it settles on.

- Use downloaded trades(plenty of datasets on Hugging Face) to find ideas; before believing one, rerun the unchanged rule on recorded books, buying only at prices and sizes that were on offer. Your rule can also try to buy at moments when the public list shows no trade. One strategy on a prediction market exchange made 26.6 cents a share when tested on the public trade list. The same one, unchanged, lost 8.7 cents a share over 800 simulated entries on order books (the prices and sizes on offer) that we had recorded ourselves. A second idea went from +10.0 cents to -6.7 cents in the same way.

- Save the starting balance, log every confirmed fill, fee, deposit, withdrawal, reward and payout, and check cash and positions separately at each review, allowing for open bets and unpaid wins; read both again before treating a gap as missing money. Get this right early on so that your bots don't repeatedly make the same mistakes.

- Have each run print rows expected, rows read and markets with a valid price, stop when it is unexpectedly empty, and leave a missing price empty; after a repair, rerun every setting chosen on the broken data.

- Record on a small always-on server, print covered minutes per hour and the longest silence per feed every day, and block simulated trades inside every gap.

- For every column, have your agent write down when you could first have known it, and make the backtest refuse any row received after the decision time. Published timestamps can differ from the moment you could have acted. In a study of profitable Polymarket traders, a pattern of buying just after the price moves looked worth $16,035. It fell to $2,873 once we ended the window three seconds earlier, which also changed which purchases were counted (19,485 instead of 31,953). Saving both times also helps you find your own delays: when one feed looked slow, we found a backlog in our own recorder.

### The AI stuff: working with models

- It's extremely helpful to cross-review the work with multiple models. Start a new session on a different model and say: "Here are the files and the question. Recompute the result and find ways this loses money." I cannot overstate how important this was. Also ask for a separate list of every test, limit, date and warning changed in a release, and have a second model review that list first.

- Ask the agent: "Which of our rules would the program itself refuse to break right now?" Move the money rules that are missing from its answer into code. You don't want to leave too many things non-deterministic.

- When you review your own setup, open the review brief with the blocking faults, a round limit and two questions: "Is this safer than what is live now?" and "Should we place this bet at all?"

- When a change keeps failing review, ask for the smallest patch to the version that already works, or drop the change. After two failed review rounds, tell the agent: "Propose the smallest change to the live version that removes the worst risk, and compare it with dropping the feature."

### Testing: backtests, simulators, paper and going live

- Before you believe a simulated profit, make the simulator reproduce your own real orders, including the ones the exchange refused. Feed your real order log to the simulator and list, order by order, what filled live only, in the simulator only, or in both; do this for each type of market.

- Send a few tiny real orders to measure a new exchange before you build a simulator or a strategy for it. Before writing a strategy, send the smallest real orders of each type you plan to use, record delay, refusals, fee and fill, and save the results as the simulator's settings.

- Log every order with its outcome, work out what the missed ones would have paid once the market settles, and show filled and missed side by side in the daily report.

- For every simulated gain, ask your agent who loses by it and what they would do next, then search the recordings for a time they did it. This can also become a seed for your auto-research loop.

- Write the bot as one program driven by a log of events, and run that same program live, in replay and in the simulator. Before the first strategy, ask your agent for a raw event log plus one function that takes an event and returns orders, and make live, replay and simulation all call it. A simulator replays recorded market data to estimate what a bot would have done. In the first weeks each project had its own replay, and none could be trusted. So we rebuilt everything around one core: the same decision code runs live, in replay and in simulation, and events are logged for replay. Any live session can now be replayed exactly. However, you will still find instances where the simulator still filled 217 of 538 orders the exchange had refused - simulators cannot show a rival or counter-party reacting in real time.

### The math

- Have the bot report average price paid, win rate (both weighted by shares) and the gap between them in cents a share before fees on one line, and ask for all three whenever it quotes a win rate.

- Next to every rule write "one loss costs N wins", where N = price / (1 - price), and skip any price where you expect to lose more often than 1 bet in N + 1.

- Before launch, compute bets needed = 4 x price x (1 - price) / edge squared, all in dollars, and write it beside the test; if your budget cannot buy that many, say so first. A share held to the end pays $1 or nothing, so single results can swing by tens of cents, while the edges in these examples (average profit per share) are only a few cents. To see a 3-cent edge on 50-cent shares above the noise takes at least 1,100 separate bets, and a 1-cent edge at 90 cents takes about 3,600. (This math is specific to my setup but ask your AI to come up with something similar)

- Before posting prices to earn rewards, work out how many days of reward it takes to earn back the worst single fill. (This one is for LP reward farmers.) For each market, compute days to earn back = cost of your largest order if fully taken / your daily reward there, and make position limits count open orders as well as holdings.

- Put the venue's current fee formula in both the backtest and the bot, and drop any rule whose edge per share is not clearly above the fee at its own average price. Convert fees to cents per share at your own price and subtract them from the edge, because they can take most of it. Keep a very close eye on the fee curve on a lot of exchanges.

### Infra: running it 24/7

- Build and test the way back on before you add an automatic stop or a planned end time. For each automatic stop, write down who or what turns the bot back on and within how many minutes, and require a cash gap to show twice before it stops anything.

- Let a plain script watch the bot and send faults to someone's phone, and call an AI agent when a fault needs judgment. Ask your agent for a read-only script that prints OK or a named fault and messages your phone, then stop a test bot on purpose and time how long it takes until you know.

- Treat an order with no clear answer as still live, and keep its money reserved until the exchange's records settle it. Give your agent a one-page table of order states that includes "unknown", then ask for a random test that delays, repeats and reorders every exchange message. I have an one-pager for every exchange. 

- Save the starting balance and any triggered stop to disk, so a crash can restart the bot and a loss stop cannot be erased. Restart the bot on purpose twice, after a simulated crash and after a simulated loss stop, and check that the loss total carries over and only the first one starts trading again.

- Stop a bot as a checked procedure: block new orders, settle those on their way, cancel, then confirm twice that no orders are open. Write one stop script that blocks new orders, waits for those on their way, cancels, waits out the exchange's reporting delay, reads a complete and empty order list twice at least five seconds apart, then cancels once more; an expiry time on orders is an extra safeguard we have not proven.

- Before launch, write down the processor load and the number of empty markets that trigger a rollback, then go in order: dry run, minimum size, full size.

- Close a project from a written list of everything you started, and leave a handoff file that the next agent can follow. Keep one file that lists every process, timer, scheduled agent and open position with its stop command, and have a second agent confirm that each one is gone.

### Research process: finding an edge with agents

- Choose your rule on one stretch of dates, write it down, then score it once on later dates it has never seen. Give the agent two date ranges, lock the second one, allow each written-down rule one run on it, and have the scoring program log every time it opens those dates.

- Run a control with no added skill through the same search as your real models, and compare how often each passes. Tell the agent: "Take the market price, add random noise, send it through the identical search, and report its pass rate next to the real one."

- Check that every filter in a backtest uses only what the bot could have known when it sent the order. For every filter, ask the agent: "Could the bot have known this at the moment it sent the order?" Then plant a leak on purpose and check that your leak test finds it.

### Prediction-market specifics

- Write down each market's settlement rules before you price it, because two markets with the same name can pay differently. We compared 4,017 identical time windows on two prediction markets, and 373 of them (9.29%) paid out differently, because each venue used its own price source. On a third venue our model took the first price it saw as the starting line; the official one was different in 222 of 351 windows, and in 9 of them that pointed to the wrong winner. For every market, have the agent fill in outcome, price source, reading time, rounding, tie rule and end date from the written rules, then settle past events with it and explain every mismatch.

- When agents estimate a probability, have two or more do it separately and hide the current price from them. Ask at least two agents, ideally different models, for a probability from the same sources without your price or each other's answer; use the average, and trade smaller when they are far apart.

- Before chasing a venue's rewards for posted prices, read how it scores each single order, because cleverer pricing may add nothing. Read the score the venue itself reports for every order and market, alarm on any market with orders but no score, and test price ideas against how others really react.

- If a liquid venue lists an equivalent contract, test quoting a little outside its price, and measure both trading results and reward income. Check first that both contracts settle the same way, set a margin outside the bigger venue's price, and lean your prices so that reducing your position is the more attractive trade for others.

### Cost and limits of running agents

- Before you rely on a scheduled agent, set its saved permissions and watch one full run finish without touching anything. Save the job with an explicit list of commands it may run unasked, have it test its connection first, trigger it once, leave the keyboard, and accept it only when its report file appears.

- When a limit or crash cuts an agent off, resume the same session and have it read its progress file. Tell every agent to write its result file early and update a progress file; when one dies, resume it by session id, a few at a time, restating that it may write files.

- Keep each bot's rules and current state in one short file that every new agent session reads first. Record what is running, the limits, how to restart and the next step. After each correction, have the agent delete the old line and show you the new one.

- When several agent sessions share code or a server, write down who owns what and name one session that approves changes. Write one file that names the owner of each bot, folder and account, have every new or copied session read it, and give each session its own copy of the code.

- Give every long research run a token or time budget, a written end condition, and permission to report that nothing qualified. Put this in the brief: "Stop at this many hours or tokens, or when the question is answered. No result is an acceptable result." Check on the run before you sleep lol. You don't want to wake up to exhausted token bugets like me.
