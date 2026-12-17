# Fruit Goods Economic-Value Review

This review compares food value, default market price, transport cost, and
wealth-impact threshold in the installed EU5 vanilla definitions, installed
Just Goods Cheese definition, and current Just Fruits generated goods.

“Base price” below means `default_market_price` in the goods definition. The
actual market price may vary. “Not specified” means the field is absent from
that good's definition; this review does not infer a runtime default. “None”
marks Just Fruits rows where the threshold is intentionally omitted.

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
| African Orchard | 4 | 1 | 1 | None |
| American Temperate Orchard | 4 | 1 | 2 | None |
| American Tropical Orchard | 4 | 3 | 2 | 0.75 |
| Asian Tropical Orchard | 4 | 3 | 2 | 0.75 |
| Banana | 4 | 3 | 2 | 0.75 |
| Citrus Orchard | 4 | 4 | 2 | 0.75 |
| Coconut | 4 | 2 | 1 | None |
| Date Palm | 4 | 3 | 2 | 0.75 |
| Eurasian Stone-Fruit Orchard | 4 | 1 | 2 | None |
| Eurasian Temperate Orchard | 4 | 1 | 2 | None |
| Grapes | 4 | 2 | 1 | None |
| Mango | 4 | 4 | 2 | 0.75 |
| Mediterranean Orchard | 4 | 3 | 1 | 0.75 |
| Pineapple | 4 | 4 | 1 | 0.75 |
| Tamarind | 4 | 3 | 1 | 0.75 |


## Findings

- All 15 Just Fruits goods match Cheese on food value. Each has an explicit
  crop-specific base price; none remains at Cheese's base price of 2.5.
- The nine goods priced at 3 or higher have wealth-impact threshold 0.75.
  The six goods priced below 3 omit the wealth-impact threshold entirely.
- American and Asian Tropical Orchards, both Temperate Orchards, Eurasian
  Stone-Fruit Orchard, Banana, Citrus Orchard, Date Palm, and Mango use
  transport cost 2, matching vanilla Fruit.
- African Orchard, Coconut, Grapes, Mediterranean Orchard, Pineapple, and
  Tamarind use transport cost 1.
- African Orchard, American Temperate Orchard, Eurasian Temperate Orchard,
  and Eurasian Stone-Fruit Orchard use a base price of 1, matching vanilla
  Fruit.
- Coconut and Grapes use a base price of 2.
- American and Asian Tropical Orchards, Banana, Date Palm, Mediterranean
  Orchard, and Tamarind use a base price of 3.
- Citrus Orchard, Mango, and Pineapple use a base price of 4 to match vanilla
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

## Sources

- Installed EU5 vanilla: `game/in_game/common/goods/03_food.txt`
  (Wheat, Legumes, Fruit, and Beeswax definitions).
- Installed EU5 vanilla: `game/in_game/common/goods/01_plantation_goods.txt`
  (Tobacco definition).
- Installed EU5 vanilla: `game/in_game/common/goods/00_raw_materials.txt`
  (Cocoa and Chili definitions).
- Installed Just Goods, Workshop item `3785316314`:
  `in_game/common/goods/just_cheese_produced_goods.txt`.
- Installed Just Goods, Workshop item `3785316314`:
  `in_game/common/goods/just_spices_produced_goods.txt` (Cinnamon definition).
- Current Just Fruits output:
  `dist/just_fruits/in_game/common/goods/just_fruits_goods.txt`; source
  inventory: `config/phase-one-rgo-goods.json`.
- Installed EU5 vanilla:
  `game/in_game/common/building_types/production_beer.txt` and
  `production_wine.txt` (building production methods and outputs).
