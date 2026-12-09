// Pump.fun 6H Paper Sprint entry: washout-bounce on liquid coins + a selective
// launch sniper for breadth (20+ coins with a round trip of at least 0.01 SOL).
//
// Run by the grader as `node /bot/main.ts`. The strategy lives in strategy.ts;
// the wire protocol (agent-fun/replay/v2) lives in the kit's SDK shim under
// vendor/. No clock, no environment, no randomness: the bot is a pure function
// of the batches it is fed, so the two grading runs agree byte for byte.
//
// Diagnostics go to stderr only: stdout carries replies and nothing else, so
// logging here can never leak into the action log.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onBatch: (state, batch) => strategy(state, batch),
  onDone: (state, done) => {
    const start = BigInt(state.hello.capital.lamports);
    const net = state.cash - start;
    console.error(
      `done (${done.reason}): cash ${state.cash} lamports, ` +
        `net ${net >= 0n ? '+' : ''}${net} lamports, ` +
        `${state.positions.size} positions left, ${state.seq + 1} batches answered`,
    );
  },
});
