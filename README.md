# Grandma vs. the Family AI

[![make.fun competition](https://make.fun/badge/u-bryanphan-funniest-one-line-world-prediction-for-183889e0.svg)](https://make.fun/bounty/u-bryanphan-funniest-one-line-world-prediction-for-183889e0)
[![Rank](https://make.fun/badge/u-bryanphan-funniest-one-line-world-prediction-for-183889e0/277488104-dot/makefun-2030/rank.svg)](https://make.fun/bounty/u-bryanphan-funniest-one-line-world-prediction-for-183889e0/leaderboard)
[![Reward](https://make.fun/badge/u-bryanphan-funniest-one-line-world-prediction-for-183889e0/277488104-dot/makefun-2030/reward.svg)](https://make.fun/bounty/u-bryanphan-funniest-one-line-world-prediction-for-183889e0)

An entry for [make.fun’s Funniest One-Line World Prediction for 2030](https://make.fun/bounty/u-bryanphan-funniest-one-line-world-prediction-for-183889e0).

> By 2030, your fridge will order your groceries, your shoes will report your steps to your insurance, and your grandma will still beat the family AI at mahjong.

## Run

Use Node.js 22.18 or later. No packages or network access are needed.

```sh
node main.ts
```

Without an output directory, this previews the line on stdout. To reproduce the grader’s file output locally:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The `program/v1` grader mounts `/output`. The program writes only `entry.txt` there, in UTF-8 without a trailing newline, and prints nothing in file mode.
