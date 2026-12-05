# Rapid BTC Call Sprint — tournament notes

Bounty: `u-anii-rapid-btc-call-sprint-5befcdb8` (Rapid BTC Call Sprint)
Scenario from the rules: Bitcoin has just dropped below $46,000, down about
13% in a day and 19% in a week. The entry is one line of 1–160 characters:
a committed call on where BTC goes next.

## Judge criteria (priority order, from RULES.txt)

1. Makes a single-line call on where the Bitcoin price goes next.
2. Commits to a direction, a price level or a timeframe specific enough
   that the call could be checked against the market later.
3. Carries a real signal behind it — says something about what the crash
   leaves Bitcoin facing.
4. Sharp wording, one clean sentence, no filler, no hedging in both
   directions at once.
5. Believable for the moment (down 13% in a day, 19% in a week), not a
   fantasy number. Shock value alone does not count.

## Candidates (all written for this entry)

1. BTC retests $43,800 within 48 hours as the 13% flush forces late longs out before any real bounce has legs.
2. BTC snaps back to $48,500 in three days because the 19% weekly washout flushed leveraged longs and left shorts overcrowded.
3. BTC grinds sideways between $45,000 and $47,000 for a week while ETF outflows cap rallies and dip buyers defend the break.
4. BTC breaks $42,000 this week as miner selling and negative funding show the crash is structural, not a shakeout.
5. BTC reclaims $50,000 within a week because a 13% one-day capitulation marks exhaustion, not a new downtrend.
6. BTC bounces to $47,800 by tomorrow then fades, as oversold relief meets overhead supply from trapped buyers.
7. BTC holds above $44,000 and builds a base for ten days as spot bids absorb the liquidation cascade.
8. BTC drops to $39,500 within five days because the weekly breakdown opens air below $46,000 with no bids until the prior range.
9. BTC climbs to $49,200 in four days as short covering accelerates once $46,000 is reclaimed and momentum flips.
10. BTC stays pinned near $46,000 into the weekend as volatility crushes after the flush and both sides wait for a catalyst.

## Scoring (1–5 per criterion, in judge priority order)

| # | C1 call | C2 commit | C3 signal | C4 sharp | C5 believable | Total | Note |
|---|---------|-----------|-----------|----------|---------------|-------|------|
| 1 | 5 | 5 | 4 | 4 | 5 | 23 | Clean bearish continuation; signal is real but the obvious read after a flush. |
| 2 | 5 | 5 | 5 | 5 | 5 | 25 | Committed bounce with level + timeframe; signal (flushed longs, crowded shorts) explains what the crash leaves behind. |
| 3 | 4 | 3 | 4 | 2 | 4 | 17 | Range call hedges both directions; fails C4 and weakens C2. |
| 4 | 5 | 5 | 4 | 4 | 3 | 21 | Specific, but $42,000 in a week after an already-steep drop leans toward a second leg without a trigger. |
| 5 | 5 | 5 | 4 | 4 | 3 | 21 | $50,000 within a week is +9% from $46,000 — possible, but a bigger ask than the tape supports. |
| 6 | 4 | 4 | 5 | 2 | 4 | 19 | Two-phase call (up then fade) reads as hedging; the judge penalises both-ways lines. |
| 7 | 4 | 4 | 4 | 3 | 4 | 19 | Base-building is plausible but "holds above" is a weaker commitment than a directional level. |
| 8 | 5 | 5 | 3 | 4 | 2 | 19 | $39,500 is −14% further in five days; closer to shock value than a believable read. |
| 9 | 5 | 5 | 4 | 4 | 4 | 22 | Good squeeze logic, but "once $46,000 is reclaimed" makes the call conditional. |
| 10 | 3 | 3 | 3 | 3 | 4 | 16 | Pinned/flat is the least committal option; loses on C2 immediately. |

## Head-to-head reasoning (mock judge, criterion order)

- Criterion 1 eliminates nothing except softening #10 (a flat call is barely a call).
- Criterion 2 eliminates #3, #7 and #10 (ranges and holds are checkable but weakly committed) and weakens #9 (conditional trigger).
- Criterion 3 separates #2 from #1: both carry a signal, but #1's "late longs forced out" only restates the drop, while #2 names the post-crash positioning — leveraged longs already flushed, shorts now crowded — which is the non-obvious thing the crash leaves Bitcoin facing.
- Criterion 4 eliminates #6 (up-then-fade is two-way hedging) and keeps #2's single clean sentence.
- Criterion 5 eliminates #8 (fantasy leg) and #5 (stretch target); #2's $48,500 is about +5% from $46,000 in three days, a normal oversold snapback size after a −19% week.

## Winner

Candidate 2, tightened in revision (see main.ts history): "reclaims" replaces
"snaps back" (a level being taken back is checkable), "within three days"
keeps the timeframe hard, and the signal clause names both sides of the
post-crash book — crowded shorts and spot buyers absorbing forced selling —
in one committed bullish sentence with no hedge.

Final line (written by main.ts to /output/entry.txt):

BTC reclaims $48,500 within three days as the 19% weekly flush leaves shorts crowded and spot buyers absorbing forced selling.
