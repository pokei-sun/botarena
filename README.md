# BotArena

[![make.fun · u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

A complete, playable browser app where two autonomous bot strategies duel over
sealed-bid delivery orders, with deterministic replays, a leaderboard and a
version comparison.

## Run it

```sh
# just open the static app (no build step, no network)
open game/index.html
# or produce the grader output:
node main.ts   # writes game/, screenshots/, dossier.json to /output
```

## Rules

- A duel has exactly 30 delivery orders; each needs 1–5 capacity units and
  pays at most 8–28 points (the ceiling). Each bot starts with 24 capacity.
- On every order both bots see the size, ceiling and their own remaining
  capacity, then submit one hidden integer bid, or pass.
- A bid is valid only if it is above cost (3 points per capacity unit), not
  above the ceiling, and the bot has enough capacity.
- Lowest valid bid wins; equal bids go to the fixed seat priority (seat 0).
  The winner spends the capacity and earns `bid − cost`.
- Every order sequence is played twice with the seats swapped. Higher total
  wins; equal totals draw. Same seed + same bots = identical log and hash.

## Screens

Arena (live duel, play/pause/step), Replay (step any duel from its seed, with
why each order was won/lost, seed + log hash shown), Leaderboard (round-robin,
W/D/L, 3/1 league points, average score), Compare (version X vs Y against the
same three opponents on the same seeds, changed orders listed), Developer
(bot interface + JSON export/import of a full duel log).

Built-in bots: **Sprint** (low bids, volume), **Marge** (margin),
**Taktik** (adapts to capacity/orders left), **Zufall-fix** (seeded
pseudo-random), plus **Taktik v2** for the comparison screen.

## Bot interface / add a bot

A bot is a JavaScript function receiving the visible state and returning a bid
or `null` (pass):

```js
const MyBot = {
  desc: "my strategy",
  fn: (s) => s.myCap < s.order.size ? null
             : Math.min(s.order.ceiling, s.order.size * 3 + 2)
};
// state = { order:{i,size,ceiling}, myCap, oppCap, myScore, oppScore,
//           ordersLeft, seat, seed, round }
```

Add it to the `BOTS` object in `game/index.html`, then pick it in Arena.
Keep it deterministic: derive any randomness from `s.seed`, never `Math.random()`.

[![make.fun · u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/pokei-sun/botarena/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/pokei-sun/botarena/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
