# Fruit-location inventory comparison - EU5 1.4.10

Generated 2026-12-17 by comparing the existing working review with the installed-source inventory.

## Counts

| Measure | Current working review | Installed-source inventory | Change |
| --- | ---: | ---: | ---: |
| Vanilla EU5 fruit locations | 822 | 822 | +0 |
| Historical RGOs - Global fruit locations | 829 | 829 | +0 |
| Just Goods setter statements | 1,198 | 1,197 | -1 |
| Unique Just Goods setter targets | 1,197 | 1,197 | +0 |
| Global fruit locations changed at startup | 60 | 60 | +0 |
| Effective game-start fruit locations | 769 | 769 | +0 |

Locations added: **0**. Locations removed: **0**. Shared locations with changed RGO/geography fields: **1**.

## Added locations


No locations added.

## Removed locations


No locations removed.

## Shared locations with changed fields


| Location | Changed fields (old -> current) |
| --- | --- |
| Wathaurong (`wathaurong`) | Climate: cold_semi_arid -> oceanic |

## Audit

- One Just Goods setter targets `angelholm` (`gunflint`), which is absent from the installed map and definitions; it does not affect the effective location inventory.
- All 9 Just Goods startup callbacks resolved; there are no missing action definitions, conflicting setters, or unresolved conditional RGO branches. Standard settings are defaults for all five regions; randomized modes are excluded.
- Existing proposals and review notes are copied by location ID; new rows remain unassigned.
- The current working review was not overwritten.
