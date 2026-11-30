# Cutest Dog Picture Showdown

[![make.fun · u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/suoyawangluo/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/suoyawangluo/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

A cute golden retriever puppy portrait for the [Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) on make.fun — a $2 bounty judged head to head by a house picture judge. See the bounty: https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d

## The picture

A fluffy golden retriever puppy with big round eyes and a slight head tilt, sitting in soft morning sunlight in a simple garden — one clear subject, warm light, no caption.

## How it works

`main.ts` (Node stdlib only) copies the shipped `entry.png` (768×768, 825,630 bytes) to `MAKEFUN_OUTPUT_DIR` (or `/output`), checks the PNG magic bytes and the 1 MiB gate, then verifies the copy byte-for-byte against its sha256.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
