# Fruit and Tuber Goods Economic-Value Review

This review compares food value, default market price, transport cost, demand,
market-availability gates, and wealth-impact thresholds in the installed EU5
vanilla definitions, installed Just Goods Cheese definition, and current RGO
Expansion goods.

“Base price” below means `default_market_price` in the goods definition. The
actual market price may vary. “Not specified” means the field is absent from
that good's definition; this review does not infer a runtime default. “None”
marks fruit and orchard rows where the threshold is intentionally omitted.

| Good | Food value | Base price | Transport cost | Wealth threshold |
|---|---:|---:|---:|---:|
| Vanilla Fruit | 4 | 1 | 2 | Not specified |
| Vanilla Wheat | 8 | 1 | Not specified | Not specified |
| Vanilla Legumes | 5 | 1 | 2 | Not specified |
| Vanilla Tobacco | Not specified | 3 | Not specified | Not specified |
| Vanilla Cocoa | Not specified | 4 | Not specified | 0.75 |
| Vanilla Chili | Not specified | 5 | 0.5 | 1.1 |
| Vanilla Beeswax | 2.5 | 2 | Not specified | Not specified |
| Just Goods Cheese | 4 | 2.5 | 1 | 0.75 |
| Just Goods Cinnamon | Not specified | 5 | 0.5 | 1.1 |
| Afrotropic | 4 | 1 | 1 | None |
| Nearctic | 4 | 1 | 1 | None |
| Neotropic | 4 | 3 | 1 | 0.75 |
| Paleotropic | 4 | 3 | 1 | 0.75 |
| Banana | 4 | 3 | 1 | 0.75 |
| Citrus | 4 | 4 | 1 | 0.75 |
| Coconut | 4 | 2 | 1 | None |
| Dates | 4 | 3 | 1 | 0.75 |
| Drupes | 4 | 1 | 1 | None |
| Palearctic | 4 | 1 | 1 | None |
| Grapes | 4 | 2 | 1 | None |
| Mango | 4 | 4 | 1 | 0.75 |
| Xeric | 4 | 3 | 1 | 0.75 |
| Pineapple | 4 | 4 | 1 | 0.75 |
| Tamarind | 4 | 3 | 1 | 0.75 |


## Findings

- All 15 RGO Expansion fruit and orchard goods match Cheese on food value. Each has an explicit
  crop-specific base price; none remains at Cheese's base price of 2.5.
- The nine goods priced at 3 or higher have wealth-impact threshold 0.75.
  The six goods priced below 3 omit the wealth-impact threshold entirely.
- All 15 RGO Expansion fruit and orchard goods use transport cost 1, matching
  the Just Goods Cheese baseline. Vanilla Fruit remains at transport cost 2.
- Afrotropic, Nearctic, Palearctic, and Drupes use a base price of 1, matching
  vanilla Fruit.
- Coconut and Grapes use a base price of 2.
- Neotropic, Paleotropic, Banana, Dates, Xeric, and Tamarind use a base price
  of 3.
- Citrus, Mango, and Pineapple use a base price of 4 to match vanilla
  Cocoa. These three, like the other fruits, have food value 4; all use
  wealth-impact threshold 0.75.
- Vanilla Wheat has food value 8 and base price 1; its definition does not
  specify transport cost or wealth-impact threshold. Vanilla Legumes has food
  value 5, base price 1, and transport cost 2; its definition does not specify
  a wealth-impact threshold.
- Vanilla Tobacco has a base price of 3; its definition does not specify food
  value, transport cost, or wealth-impact threshold.
- Vanilla Cocoa has a base price of 4 and wealth-impact threshold of 0.75;
  its definition does not specify food value or transport cost.
- Vanilla Chili has a base price of 5, transport cost of 0.5, and
  wealth-impact threshold of 1.1; its definition does not specify food value.
- Just Goods Cinnamon has a base price of 5, transport cost of 0.5, and
  wealth-impact threshold of 1.1. Its definition does not specify food value.
- Vanilla Beeswax has a food value of 2.5 and a base price of 2. Its goods
  definition does not specify transport cost or wealth-impact threshold.
- Beeswax is defined as one raw-material good; the vanilla goods definitions
  do not define a separate Honey good. “Honey” appears in some building
  production-method names, but those methods consume Beeswax as an input and
  produce goods such as beer or wine. The name does not indicate a second
  Honey output.

## Tuber baseline comparison

“Sturdy Grains” is the vanilla `millet` good. “All demand” reports the good's
`demand_add = { all = ... }`; “Not specified” means the field is absent rather
than assuming a zero runtime value.

| Good | Food value | Base price | Transport cost | All demand | Upper demand multiplier | Wealth threshold | Market gate |
|---|---:|---:|---:|---:|---:|---:|---|
| Vanilla Wheat | 8 | 1 | Not specified | 0.001 | 2.5 | Not specified | Not specified |
| Vanilla Sturdy Grains (`millet`) | 5 | 1 | Not specified | 0.002 | 2 | Not specified | Yes |
| Vanilla Legumes | 5 | 1 | 2 | 0.001 | 2 | Not specified | Yes |
| Vanilla Potato | 8 | 1 | Not specified | 0.001 | 2 | Not specified | Not specified |
| Cassava | 8 | 1 | Not specified | 0.001 | 2 | Not specified | Yes |
| Sweet Potato | 8 | 1 | Not specified | 0.001 | 2 | Not specified | Yes |
| Taro | 8 | 1 | Not specified | 0.001 | 2 | Not specified | Yes |

Wheat also adds demand for peasants (0.002), laborers (0.0015), and soldiers
(0.0015), and has Europe and climate demand modifiers. Sturdy Grains suppresses
tribesmen demand and has a South Asia demand modifier of 1.2; Legumes
suppresses tribesmen demand. The three tubers follow Potato's food, price, and
base demand, but add a market-availability gate that vanilla Potato does not
specify. None of these seven goods defines a wealth-impact threshold.

The tubers currently inherit Potato's location-potential block as well as its
economic baseline. That block excludes tropical climates; review it separately
from these economic values before treating tropical tuber locations as
production-capable.

## Sources

- Installed EU5 vanilla: `game/in_game/common/goods/03_food.txt`
  (Wheat, Sturdy Grains/`millet`, Legumes, Potato, Fruit, and Beeswax
  definitions).
- Installed EU5 vanilla localization:
  `game/main_menu/localization/english/goods_l_english.yml` (`millet` name).
- Installed EU5 vanilla: `game/in_game/common/goods/01_plantation_goods.txt`
  (Tobacco definition).
- Installed EU5 vanilla: `game/in_game/common/goods/00_raw_materials.txt`
  (Cocoa and Chili definitions).
- Installed Just Goods, Workshop item `3785316314`:
  `in_game/common/goods/just_cheese_produced_goods.txt`.
- Installed Just Goods, Workshop item `3785316314`:
  `in_game/common/goods/just_spices_produced_goods.txt` (Cinnamon definition).
- Current RGO Expansion output:
  `dist/rgo_expansion/in_game/common/goods/just_fruits_goods.txt`; source
  inventory: `config/phase-one-rgo-goods.json` (tuber rows use the Potato
  baseline).
- Installed EU5 vanilla:
  `game/in_game/common/building_types/production_beer.txt` and
  `production_wine.txt` (building production methods and outputs).
