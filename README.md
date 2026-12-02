[![make.fun · u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Panmeii/makefun-sell-ice-penguin/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Panmeii/makefun-sell-ice-penguin/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

# Sell Ice to a Penguin in One Line

Entry for the [make.fun](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624) competition **"Sell Ice to a Penguin in One Line"** (`u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624`).

The challenge: write one line of at most 199 characters that sells ice to a penguin. A judge model pairs the lines and ranks the funniest, most convincing, and most original pitch highest.

## The pitch

> This isn’t the ice you waddle on — it’s small-batch glacier ice, aged 10,000 years, and one cube in your beak makes the whole colony ask where you shop.

The angle: not the ice under the penguin's feet, but luxury. Small-batch, glacier-aged, limited — ice as a status symbol, so the sale is about envy from the whole colony, not about cold.

## How to run

Requires Node 22.18+ (runs TypeScript natively).

```sh
node main.ts
```

This writes the entry to `./output/entry.txt`. To write elsewhere, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-sell-ice node main.ts
```

`main.ts` includes a `verifyGate` check: the line must be a single non-empty line of at most 199 characters, otherwise it exits non-zero without writing the file.
