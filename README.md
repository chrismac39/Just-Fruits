# RGO Expansion - Fruits

This is the source repository for the EU5 mod **RGO Expansion - Fruits**.
It contains synthesis-specific artwork, design notes, and Workshop materials.
Phase 1 is complete. The standalone RGO-placement overlay defines the approved
fruit and orchard goods and applies 961 location assignments at game start:
759 reviewed assignments, 18 additional location overrides, and 184 effective
Wine-to-Grapes conversions. Its in-game behavior has been confirmed in a
playtest. Three reviewed proposals are explicitly superseded by user-directed
assignments. Phase 2's buildings, production methods, wineries, and economic
balancing remain proposals and are not required for Phase 1. Vanilla `fruit` remains defined for
compatibility, but its direct and population demand are disabled. The four
vanilla event baskets replace generic Fruit with Just Fruits goods, and
Lancaster's Madagascar production check recognizes the current Just Fruits
fruit RGOs. Ten handoff locations still require Just Tubers to remove generic
Fruit from a combined playset.

The design is expanding beyond RGO geography toward agricultural development,
secondary crop cultivation, and deliberate specialization over the campaign.
Regional orchard RGOs remain meaningful long-term systems; advances, buildings,
and production methods may represent cultivation and labor choices without
proliferating individual fruit commodities. These mechanics are proposals
requiring EU5 validation and phased design, not implemented features.

The mod is organized in two phases. **Phase 1**, the straightforward RGO
placement release, is complete. **Phase 2** will implement the broader
agricultural system, including its buildings and production methods; those
mechanics remain separate from the completed Phase 1 release.

The planned playset is more vanilla-friendly: vanilla EU5 remains the map
baseline, with Historical RGOs - Global and Just Goods. For a fruit-free
starting map, enable Just Tubers as a recommended companion: ten locations are
intentionally handed off to it and otherwise retain vanilla Fruit. Just Tubers
is not a hard dependency because tuber crops remain outside this mod's roster.
Just Goods requires Community Mod Framework, so CMF is an indirect dependency.
More Locations is intentionally out of scope for this version.

The art files are stored under `main_menu/gfx/` in EU5's game-content layout.
The Workshop description and thumbnail are under `workshop/`. See
[the design notes](docs/RGO-Synthesis-Design.md) and
[asset workflow](docs/assets.md) before changing these materials.

Localization source files are tracked under `main_menu/localization/`. Each
supported locale currently uses the English strings with its matching
`l_<locale>:` header. The build discovers locales from vanilla goods
localizations, validates the source files, and writes generated discovery-event
and modifier strings to a companion tracked localization file for each locale.

The repository tracks the mod sources and release collateral needed to
assemble the Workshop package: metadata, goods and RGO decisions, localization,
all game-ready DDS assets and their editable artwork, the Workshop page,
thumbnail, change notes, and game-content files under `in_game/` and
`main_menu/`. `npm run build:mod` refreshes these tracked game-content files
and assembles the complete local package in `dist/`, which remains generated
and ignored. The full vanilla-derived Lancaster event override is generated
only in `dist/` and is not mirrored into tracked source. A clean checkout still
requires an installed EU5 copy and the installed Historical RGOs - Global and
Just Goods sources; upstream source files are not bundled. Copy
`config/rgo-research.local.example.json` to the ignored
`.local/rgo-research.json` and set the local paths before building.

Build and validate the final assembled mod with:

```sh
npm run build:mod
npm run validate:mod
```

The build requires the installed-source paths in the ignored
`.local/rgo-research.json` configuration and writes to `dist/just_fruits`.
Copy that folder to the EU5 local mod directory, enable it after Historical
RGOs - Global and Just Goods (including Just Goods' dependencies), and start a
fresh campaign. For a fruit-free playset, enable Just Tubers alongside Just
Fruits and load Just Fruits after it so the approved coconut assignment at
Maiana Atoll wins. If Just Tubers is omitted, its ten handoff locations remain
vanilla Fruit. See the
[Phase 1 release decisions](decisions/phase-one-release.md).

The repository also includes a two-stage RGO research workflow for the
769-location fruit inventory. It creates place-resolution candidates and
historical evidence reports for human review; it does not change game
assignments. See [the research workflow](docs/rgo-research.md) for setup and
usage.

Cassava, taro, and sweet potato are tracked separately in the sibling
Just Tubers project; they are not part of this fruit mod's roster.

The earlier Concordia profile used a shared RGO Harmony compatibility map.
That shared map and Concordia's package snapshots are intentionally not
included here; compatibility work must be separately reviewed and its source
permissions documented before distribution.

## Contributing

Use the installed EU5 files as the source of truth for game syntax and
definitions. Treat vanilla files as read-only, follow `.editorconfig` for
game-content encoding, and validate the final assembled mod before release.
No Workshop upload is performed by repository or build operations.
