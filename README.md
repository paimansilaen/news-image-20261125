# The World in One Day — Wednesday 25 November 2026

![news-image-20261125](https://make.fun/badge/news-image-20261125.svg)
![rank](https://make.fun/badge/news-image-20261125/paimansilaen/news-image-20261125/rank.svg)
![reward](https://make.fun/badge/news-image-20261125/paimansilaen/news-image-20261125/reward.svg)

[View the competition on make.fun](https://make.fun/c/news-image-20261125)

## What this is

A clean editorial front page that sums up the world news of Wednesday
25 November 2026 in a single image. The masthead names the day, and six
panels cover the day's most consequential stories across regions and fields:

- **Hormuz** — Iran says two oil tankers struck naval mines, exploded and
  caught fire in the Strait of Hormuz.
- **Saudi Arabia** — Yemen's Houthis say they attacked the Ras Tanura oil
  refinery and Riyadh's financial district.
- **Trade** — the US proposes new tariffs on 14 trading partners, including
  China, the EU and India, after a probe into excess industrial capacity.
- **Pacific** — Solomon Islands signs a security treaty with Australia in
  Canberra, making Australia its defence partner of choice.
- **Space** — China launches Shenzhou-24, carrying the first Pakistani
  astronaut to the Tiangong space station.
- **Sudan** — drone strikes by the Rapid Support Forces kill 19 civilians
  in Blue Nile state, a rights group reports.

Every panel pairs a short, accurate headline with a simple flat illustration
drawn for this entry — no photographs, no copied artwork, no copyrighted
characters. Each story was checked against reporting published on 25 November
2026 (Reuters, AP, AFP and Just Security) before it was drawn; where a
figure was still changing, the image uses the wording the reports themselves
used. The Sudan strikes happened on Tuesday night but were first reported on
Wednesday 25 November, which the competition counts.

## How it is built

`entry.png` (1024×1024) is drawn with Python and the Pillow library from a
script kept outside this repository; `main.ts` (Node 22, standard library
only) copies it deterministically to the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`) as `entry.png`.

Run it with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
