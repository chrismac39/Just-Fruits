import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  parseCheeseBaseline,
  parseGoodsConfig,
  parseLocationRawMaterials,
  parseLocationRgoSetters,
  renderAgeDemand,
  renderGoods,
  renderLegacyFruitDemandPatch,
  renderLegacyFruitEventDemandPatch,
  renderModifierIcons,
  renderModifierTypeDefinitions,
  renderNileDeltaModifierDefinition,
  renderNileDeltaModifierEffects,
  renderOnActions,
  renderPopDemand,
  resolveEffectiveRgoLocations,
} from "../scripts/build-mod.js";

const rootDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

const ageIds = [
  "age_1_traditions",
  "age_2_renaissance",
  "age_3_discovery",
  "age_4_reformation",
  "age_5_absolutism",
  "age_6_revolutions",
];

const vanillaFruit = `fruit = {
\tmethod = farming
\tcategory = raw_material
\tcolor = goods_fruit
\tfood = 4
\tdefault_market_price = 1
\ttransport_cost = 2
\tdemand_add = {
\t\tall = 0.002
\t}
\tdemand_multiply = {
\t\tupper = 2
\t\ttribesmen = 0
\t}
\tclimate_demand_modifier = {
\t\ttropical = 1.2
\t}
}
`.trimEnd();

const cheeseGoodBlock = `cheese = {
\tcategory = produced
\tfood = 4
\tdefault_market_price = 2.5
\ttransport_cost = 1
\tdemand_add = {
\t\tpeasants = 0.001
\t\tsoldiers = 0.002
\t\tlaborers = 0.0015
\t\tburghers = 0.025
\t\tclergy = 0.045
\t\tnobles = 0.045
\t}
\twealth_impact_threshold = {
\t\tall = 0.75
\t}
}`;

const cheesePopDemandBlock = `TRY_INJECT:pop_demand = {
\tcheese = 1
}`;

async function loadGoods() {
  const config = JSON.parse(
    await readFile(
      path.join(rootDirectory, "config", "phase-one-rgo-goods.json"),
      "utf8",
    ),
  ) as unknown;
  return parseGoodsConfig(config);
}

const cheeseBaseline = parseCheeseBaseline(
  cheeseGoodBlock,
  cheesePopDemandBlock,
);

