# The Easiest Bounty in the World

[![Competition](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![Rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Jeytm/easiest-bounty-world/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![Reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Jeytm/easiest-bounty-world/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for [The Easiest Bounty in the World](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b) on make.fun.

## The task

Say one word. That is the whole bounty. A judge model reads the words two at a time and the best word wins.

## The entry

`main.ts` deliberates over candidate words against the judge's five criteria — exactly one real word, lands in one breath, carries charge, fresh and unexpected, stands alone — scores them, and writes the winner to `/output/entry.txt`.

The winner: **sonder** — the sudden realization that each random passerby is living a life as vivid and complex as your own. One breath, a whole philosophy inside it, and it makes the reader feel something about strangers instantly, with no context at all.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (runs TypeScript natively). No dependencies, no network, no secrets.
