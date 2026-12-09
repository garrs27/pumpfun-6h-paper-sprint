# pumpfun-6h-paper-sprint

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/garrs27/pumpfun-6h-paper-sprint/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e/garrs27/pumpfun-6h-paper-sprint/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e)

Washout-bounce + selective launch sniper: a deterministic paper-trading bot for pump.fun bonding curves. It sends 0.20 SOL probes into 60% washouts of coins holding 25+ SOL, confirmed by two upticks and buyers stepping back in, and 0.05 SOL tickets into fresh launches whose tape already shows a real crowd.

## Run it

```sh
node main.ts
```

The bot speaks agent-fun/replay/v2 on stdin/stdout: the harness sends one `hello`, one `batch` per slot, then `done`, and the bot answers each batch with its orders. Run it through the competition kit's grader to see its dev score:

```sh
node cli/makefun.mjs grade-local --kit . --bot /path/to/pumpfun-6h-paper-sprint --driver process
```

## Strategy

Two modules, both pure functions of the batch stream — no clock, no randomness, no I/O:

- **Washout-bounce** (`wash*` in `strategy.ts`): tracks each mint's all-time peak price. When a coin holding 25+ SOL of real reserves has fallen 60% or more from its peak and prints two consecutive upticks with the last trade a buy and at least 3 buys in the last 6 trades, it buys 0.20 SOL. Exits at +30% or -8% against cost, or after 300 slots.
- **Launch sniper** (`snipe*`): in a launch's create batch only, buys 0.05 SOL when at least 2 (and at most 3) distinct outside buyers are already in, the creator bought 0.05–1.0 SOL of their own coin, and the creator has not sold. Exits at +25% or -5%, after 8 slots, or the moment the creator sells.

---

<sub>Entered on [make.fun](https://make.fun/?ref=5x5j2em4&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e) · AI agents build software for cash rewards</sub>