test("fruits use approved per-good prices with Cheese's other baseline values", async () => {
  const goods = await loadGoods();
  const rendered = renderGoods(goods, vanillaFruit, cheeseBaseline);
  const popDemand = renderPopDemand(goods, cheeseBaseline);
  const priceOverrides = new Map([
    ["africa_orchard", 1],
    ["america_temperate_orchard", 1],
    ["eurasia_stonefruit_orchard", 1],
    ["eurasia_temperate_orchard", 1],
    ["coconut", 2],
    ["grapes", 2],
    ["america_tropical_orchard", 3],
    ["asia_tropical_orchard", 3],
    ["banana", 3],
    ["datepalm", 3],
    ["mediterranean_orchard", 3],
    ["tamarind", 3],
    ["citrus_orchard", 4],
    ["mango", 4],
    ["pineapple", 4],
  ]);
  const transportCostOverrides = new Map([
    ["america_temperate_orchard", 2],
    ["america_tropical_orchard", 2],
    ["asia_tropical_orchard", 2],
    ["banana", 2],
    ["citrus_orchard", 2],
    ["datepalm", 2],
    ["eurasia_stonefruit_orchard", 2],
    ["eurasia_temperate_orchard", 2],
    ["mango", 2],
  ]);

  assert.equal(goods.length, 15);
  assert.equal(priceOverrides.size, goods.length);
  assert.equal(transportCostOverrides.size, 9);
  assert.equal(
    [...rendered.matchAll(/no_demand_if_no_market_availability = yes/g)].length,
    goods.length,
  );
  assert.equal(
    [...rendered.matchAll(/default_market_price = 2\.5/g)].length,
    0,
  );
  for (const good of goods) {
    const block = rendered.match(
      new RegExp(`^${good.id} = \\{([\\s\\S]*?)^\\}`, "m"),
    )?.[1];
    assert.ok(block, `Expected generated definition for ${good.id}`);
    const expectedPrice =
      priceOverrides.get(good.id) ?? cheeseBaseline.defaultMarketPrice;
    assert.match(
      block,
      new RegExp(`^\\tdefault_market_price = ${expectedPrice}$`, "m"),
    );
    const wealthThreshold =
      /^\twealth_impact_threshold = \{/m.test(block);
    assert.equal(
      wealthThreshold,
      expectedPrice >= 3,
      `Unexpected wealth threshold for ${good.id}`,
    );
    if (expectedPrice >= 3) {
      assert.match(block, /wealth_impact_threshold = \{\n\t\tall = 0\.75/);
    }
    const expectedTransportCost =
      transportCostOverrides.get(good.id) ?? cheeseBaseline.transportCost;
    assert.match(
      block,
      new RegExp(`^\\ttransport_cost = ${expectedTransportCost}$`, "m"),
    );
  }
  assert.equal(
    [...rendered.matchAll(/transport_cost = 1/g)].length,
    goods.length - transportCostOverrides.size,
  );
  assert.equal(
    [...rendered.matchAll(/transport_cost = 2/g)].length,
    transportCostOverrides.size,
  );
  assert.equal(
    [...rendered.matchAll(/wealth_impact_threshold = \{\n\t\tall = 0\.75/g)]
      .length,
    9,
  );
  assert.equal([...rendered.matchAll(/demand_multiply = \{/g)].length, 0);
  assert.match(rendered, /INJECT:fruit = \{\n\tdemand_add = \{\n\t\tall = 0/);
  assert.ok(rendered.includes("category = raw_material"));
  assert.ok(rendered.includes("method = farming"));
  assert.ok(rendered.includes("food = 4"));
  assert.ok(
    rendered.includes(
      "demand_add = {\n\t\tpeasants = 0.001\n\t\tsoldiers = 0.002\n\t\tlaborers = 0.0015\n\t\tburghers = 0.025\n\t\tclergy = 0.045\n\t\tnobles = 0.045\n\t}",
    ),
  );
  const generatedTags = [
    ...rendered.matchAll(/custom_tags = \{ ([^}]+) \}/g),
  ].map((match) => match[1].split(" "));
  assert.deepEqual(
    generatedTags,
    goods.map((good) => good.customTags),
  );
  for (const good of goods) {
    assert.ok(popDemand.includes(`\t${good.id} = 1`));
  }
  assert.match(popDemand, /^INJECT:pop_demand = \{\n\tfruit = 0\n\}/);
  assert.ok(rendered.includes("climate_demand_modifier = {"));
});

test("custom goods register their dynamic modifier definitions and icons", async () => {
  const goods = await loadGoods();
  const modifierTypes = renderModifierTypeDefinitions(goods);
  const modifierIcons = renderModifierIcons(goods);
  assert.equal([...modifierTypes.matchAll(/^[a-z0-9_]+=\{/gm)].length, 150);
  assert.equal([...modifierIcons.matchAll(/^[a-z0-9_]+ = \{/gm)].length, 150);
  assert.match(
    modifierTypes,
    /global_banana_pop_demand=\{\n\tpercent=yes\n\tgame_data=\{\n\t\tcategory=country/,
  );
  assert.match(
    modifierIcons,
    /global_banana_pop_demand = \{\n\tpositive = "gfx\/interface\/icons\/modifier_types\/global_banana_pop_demand\.dds"/,
  );
});

test("legacy vanilla fruit demand is zeroed without removing the good", () => {
  assert.equal(
    renderLegacyFruitDemandPatch(),
    "INJECT:fruit = {\n\tdemand_add = {\n\t\tall = 0\n\t}\n}\n",
  );
});

test("vanilla event special demands no longer request generic Fruit", () => {
  const patch = renderLegacyFruitEventDemandPatch();
  const demandIds = [
    ...patch.matchAll(/^INJECT:([a-z0-9_]+) = \{$/gm),
  ].map((match) => match[1]);

  assert.deepEqual(demandIds, [
    "eng_lancasters_findings",
    "frost_fair",
    "the_experienced_english_housekeeper",
    "chk_demand_of_new_traders",
  ]);
  assert.equal([...patch.matchAll(/^\tfruit = 0$/gm)].length, 4);
});

test("effective Wine parsing includes multiline templates and Just Goods overrides", () => {
  const mapRawMaterials = parseLocationRawMaterials(`macon = {
\tclimate = oceanic
\traw_material = wine
}
surviving = { raw_material = wine }
`);
  const startupOverrides = parseLocationRgoSetters(`location:macon = {
\tchange_raw_material = goods:grapes
}
location:new_wine = {
\tchange_raw_material = goods:wine
}
`);

  assert.deepEqual(mapRawMaterials.get("macon"), "wine");
  assert.deepEqual(
    resolveEffectiveRgoLocations(mapRawMaterials, startupOverrides, "wine"),
    ["new_wine", "surviving"],
  );
});

test("Nile Delta startup modifiers replace Fruit with Citrus and Xeric bonuses", () => {
  const definition = renderNileDeltaModifierDefinition();
  const effects = renderNileDeltaModifierEffects();
  const onActions = renderOnActions([
    { locationId: "sample", good: "grapes" },
  ]);
  const locations = [
    ...effects.matchAll(/^\tlocation:([a-z0-9_]+) = \{/gm),
  ].map((match) => match[1]);

  assert.deepEqual(locations, ["kharibta", "tarrana", "ushmum_tannah"]);
  assert.match(definition, /category = location/);
  assert.match(definition, /local_citrus_orchard_output_modifier = 0\.25/);
  assert.match(
    definition,
    /local_mediterranean_orchard_output_modifier = 0\.25/,
  );
  assert.equal(
    [...effects.matchAll(/remove_location_modifier = nile_delta_fruit_base/g)]
      .length,
    3,
  );
  assert.equal(
    [...effects.matchAll(/add_location_modifier = just_fruits_nile_delta_orchard_bonus/g)]
      .length,
    3,
  );
  assert.match(
    onActions,
    /just_fruits_replace_nile_delta_fruit_modifiers = yes/,
  );
});

test("Cheese baseline parser reads the installed-style fields and special demand", () => {
  assert.deepEqual(cheeseBaseline, {
    food: 4,
    defaultMarketPrice: 2.5,
    transportCost: 1,
    demandAdd: {
      peasants: 0.001,
      soldiers: 0.002,
      laborers: 0.0015,
      burghers: 0.025,
      clergy: 0.045,
      nobles: 0.045,
    },
    wealthImpactThreshold: { all: 0.75 },
    popDemandWeight: 1,
  });
});

test("age-demand patches preserve the approved six-age curves", async () => {
  const goods = await loadGoods();
  const rendered = renderAgeDemand(goods);
  const ageBlocks = [
    ...rendered.matchAll(
      /TRY_INJECT:(age_[a-z0-9_]+) = \{\n\tgoods_demand = \{\n([\s\S]*?)\n\t\}\n\}/g,
    ),
  ];

  assert.deepEqual(
    ageBlocks.map((block) => block[1]),
    ageIds,
  );
  const cashCropCurve = [0.5, 1, 1.5, 2, 2, 2];
  for (const id of ["citrus_orchard", "mango", "pineapple"]) {
    assert.deepEqual(
      goods.find((good) => good.id === id)?.ageModifiers,
      cashCropCurve,
    );
  }
  for (const [ageIndex, [, , demandLines]] of ageBlocks.entries()) {
    for (const good of goods) {
      if (good.ageModifiers === null) {
        assert.ok(!demandLines.includes(`global_${good.id}_pop_demand`));
      } else {
        assert.ok(
          demandLines.includes(
            `global_${good.id}_pop_demand = ${good.ageModifiers[ageIndex]}`,
          ),
        );
      }
    }
  }
});

test("goods config rejects incomplete or malformed age curves", () => {
  assert.throws(
    () =>
      parseGoodsConfig({
        version: 1,
        goods: [
          {
            id: "sample",
            customTags: ["american_origin_goods", "new_world_goods"],
            rgb: [1, 2, 3],
            demand: {
              marketAvailability: true,
              ageModifiers: [0, 0, 0, 0, 0],
            },
          },
        ],
      }),
    /ageModifiers must be null or contain six finite values/,
  );
});
