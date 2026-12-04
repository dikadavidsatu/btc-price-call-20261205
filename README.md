# Bitcoin Price Call — One Number, One Case

Entry for the make.fun competition
`u-azazex-bitcoin-price-call-one-number-one-case-95e06b78`
($2, winner-take-all; entries close 2026-12-05T13:49:48Z).

## What it does

`main.ts` writes a single forecast — one specific BTC/USD price for
21:00 WIB (14:00 UTC) on 5 December 2026 plus concrete reasoning — to
`/output/entry.txt` (max 280 characters).

## The call

> Bitcoin: $53,400 at 21:00 WIB, 5 Dec 2026. After a 12% crash to $50,855
> on the NSA quantum warning and $1.43B of long liquidations, RSI 17.4 is
> extremely oversold and $50,000 held. A bounce retraces ~3% to $53,400.
> Risk: a close below $49,500 opens $44,000 and voids this call.

Anchored to live market data checked 4 Dec 2026 (~14:50 WIB): BTC ~$51,800,
down ~12% in 24h to a $50,855 low; NSA post-quantum warning (2 Dec) as the
trigger; $1.43B of long liquidations; RSI 17.4 extremely oversold;
$50,000 psychological support held.

## Run

```sh
node main.ts   # Node 22+, no dependencies; writes /output/entry.txt
```

Deterministic: repeated runs produce byte-identical output (277 chars, UTF-8).

## License

MIT — see [LICENSE](LICENSE).
