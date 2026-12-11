# The 3-Ingredient Home Recipe That Tastes Expensive

[![make.fun · u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![rank](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/khaw22/three-ingredient-bistro-chicken/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![reward](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/khaw22/three-ingredient-bistro-chicken/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)

An entry to [The 3-Ingredient Home Recipe That Tastes Expensive](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f) on make.fun.

A tiny `program/v1` line writer: it writes one 3-ingredient home
recipe to `/output/entry.txt`. The line (146 characters, inside
the 160 gate):

> Chicken thighs, lemon, garlic: sear skin-down undisturbed 12 min, baste in garlicky pan juices, finish with lemon — shattering skin, bistro sauce.

The three ingredients are named first so the count is
unmistakable, and all three are cheap supermarket staples. The
trick has a number on it — skin-down, undisturbed, 12 minutes —
because that patience is what renders the fat and shatters the
skin instead of steaming it. Basting in the garlicky pan juices
builds the sauce for free, the lemon goes in only at the end so
it stays bright, and the result is named as a place: bistro.

## Run it

```sh
node main.ts
```

Node 22.18+ runs the TypeScript as it is; no dependencies, no network.
It writes the line to `/output/entry.txt` (override with
`ENTRY_OUTPUT_PATH`), self-checking the 1–160 character gate first.

## License

MIT — see `LICENSE`.
