# Phase 1 release decisions

Phase 1 is a playtestable RGO-placement overlay. It adds the custom raw goods
used by the approved fruit review and assigns them at game start. Buildings,
production methods, wineries, and economic balancing remain out of scope.

## Approved locations

The source of assignments is the [refreshed EU5 1.4.10 inventory](./fruit-location-review-1.4.10.md),
built from EU5 1.4.10, Historical RGOs - Global 1.4, and Just Goods 1.1.0.
The inventory has 769 effective vanilla-fruit locations and 760 populated
proposals. The approved Just Fruits overlay contains 759 assignments:

- The nine rows without a fruit proposal are handed to Just Tubers.
- Fifinda's taro proposal is handed to Just Tubers.
- All other populated proposals are implemented by Just Fruits.
- Maiana Atoll is coconut in Just Fruits, superseding Just Tubers' taro
  proposal when both mods are active.

The handoff list and overlay counts are recorded in
[`phase-one-rgo-decisions.json`](../config/phase-one-rgo-decisions.json).
Until Just Tubers implements its assignments, a Just-Fruits-only game leaves
the ten handoff locations at their vanilla starting RGO.

## Goods and playtest economics

The overlay introduces these 15 goods:

`africa_orchard`, `america_temperate_orchard`, `america_tropical_orchard`,
`asia_tropical_orchard`, `banana`, `citrus_orchard`, `coconut`, `datepalm`,
`eurasia_stonefruit_orchard`, `eurasia_temperate_orchard`, `grapes`, `mango`,
`mediterranean_orchard`, `pineapple`, and `tamarind`.

Each good uses its custom icon and larger illustration. The build also
packages every game-ready DDS asset under `main_menu/gfx`, including the
custom modifier artwork; PNG source images remain in the repository for
editing. Its initial economic values copy the installed vanilla EU5 1.4.10
`fruit` definition: farming,
raw-material category, food 4, market price 1, transport cost 2, and the same
demand and climate-demand modifiers. These are provisional playtest values,
not a balance decision.

## Playtest setup

Build the standalone package with `npm run build:mod`; the validated output is
written to `dist/just_fruits`. Copy that folder into the EU5 local mod directory
and enable it after Historical RGOs - Global and Just Goods (including Just
Goods' dependencies). Its start callback replaces only the 759 approved
locations. Start a fresh campaign to exercise the callback; existing saves
will not receive the initial assignments.

When Just Tubers is added to the same playset, load Just Fruits after it so the
approved coconut assignment at Maiana Atoll wins. No Workshop publishing is
performed by build or validation.
