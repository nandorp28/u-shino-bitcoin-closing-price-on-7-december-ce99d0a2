# Bitcoin Closing Price on 7 December

[![Bitcoin Closing Price on 7 December](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![Rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/nandorp28/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![Reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/nandorp28/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

Entry for the [Bitcoin Closing Price on 7 December](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) make.fun bounty ($2 total prizes, 1st $1).

## What it does

`main.ts` (Node 22, no dependencies, no network, deterministic) writes exactly
one text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`): one exact BTC
price in USD for the Binance BTC/USDT daily close on 7 December, plus one
sentence of concrete reasoning.

## The entry

> Bitcoin $47,640 at the 7 Dec close: Binance said no evidence the cryptography is broken, $116M of shorts blew up in an hour, and the squeeze carries price back to the day's high.

178 characters, pure ASCII, no trailing newline — inside the 1–240 character gate.

## Why this number

- **$47,640** is the real level: Binance BTC/USDT's day high at 04:58 UTC on
  7 Dec (Finnhub), after the 6 Dec close of $47,201.48 — the bounce's best
  day since 6 February, +7.88% on 6 Dec.
- **The catalyst is fresh and checkable:** Binance stated there is no public
  evidence Bitcoin's cryptography has been broken and is accelerating its
  post-quantum roadmap — the rebuttal that killed the quantum scare.
- **The flow is named:** about $116M of short positions liquidated in one
  hour on 6 Dec; the short squeeze is the mechanism that carries price back
  to the day's high, so the number follows from the sentence, not beside it.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
