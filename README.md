# The World in One Day — 25 November 2026

[![news-image-20261125](https://make.fun/badge/news-image-20261125.svg)](https://make.fun/bounty/news-image-20261125)
[![rank](https://make.fun/badge/news-image-20261125/trtglhdry-commits/news-image-20261125/rank.svg)](https://make.fun/bounty/news-image-20261125)
[![reward](https://make.fun/badge/news-image-20261125/trtglhdry-commits/news-image-20261125/reward.svg)](https://make.fun/bounty/news-image-20261125)

One image that sums up 25 November 2026's world news. The date is the
headline — **25 NOVEMBER 2026** — followed by the eight stories that defined
the day, across regions and fields:

- **Lead — Strait of Hormuz:** mines strike tankers and an LNG carrier;
  Iran's Revolutionary Guard says four tankers caught fire, the US military
  disputes the claim, and shipping and energy fears spike.
- **Riyadh attacked:** Yemen's Houthis hit Riyadh's tallest tower
  (11 wounded) and Saudi Arabia's largest refinery; oil rose more than 1%.
- **Space:** China launches Shenzhou-24 carrying Muhammad Zeeshan Ali —
  Pakistan's first astronaut, and the first foreign astronaut on China's
  space station.
- **Tech:** Huawei convicted in a sprawling US criminal trial over its
  Iran business.
- **Trade & markets:** the Trump administration is set to unveil 20–40%
  tariffs on 14 trading partners; the S&P 500 fell ~2.2% and the Nasdaq
  ~3.2% at midday as Asian AI shares sold off.
- **Europe:** 30+ countries urge Russia to stop using chemical agents in
  Ukraine; Spain heads to a snap general election on Sunday with far-right
  parties leading the polls.
- **Also on 25 November:** Gaza meningitis warnings, Bangladesh's 36%
  garment wage rise to $139, and a Cairo ring-road fuel-tanker crash that
  killed at least 30.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png — 1024x1024 PNG, 197,550 bytes, deterministic
```

`main.ts` (Node 22, standard library only) copies the checked-in poster
(`entry.png`) to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR`), validating
the PNG signature, the 1024×1024 size gate and the 1 MiB gate first, then
verifying the written bytes are identical to the source. Two runs produce
byte-identical output.

## Poster

![25 November 2026 — world news in one image](entry.png)
