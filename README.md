# RGO Expansion

RGO Expansion is the source repository for a single EU5 mod combining fruit,
orchard, and tuber goods. It defines 18 custom raw-material goods: 15 fruit and
orchard goods plus cassava, taro, and sweet potato.

The current fruit and orchard release applies 961 starting RGO assignments:
759 reviewed assignments, 18 additional location overrides, and 184 effective
Wine-to-Grapes conversions. Tubers are integrated as goods with their own
food, demand, modifier, icon, and localization support, but have no starting
location assignments yet. Their provisional location review is incomplete;
do not treat its proposals as approved map changes. Buildings, production
methods, wineries, and broader agricultural balancing remain out of scope.

See the [synthesis design](docs/RGO-Synthesis-Design.md),
[tuber design](docs/RGO-Tubers-Design.md),
[tuber location review](decisions/tuber-location-review.md),
[asset workflow](docs/assets.md), and
[research workflow](docs/rgo-research.md) before changing these materials.
The Workshop page and change notes describe the combined mod. Publishing is
never performed by repository, build, validation, or version operations.

## Dependencies and load order

The mod is designed for a vanilla EU5 map with Historical RGOs - Global and
Just Goods. Just Goods requires Community Mod Framework (CMF). There is no
separate Just Tubers dependency; all three tuber goods are part of this mod.
Load RGO Expansion after Historical RGOs - Global and Just Goods.

## Build and validate

The repository tracks source definitions, decisions, localization, original
artwork and game-ready DDS files, Workshop materials, and game-content files.
The build refreshes generated source and assembles the complete package under
ignored `dist/rgo_expansion/`. The vanilla-derived Lancaster event override is
generated only in that package. No upstream source snapshots are bundled.

A clean checkout needs an installed EU5 copy and installed Historical RGOs -
Global and Just Goods sources. Copy
`config/rgo-research.local.example.json` to the ignored
`.local/rgo-research.json` and set the local paths before building.

```sh
npm run build:mod
npm run validate:mod
npm test
npm run typecheck
```

Install the assembled `dist/rgo_expansion` folder as one mod and enable it
after its required dependencies. Start a fresh campaign to apply the reviewed
fruit and orchard assignments. Tuber goods remain unassigned until the location
review and subsequent decisions are complete.

For in-game inspection before the full tuber review, build the explicit
provisional preview. It adds the ten saved tuber handoffs (four Cassava and six
Taro) without changing the approved decision file; Maiana Atoll remains
Coconut. This overwrites `dist/rgo_expansion` with preview assignments. Rebuild
with the default command to return to the unassigned-tuber package.

```sh
npm run build:mod:tuber-preview
npm run validate:mod:tuber-preview
```

## Research and contribution

The RGO research workflow supports the 769-location fruit inventory and the
separate provisional tuber location review. It creates place-resolution and
historical-evidence reports for human review; it does not change game
assignments. See [the research workflow](docs/rgo-research.md).

Use installed EU5 files as the source of truth for game syntax and definitions.
Treat vanilla files as read-only, follow `.editorconfig` for game-content
encoding, document location decisions, and validate the final assembled mod
before release.
