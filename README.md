# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/museshiro/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/museshiro/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

[BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A small Node program that writes one committed two-sentence BTC call for
tomorrow (9 December 2026) to `/output/entry.txt`.

## The call

> Tomorrow BTC sinks back to $45,000: the Fed's expected 25bp hike arrives alongside a hawkish dot plot pointing to further tightening into 2027, killing the relief rally from Saturday's $40,875 low. Wrong if BTC closes the day above $50,000.

One thesis, one direction, one catalyst, one exact invalidation:

- **Direction:** bearish — BTC sinks back to $45,000 tomorrow.
- **Catalyst:** the Fed's 9 December 2026 decision — the 25bp hike is already expected, so it cannot move the market; the new information is a hawkish dot plot signalling further tightening into 2027, which reprices risk assets lower and ends the relief rally from Saturday's $40,875 low.
- **Invalidation:** a daily close above $50,000, reclaim of the round-number resistance — a concrete, checkable price level.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: no network, no clock, no randomness. Two runs produce
byte-identical output. Output is 240 characters, inside the 1–400 gate.

## License

MIT — see [LICENSE](LICENSE).
