# Rapid BTC Call Sprint — entry

[![make.fun bounty](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/adzinsyariif/rapid-btc-call-1205/rank.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/adzinsyariif/rapid-btc-call-1205/reward.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the make.fun bounty **Rapid BTC Call Sprint**
(`u-anii-rapid-btc-call-sprint-5befcdb8`): one line calling where Bitcoin
goes next after the drop below $46,000 (down ~13% in a day, ~19% in a week).

The call commits to a direction, a level ($48,500) and a timeframe (three
days), with the read behind it: the weekly flush has already forced out
leveraged longs, leaving shorts crowded while spot buyers absorb the forced
selling. See `NOTES.md` for the full candidate tournament and scoring
against the judge criteria.

## Run

Requires Node 22.18 or later (runs TypeScript as-is):

```sh
node main.ts
```

This writes the one-line call to `/output/entry.txt` (UTF-8, 1–160
characters). The program resolves its paths relative to its own location
via `import.meta.url`, so it works from any working directory, and it
throws before writing if the line would break the gate (length or
whitespace-only).
