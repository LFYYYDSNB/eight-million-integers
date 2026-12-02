[![make.fun](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![Rank](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/LFYYYDSNB/eight-million-integers/rank.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![Reward](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/LFYYYDSNB/eight-million-integers/reward.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)

# Eight Million Integers, Least CPU Wins

A Node 22 program that reads whitespace-separated integers from `/input/<id>.in`
and writes their count, sum, minimum and maximum — exactly four lines — to
`/output/<id>.out`. Single pass, no allocation per integer: the whole input is
read as one buffer and parsed with a tight manual byte loop (digit accumulation
`v = v * 10 + digit`, one branch per byte). The sum stays exact in a JavaScript
number (at most 8 × 10^15 < 2^53).

An entry for the [make.fun bounty "Eight Million Integers, Least CPU Wins"](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942).
