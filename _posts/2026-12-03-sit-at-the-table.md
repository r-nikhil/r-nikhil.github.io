---
layout: post
title: How to make people sit at the table?
categories: [poker, markets]
---

> This is a post on why sharps leave as soon as retail does, and a short explainer for the recent closure of multiple market makers in crypto.

As with any (consumer) product, solving for the first-time user experience (FTUE) is absolutely important. During my time building the poker product, that meant ensuring that a user, whenever they open the app, always has a poker table to go and join. In other words, you had to be a liquid venue with active tables at various stakes to provide a good experience. A big part of this is ensuring existing tables run for long hours (or new ones start immediately) and don't break often, which means ensuring players play long sessions without getting up from the table.

If you actually go and investigate the top reasons why people leave a table (aggregated from the site's or exchange's point of view), a big one of them it is that the incentive dynamics of the table change as soon as the losing (fish) player leaves. After rake(fees), and with no other monetary incentive, it doesn't make economic sense for the high-volume regular players to continue playing. They all leave the table, which kills the action, which in turn makes the venue look empty and ruins the experience for the incoming retail user.

{% include diagrams/liquidity-loop.svg %}

Similar dynamics exist in trading exchanges and prediction markets as well. They are also marketplaces where informed traders (sharps or MMs) make a living (mostly) by having uninformed retail flow as their counterparty. They go to great lengths to compete for this retail flow, first and exclusively (if possible). They also lose interest in an exchange as soon as these retail users leave, because their margins after infra, salaries and overheads don't justify their time or opportunity cost. This is also why we see a lot of crypto MMs shutting down these days in the absence of retail trading volume (especially when most of these MMs' major revenue source is token market making).

And remember: for an exchange or a poker website operator, these people are the supply side of the equation. It's like a user coming to a poker site at 5am and not finding anybody to play against. Or a trader coming to [Agara](https://app.agara.xyz) and not having their orders fill at 3am on a BTC 5-minute crypto market. This is also why special incentives like [LP rewards](https://docs.agara.xyz/lp-incentives), [taker delays](https://docs.agara.xyz/taker-delay) and maker rebates exist for these participants. There are some exceptions to this where in venues like Pinnacle, a lot of price discovery happens and sharps and MMs trade in small sizes.

For example, at Agara we run [liquidity programs](https://docs.agara.xyz/lp-incentives) that pay MMs to keep resting orders up 24 hours a day, so that no matter when a user comes, they always find somebody to trade against. In poker, we used to pay people to take a seat at empty tables to get them started, and we gave rakeback.

Liquidity is a delicate balance. Retail brings the flow, sharps and MMs bring the prices, and each side only stays while the other is there. The operator's job is to keep both seated through the quiet hours, because an empty table is much harder to restart than a running one is to keep going. 

Liquidity does after all beget more liquidity.
