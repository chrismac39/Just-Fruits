# Fruit location review

## Decision status

This is a review inventory, not an assignment patch. It lists every location
whose effective game-start RGO is `fruit` after the selected map and startup
layers are applied: **769 locations**. Use the blank **Proposed RGO** and
**Review notes** columns to decide which locations should receive one of the
new goods; no replacement decisions are made here.

This is the project's current working review inventory for proposed location
assignments. Its 769-location count and rows were computed from the exact
source pins listed below. EU5, Historical RGOs - Global, Just Goods, and the
English geography localization have since been refreshed to their latest
installed versions, but this inventory has not yet been recalculated from
those files. Current source fingerprints are recorded in the
[RGO research workflow](../docs/rgo-research.md); verify any source-driven
differences before using assignments in a playtest build. This does not
change the separate 1.4.5 design target recorded in
[the design notes](../docs/RGO-Synthesis-Design.md).

## Source layers and method

The intended map stack is vanilla EU5, then Historical RGOs - Global, then
Just Goods. The Global Historical RGOs `location_templates.txt` is a
complete same-path replacement, not an entry-wise merge; its 28,573 location
IDs match the vanilla file exactly. Just Goods contributes fixed
`on_game_start` setters and no `location_templates.txt`. Community Mod
Framework is an indirect Just Goods dependency and is not an RGO assignment
input here. The RGO Harmony More Locations merged map was not used.

Counts from the selected inputs:

| Layer | Fruit locations / setters |
| --- | ---: |
| Vanilla EU5 map templates | 822 `fruit` locations |
| Historical RGOs - Global map templates | 829 `fruit` locations |
| Just Goods fixed startup callbacks | 1,198 setter statements targeting 1,197 IDs |
| Historical RGOs - Global fruit locations changed by Just Goods at startup | 60 |
| Effective game-start `fruit` locations in this review | **769** |

The startup audit follows the `on_game_start` action references in the six
Just Goods files listed below and applies their `change_raw_material`
effects. It excludes later decisions, events, yearly pulses, and other
dynamic gameplay changes. No pinned Just Goods startup setter assigns
`fruit`. One setter targets `angelholm`, which is absent from both map
template files and installed definitions. It is included in the raw startup
setter counts above, but is not part of the installed location set and
contributes no effective location assignment.

Geography comes from the installed `definitions.txt` region ? area ? province
nesting and is matched structurally; some scope IDs do not use the usual
`_region`, `_area`, or `_province` suffix. Climate and vegetation come from
the complete Global Historical RGOs map file. English names are used where
the installed localization has a key; otherwise the exact ID is shown.
The English location-name key is absent for 112 listed locations; those rows
show the exact location ID instead. The province-name key is absent for 57
distinct listed provinces, and the area-name key is absent for 40 distinct
listed areas; those cells show the exact scope ID.

## Inputs used to calculate this inventory

| Input | Version / pin | Audited file(s) |
| --- | --- | --- |
| Installed vanilla EU5 | Target 1.4.9; `location_templates.txt` SHA-256 `sha256:2c1ec72fe9c7878d296d155a624b2f593f8df48b1da28a1f271219bad899d623` | `game/in_game/map_data/location_templates.txt`; `game/in_game/map_data/definitions.txt` SHA-256 `sha256:9a9df23e4415e9d450db7d015231708540d151285017bb5b8aca61cadf2ed265` |
| Historical RGOs - Global | Workshop 3602513956, version 1.4.0; source-tree pin `sha256:9673d7507b72199a548214de04b798d27b0754006bc5732f07ac50dfe48d503d` | `in_game/map_data/location_templates.txt`, SHA-256 `sha256:f5d3dd52d51c47933755378baf2a15b8c2c4d2de55c2199f61032c911cc502d1` |
| Just Goods | Workshop 3785316314, version 1.1.0; source-tree pin `sha256:617a20cd613ec44d94ee25e8be85d2b96b1ad5686461ffcafd535f9b0ded7726` | `in_game/common/on_action/just_brass_on_actions.txt`; `just_gunpowder_on_actions.txt`; `just_meat_yearly_on_actions.txt`; `just_soap_on_actions.txt`; `just_spices_on_actions.txt`; `just_stone_on_actions.txt` |
| English geography names | Installed EU5 1.4.9 localization | `location_names/location_names_l_english.yml`; `province_names_l_english.yml`; `area_l_english.yml`; `region_names_l_english.yml` |

## Review index

| Region | Fruit locations |
| --- | ---: |
| Anatolia (`anatolia_region`) | 7 |
| Andes (`andes_region`) | 8 |
| Arabia (`arabia_region`) | 58 |
| Aridoamerica (`aridoamerica_region`) | 4 |
| Australia (`australia_region`) | 18 |
| Balkans (`balkan_region`) | 15 |
| Baltic (`baltic_region`) | 11 |
| Bengal (`bengal_region`) | 19 |
| Brazil (`brazil_region`) | 21 |
| Britain (`great_britain_region`) | 9 |
| Canada (`canada_region`) | 2 |
| Caribbean (`caribbean_region`) | 8 |
| Carpathia (`carpathia_region`) | 11 |
| Caucasus (`caucasus_region`) | 4 |
| Central Africa (`central_africa_region`) | 8 |
| Central America (`central_america_region`) | 9 |
| Central India (`central_india_region`) | 1 |
| Chaco (`chaco_region`) | 12 |
| Colombia (`colombia_region`) | 11 |
| Crescent (`crescent_region`) | 14 |
| Deccan (`deccan_region`) | 13 |
| East China (`east_china_region`) | 9 |
| East Coast (`east_coast_region`) | 34 |
| Egypt (`egypt_region`) | 9 |
| Ethiopia (`ethiopia_region`) | 2 |
| France (`france_region`) | 27 |
| Great Lakes (`great_lakes_region`) | 2 |
| Great Plains (`great_plains_region`) | 11 |
| Guinea (`guinea_region`) | 5 |
| Hindustan (`hindustan_region`) | 9 |
| Iberia (`iberia_region`) | 14 |
| Indochina (`indochina_region`) | 13 |
| Indonesia (`indonesia_region`) | 24 |
| Ireland (`ireland_region`) | 5 |
| Italy (`italy_region`) | 12 |
| Japan (`japan_region`) | 8 |
| Khorasan (`khorasan_region`) | 14 |
| Kongo (`kongo_region`) | 10 |
| Korea (`korea_region`) | 1 |
| La Plata (`la_plata_region`) | 4 |
| Madagascar (`madagascar_region`) | 12 |
| Maghreb (`maghreb_region`) | 30 |
| Manchuria (`manchuria_region`) | 1 |
| Melanesia (`melanesia_region`) | 41 |
| Mesoamerica (`mesoamerica_region`) | 7 |
| Micronesia (`micronesia_region`) | 11 |
| Mongolia (`mongolia_region`) | 1 |
| New Zealand (`new_zealand_region`) | 3 |
| North China (`north_china_region`) | 21 |
| Northern Germany (`north_german_region`) | 14 |
| Nubia (`nubia_region`) | 4 |
| Persia (`persia_region`) | 38 |
| Polynesia (`polynesia_region`) | 17 |
| Pontic Steppe (`steppes_region`) | 5 |
| Russia (`russian_region`) | 5 |
| Ruthenia (`ruthenia_region`) | 9 |
| Sahel (`sahel_region`) | 4 |
| Scandinavia (`scandinavian_region`) | 3 |
| Somalia (`somalia_region`) | 5 |
| South China (`south_china_region`) | 10 |
| Southern Africa (`southern_africa_region`) | 10 |
| Southern Germany (`south_german_region`) | 18 |
| Swahili Coast (`swahili_coast_region`) | 6 |
| West China (`west_china_region`) | 2 |
| West Coast (`west_coast_region`) | 5 |
| Western India (`western_india_region`) | 4 |
| Xinjiang (`xinjiang_region`) | 4 |
| Zimbabwe (`zimbabwe_region`) | 3 |

## Location inventory

### Anatolia (`anatolia_region`) ? 7 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| İskenderun (`iskenderun`) | Adana (`adana_province`) | Cilicia (`cilicia_area`) | `mediterranean` | `forest` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Malatya (`malatya`) | Malatya (`malatya_province`) | Cilicia (`cilicia_area`) | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Mudurnu (`mudurnu`) | Bolu (`bolu_province`) | Pontus (`pontus_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Amasra (`amasra`) | Safranbolu (`safranbolu_province`) | Pontus (`pontus_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Gerze (`gerze`) | Sinop (`sinop_province`) | Pontus (`pontus_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Karahisar-ı Teke (`karahisar_i_teke`) | Alaiye (`alaiye_province`) | West Anatolia (`west_anatolia_area`) | `mediterranean` | `forest` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Marmaris (`marmaris`) | Muğla (`mugla_province`) | West Anatolia (`west_anatolia_area`) | `mediterranean` | `forest` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |

### Andes (`andes_region`) ? 8 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Biobio (`biobio`) | Pikunmapu (`pikunmapu_province`) | Ngulumapu (`ngulumapu_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` |  | Cassava proposal moved to the provisional tuber review. |
| Manta (`manta`) | Guancavilca (`guancavilca_province`) | Quitu (`quitu_area`) | `arid` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Tsachila (`tsachila`) | Quitu (`quitu_province`) | Quitu (`quitu_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Chatuza (`chatuza`) | Cocamas (`cocamas_province`) | Rupa Rupa (`rupa_rupa_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Utkhupampa (`utkhupampa`) | Ingatambo (`ingatambo_province`) | Rupa Rupa (`rupa_rupa_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Panatahuas (`panatahuas`) | Rupa Rupa (`rupa_rupa_province`) | Rupa Rupa (`rupa_rupa_area`) | `oceanic` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Sachchaa Mukku (`sachchaa_mukku`) | Chuwi (`chuwi_province`) | Yunga (`yunga_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` |  | Cassava proposal moved to the provisional tuber review. |
| Guanay (`guanay`) | Yunga (`yunga_province`) | Yunga (`yunga_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |

### Arabia (`arabia_region`) ? 58 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `al_bidda` | Qaṭar (`qatar_province`) | Bahrein (`bahrein_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Aš-Šu'aybah (`ash_shuaybah_hail`) | Hā'il (`hail_province`) | Al-Ḥa'il (`hail_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| An-Nasifah (`an_nasifah`) | Wādī as-Sirhan (`sirhan_province`) | Al-Ḥa'il (`hail_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Qurayyat al-Milh (`qurayyat_al_milh`) | Wādī as-Sirhan (`sirhan_province`) | Al-Ḥa'il (`hail_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `olives` |  |
| At-Thulayma (`al_thulayma`) | Zubāla (`zubala_province`) | Al-Ḥa'il (`hail_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Al-Mundassah (`al_mundassah`) | Al-Hinakiyah (`hinakiyah_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Murayḡan (`murayghan`) | Al-Hinakiyah (`hinakiyah_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `khaybar` | Ḫaibar (`khaybar_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Al-Muthainiyah (`al_muthainiyah`) | Ḫulays (`khulays_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `al_muwaylih` | Mīḏyān (`madian_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Ghumayqah (`ghumayqah`) | Mecca (`mecca_province`) | Hejaz (`hedjaz_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `yalamlam` | Mecca (`mecca_province`) | Hejaz (`hedjaz_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `medina` | Medina (`medina_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `al_ula` | Wādī al-Qurà (`qura_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Az-Zubayir (`az_zubayir`) | Wādī al-Qurà (`qura_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `al_ukhaydir` | Tabūk (`tabuk_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `tabuk_arabia` | Tabūk (`tabuk_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `al_kharabah` | Aṭ-Ṭā'if (`taif_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Sufaynah (`sufaynah`) | Aṭ-Ṭā'if (`taif_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Umm al-Ghiran (`umm_al_ghiran`) | Aṭ-Ṭā'if (`taif_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `al_hawra` | Umluj (`umluj_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| `yanbu_an_nakhil` | Yanbu' (`yanbu_province`) | Hejaz (`hedjaz_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Al-'Aythama (`al_aythamah`) | Al-Hisu (`al_hisu_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Bilghah (`bilghah`) | Al-Hisu (`al_hisu_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Habiyah (`habiyah`) | Wādī ad-Dawāsir (`dawasir_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` | User's Wadi al-Dawasir entry. |
| `buraydah` | East al-Qaṣīm (`east_qassim_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Uyun al-Jiwa' (`uyun_al_jiwa`) | East al-Qaṣīm (`east_qassim_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `al_ghazalah` | Fadak (`fadak_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `wheat` |  |
| `al_huwayyit` | Fadak (`fadak_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `fadak` | Fadak (`fadak_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `laila` | Lailā (`laila_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `wheat` |  |
| Al-Qaiyah (`al_qaiyah`) | Al-Sudayr (`sudair_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `al_ghat` | Al-Sudayr (`sudair_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `az_zilfi` | Al-Sudayr (`sudair_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Thadij (`thadij`) | West Al-Qaṣīm (`west_qassim_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `al_majazah` | Al-Yamāma (`yamama_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `al_yamamah` | Al-Yamāma (`yamama_province`) | Najd (`najd_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `tabalah` | 'Abhā (`abha_province`) | North Yemen (`north_yemen_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `muhayil` | Ḩalī (`hali_province`) | North Yemen (`north_yemen_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| `rijal_almaa` | Ḩalī (`hali_province`) | North Yemen (`north_yemen_area`) | `arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `coffee` |  |
| `khamir` | Al-Ḥirda (`hirda_province`) | North Yemen (`north_yemen_area`) | `arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `shaharah` | Al-Ḥirda (`hirda_province`) | North Yemen (`north_yemen_area`) | `arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `al_haqu` | Jāzān (`jazan_province`) | North Yemen (`north_yemen_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Aš-Šaqiqah (`ash_shaqiqah`) | Ranyah (`ranyah_province`) | North Yemen (`north_yemen_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `qalat_bishah` | Ranyah (`ranyah_province`) | North Yemen (`north_yemen_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `najran` | Ṣan'ā (`sana_province`) | North Yemen (`north_yemen_area`) | `arid` | `desert` | `silk` | `fruit` | ? | `fruit` | `grapes` |  |
| `khaybar_janoub` | Tathlith (`tathlith_province`) | North Yemen (`north_yemen_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `turbah` | Turbah (`turbah_province`) | North Yemen (`north_yemen_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `nakhal` | Al-Bāţinah (`batina_province`) | Oman (`oman_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `shinas` | Al-Bāţinah (`batina_province`) | Oman (`oman_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| `al_kamil_wal_wafi` | Masqaṭ (`masqat_province`) | Oman (`oman_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `nizwa` | Nizwā (`nizwa_province`) | Oman (`oman_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `al_qara` | Dathīnah (`dathina_province`) | South Yemen (`south_yemen_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `hudaida` | Al-Ḥudaida (`hudaida_province`) | South Yemen (`south_yemen_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `coffee` |  |
| `musaymir` | Ibb (`ibb_province`) | South Yemen (`south_yemen_area`) | `arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `baraqish` | Ma'rib (`marib_province`) | South Yemen (`south_yemen_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| As-Salafiyah (`as_salafiyah`) | Zabīd (`zabid_province`) | South Yemen (`south_yemen_area`) | `arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Mikhlaf al-Hubishiyah (`mikhlaf_al_hubishiyah`) | Zabīd (`zabid_province`) | South Yemen (`south_yemen_area`) | `arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |

### Aridoamerica (`aridoamerica_region`) ? 4 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Deadose (`deadose`) | Bidai (`bidai_province`) | Texas (`texas_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `maize` |  |
| Aays (`aays`) | K'itaish (`kitaish_province`) | Texas (`texas_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `maize` |  |
| Tanimʉʉ (`tanimuu`) | K'itaish (`kitaish_province`) | Texas (`texas_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `maize` |  |
| Sana (`sana_tx`) | Tickanwatic (`tickanwatic_province`) | Texas (`texas_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `maize` |  |

### Australia (`australia_region`) ? 18 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dangbon (`dangbon`) | Tiwi (`tiwi_province`) | Northern Territory (`australian_northern_territory_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `lumber` |  |
| Mara (`mara`) | Wilingura (`wilingura_province`) | Northern Territory (`australian_northern_territory_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `fish` |  |
| Mutumui (`mutumui`) | Umbindhamu (`umbindhamu_province`) | Yalanji (`australian_yalanji_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `legumes` |  |
| Wuthathi (`wuthathi`) | Yadhaigana (`yadhaigana_province`) | Yalanji (`australian_yalanji_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `fish` |  |
| Orambul (`orambul`) | Barna (`barna_province`) | Eastern Australia (`eastern_australia_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `lumber` |  |
| Waka Waka (`waka_waka`) | Darumbal (`darumbal_province`) | Eastern Australia (`eastern_australia_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `wild_game` |  |
| Yambina (`yambina`) | Yirandali (`yirandali_province`) | Eastern Australia (`eastern_australia_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `livestock` |  |
| Balanggarra (`balanggarra`) | Ngarinyin (`ngarinyin_province`) | Northwestern Australia (`northwestern_australia_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `lumber` |  |
| Bidwell (`bidwell`) | Bombala (`bombala_province`) | Southeastern Australia (`southeastern_australia_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `millet` |  |
| Taungurung (`taungurung`) | Braiakalung (`braiakalung_province`) | Southeastern Australia (`southeastern_australia_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `legumes` |  |
| Geelong (`geelong`) | Buandig (`buandig_province`) | Southeastern Australia (`southeastern_australia_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `fish` |  |
| Wathaurong (`wathaurong`) | Buandig (`buandig_province`) | Southeastern Australia (`southeastern_australia_area`) | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `livestock` |  |
| Bindjali (`bindjali`) | Karta-Pintingga (`karta_pintingga_province`) | Southeastern Australia (`southeastern_australia_area`) | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `legumes` |  |
| Ngunawal (`ngunawal`) | Wemba-Wemba (`wemba_wemba_province`) | Southeastern Australia (`southeastern_australia_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `wild_game` |  |
| Wotjobaluk (`wotjobaluk`) | Wemba-Wemba (`wemba_wemba_province`) | Southeastern Australia (`southeastern_australia_area`) | `hot_semi_arid` | `woods` | `fruit` | `fruit` | ? | `fruit` | `wild_game` |  |
| Bangarang (`bangarang`) | Wirrai Durhai (`wirrai_durhai_province`) | Southeastern Australia (`southeastern_australia_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `millet` |  |
| Narrandera (`narrandera`) | Wirrai Durhai (`wirrai_durhai_province`) | Southeastern Australia (`southeastern_australia_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `wild_game` |  |
| Djiralay (`djiralay`) | Mandurah (`mandurah_province`) | Southwestern Australia (`southwestern_australia_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `fish` |  |

### Balkans (`balkan_region`) ? 15 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amorgós (`amorgos`) | Naxos (`naxos_province`) | Aegean Archipelago (`aegean_archipelago_area`) | `mediterranean` | `sparse` | `silk` | `fruit` | ? | `fruit` | `silk` |  |
| Kozara (`kozara`) | Sana (`una_sana_province`) | Bosnia (`bosnia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Buzet (`buzet`) | Istria (`istria_province`) | Croatia (`croatia_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Novigrad (`novigrad`) | Northern Dalmatia (`north_dalmatia_province`) | Croatia (`croatia_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Andrítsaina (`andritsaina`) | Ilia (`ilia_province`) | Morea (`morea_area`) | `mediterranean` | `woods` | `fruit` | `fruit` | ? | `fruit` | `silk` |  |
| Kérkyra (`corfu`) | Ionian Islands (`ionian_islands_province`) | Northern Greece (`northern_greece_area`) | `mediterranean` | `forest` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Árta (`arta`) | Southern Epirus (`south_epirus_province`) | Northern Greece (`northern_greece_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Fársala (`farsala`) | Thessaly (`thessaly_province`) | Northern Greece (`northern_greece_area`) | `mediterranean` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `livestock` |  |
| Peja (`peja`) | Kosovo (`kosovo_province`) | Serbia (`serbia_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `silk` |  |
| Jagodina (`jagodina`) | Toplica (`toplica_province`) | Serbia (`serbia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Arilje (`arilje`) | Zlatibor (`zlatibor_province`) | Serbia (`serbia_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Pakrac (`pakrac`) | Podravina (`bjelovar_province`) | Slavonia (`slavonia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Hayrabolu (`hayrabolu`) | Dardanelles (`dardanelles_province`) | Thrace (`thrace_area`) | `mediterranean` | `grasslands` | `fur` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Ormenio (`ormenio`) | Rhodopes (`rhodopes_province`) | Thrace (`thrace_area`) | `subtropical` | `woods` | `wine` | `fruit` | ? | `fruit` | `grapes` |  |
| Strelcha (`strelcha`) | Zagore (`zagore_province`) | Thrace (`thrace_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |

### Baltic (`baltic_region`) ? 11 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tukums (`tukums`) | Semigalia (`semigalia_province`) | `baltic_area` | `continental` | `woods` | `fur` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Kowal (`kowal`) | Kuyavia (`kuyavia_province`) | Central Poland (`central_poland_area`) | `continental` | `grasslands` | `wool` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Uniejów (`uniejow`) | Sieradz (`sieradz_province`) | Central Poland (`central_poland_area`) | `continental` | `woods` | `wool` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Wschowa (`wschowa`) | Kościan (`koscian_province`) | Greater Poland (`greater_poland_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Chodzież (`chodziez`) | Żnin (`znin_province`) | Greater Poland (`greater_poland_area`) | `continental` | `woods` | `iron` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Kaunas (`kaunas`) | Kaunas (`kaunas_province`) | Lithuania (`lithuania_area`) | `continental` | `woods` | `wool` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Wehlau (`wehlau`) | Lower Prussia (`lower_prussia_province`) | Prussia (`prussia_area`) | `continental` | `woods` | `fur` | `fruit` | ? | `fruit` | `wheat` |  |
| Morąg (`morag`) | Upper Prussia (`upper_prussia_province`) | Prussia (`prussia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Góra (`gora`) | Głogów (`glogow_province`) | Silesia (`silesia_area`) | `continental` | `woods` | `wool` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Złotoryja (`zlotoryja`) | Legnica (`legnica_province`) | Silesia (`silesia_area`) | `continental` | `grasslands` | `goods_gold` | `fruit` | ? | `fruit` | `stone` |  |
| Brzeg (`brzeg`) | Wrocław (`wroclaw_province`) | Silesia (`silesia_area`) | `continental` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |

### Bengal (`bengal_region`) ? 19 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kokrajhar (`kokrajhar`) | Baro Bhuyan (`baro_bhuyan_province`) | Assam (`assam_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Lakhimpur (`lakhimpur`) | Chutia (`chutia_province`) | Assam (`assam_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `rice` |  |
| Dhansiri (`dhansiri`) | Kachari (`kachari_province`) | Assam (`assam_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Jaintiapur (`jaintiapur`) | Meghalaya (`meghalaya_province`) | Assam (`assam_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Lyngngam (`lyngngam`) | Meghalaya (`meghalaya_province`) | Assam (`assam_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Raipur (`raipur_bengal`) | Bishnupur (`bishnupur_province`) | Bengal (`bengal_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Barbakaabad (`barbakaabad`) | Devkot (`devkot_province`) | Bengal (`bengal_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Muktagacha (`muktagacha`) | Mymensingh (`mymensingh_province`) | Bengal (`bengal_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Patharkandi (`patharkandi`) | Sylhet (`sylhet_province`) | Bengal (`bengal_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Mara (`mara_india`) | Kuki (`kuki_province`) | Zo Hills (`hill_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Chai (`chai`) | Hazaribagh (`hazaribagh_province`) | Jharkhand (`jharkhand_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Untari (`untari`) | Palamau (`palamau_province`) | Jharkhand (`jharkhand_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `sugar` |  |
| Gidhaur (`gidhaur`) | Bhagalpur (`bhagalpur_province`) | Mithila and Magadh (`mithila_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Hajipur (`hajipur`) | Bhagalpur (`bhagalpur_province`) | Mithila and Magadh (`mithila_area`) | `subtropical` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Kulada (`kulada`) | Kangoda (`ganjam_garjats`) | Orissa (`orissa_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Gunupur (`gunupur`) | Kamala Mandala (`kalahandi_garjat`) | Orissa (`orissa_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Nilakamberu (`nilakamberu`) | Kamala Mandala (`kalahandi_garjat`) | Orissa (`orissa_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `rice` |  |
| Jyotipur (`jyotipur`) | Keonjhar (`keonjhar_province`) | Orissa (`orissa_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Ratnagiri (`ratnagiri`) | Rajabandi (`rajabandi`) | Orissa (`orissa_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |

**Special adjustment outside this fruit inventory:** change Darbhanga
(`darbhanga`) in the Bengal region from its effective-start `dyes` RGO to
`mango`.

### Brazil (`brazil_region`) ? 21 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ariste (`ariste`) | Arua (`arua_province`) | Amazon (`amazon_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Surui Paiter (`surui_paiter`) | Ji-Parana (`ji_parana_province`) | Guapore (`guapore_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Moxos (`moxos`) | Mamore (`mamore_province`) | Guapore (`guapore_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Kajabi (`kajabi`) | Upper Tapajos (`upper_tapajos_province`) | Mato Grosso (`mato_grosso_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Imbau (`imbau`) | Imbau (`imbau_province`) | Parana (`parana_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Lages (`lages`) | Lages (`lages_province`) | Parana (`parana_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` |  | Cassava decision deferred to the provisional tuber review. |
| São José dos Pinhais (`sao_jose_pinhais`) | Paranagua (`paranagua_province`) | Parana (`parana_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Porto Tibiriça (`porto_tibirica`) | Piquiri (`piquiri_province`) | Parana (`parana_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Piracicaba (`piracicaba`) | Piracicaba (`piracicaba_province`) | Parana (`parana_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Sapukaia (`sapukaia`) | Sapukaia (`sapukaia_province`) | Parana (`parana_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Parnagua (`parnagua`) | Gurgueia (`gurgueia_province`) | Paranaiba (`paranaiba_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` |  | Cassava decision deferred to the provisional tuber review. |
| Aroas (`aroas`) | Paranaiba (`paranaiba_province`) | Paranaiba (`paranaiba_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Montes Claros (`montes_claros`) | Paracatu (`paracatu_province`) | Parapĩtinga (`parapitinga_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Goianas (`goianas`) | Sabarabucu (`sabarabucu_province`) | Parapĩtinga (`parapitinga_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Cantagalo (`cantagalo`) | Mokaie (`mokaie_province`) | Pindorama (`pindorama_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Rio Pomba (`rio_pomba`) | Meruim-hu (`muriae_province`) | Pindorama (`pindorama_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Itá-atîaîa (`ita_atiaia`) | Piray (`piray_province`) | Pindorama (`pindorama_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Taba-ybaté (`taubate`) | Taubate (`taubate_province`) | Pindorama (`pindorama_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Borun (`borun`) | Urucu (`urucu_province`) | Pindorama (`pindorama_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Auwe (`auwe`) | Araguaia (`araguaia_province`) | Tocantins (`tocantins_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Itya Mahãdu (`itya_mahadu`) | Araguaia (`araguaia_province`) | Tocantins (`tocantins_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |

### Britain (`great_britain_region`) ? 9 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Royston (`royston`) | Cambridgeshire (`cambridgeshire_province`) | East Anglia (`east_anglia_area`) | `oceanic` | `grasslands` | `wheat` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Norwich (`norwich`) | Norfolk (`norfolk_province`) | East Anglia (`east_anglia_area`) | `oceanic` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Winchester (`winchester`) | Hampshire (`hampshire_province`) | Home Counties (`home_counties_area`) | `oceanic` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Rochester (`rochester`) | Kent (`kent_province`) | Home Counties (`home_counties_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Dundee (`dundee`) | Angus (`angus_province`) | Lowlands (`scottish_lowlands_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Selkirk (`selkirk`) | Teviotdale (`teviotdale_province`) | Lowlands (`scottish_lowlands_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `wool` | Swap the local fruit assignment to neighboring Roxburgh (`roxburgh`), replacing Roxburgh's effective-start `wool` with `eurasia_temperate_orchard`. |
| Monmouth (`monmouth`) | Glamorgan (`glamorgan_province`) | Wales (`wales_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Cheltenham (`cheltenham`) | Gloucestershire (`gloucestershire_province`) | West Country (`west_country_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Taunton (`taunton`) | Somerset (`somerset_province`) | West Country (`west_country_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |

### Canada (`canada_region`) ? 2 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kanatakon (`ahkwesasne`) | Hochelaga (`hochelaga_province`) | Lower Canada (`lower_canada_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `maize` |  |
| Ganatchio (`ganatchio`) | Ganatchio (`ganatchio_province`) | Western Ontario (`western_ontario_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `maize` |  |

### Caribbean (`caribbean_region`) ? 8 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Eleuthera (`eleuthera`) | Lucayas (`bahamas_province`) | Cuba (`cuba_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Jumento (`jumento`) | Lucayas (`bahamas_province`) | Cuba (`cuba_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Macaca (`macaca`) | Bayamo (`bayamo_province`) | Cuba (`cuba_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Habana (`habana`) | Havana (`havana_province`) | Cuba (`cuba_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Jagua (`jagua`) | Havana (`havana_province`) | Cuba (`cuba_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Ayamaco (`ayamaco`) | Boriken (`boriken_province`) | `hispaniola_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Yuma (`yuma`) | Higüey (`higuey_province`) | `hispaniola_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Haniguayagua (`haniguayagua`) | Jaragua (`jaragua_province`) | `hispaniola_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |

### Carpathia (`carpathia_region`) ? 11 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tecuci (`tecuci`) | Bârlad (`barlad_province`) | Moldavia (`moldavia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Dorohoi (`dorohoi`) | Dorohoi (`dorohei_province`) | Moldavia (`moldavia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Târgu Lǎpuşnei (`targu_lapusnei`) | Orhei (`orhei_province`) | Moldavia (`moldavia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Starý Tekov (`stary_tekov`) | Hont (`hont_province`) | Slovakia (`slovakia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Gemer (`gemer`) | Nógrád (`nograd_province`) | Slovakia (`slovakia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Nógrád (`nograd`) | Nógrád (`nograd_province`) | Slovakia (`slovakia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Nitra (`nitra`) | Pozsony (`pozsony_province`) | Slovakia (`slovakia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Lipova (`lipova`) | Zaránd (`zarand_hun_province`) | South Alföld (`south_alfold_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Kalocsa (`kalocsa`) | Fejér (`fejer_province`) | Transdanubia (`transdanubia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `zalaegerszeg` | Zala (`zala_province`) | Transdanubia (`transdanubia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Târgoviște (`targoviste`) | North Muntenia (`north_muntenia_province`) | Wallachia (`wallachia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |

### Caucasus (`caucasus_region`) ? 4 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kumayri (`kumayri`) | Ani (`ani_province`) | Armenia (`armenia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Hizan (`hizan`) | Bitlis (`bitlis_province`) | Armenian Highlands (`armenian_highlands_area`) | `continental` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Tsalenjikha (`tsalenjikha`) | Samegrelo (`samegrelo_province`) | Georgia (`georgia_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Ardahan (`ardahan`) | Samtskhe (`samtskhe_province`) | Georgia (`georgia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |

### Central Africa (`central_africa_region`) ? 8 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Poli (`poli`) | Eastern Adamawa (`eastern_adamawa_province`) | Adamawa (`adamawa_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Dungu (`dungu`) | Bomokandi (`bomokandi_province`) | Central Africa (`central_africa_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Gbabiri (`gbabiri`) | Bouar (`bouar_province`) | Central Africa (`central_africa_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Bria (`bria`) | Ouaka (`ouaka_province`) | Central Africa (`central_africa_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Sanaga (`sanaga`) | Sanaga (`sanaga_province`) | Central Africa (`central_africa_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Seke Gabun (`seke_gabun`) | Moyen Ogoowe (`moyen_ogoowe_province`) | North Gabun (`north_gabun_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Ngume (`ngume`) | Ogoowe Benje (`ogoowe_benje_province`) | North Gabun (`north_gabun_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Mai-Ndombe (`mai_ndombe`) | East Lekumu (`east_lekumu_province`) | South Gabun (`south_gabun_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |

### Central America (`central_america_region`) ? 9 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Nagarando (`nagarando`) | Imabite (`imabite_province`) | Imabite (`imabite_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Nacaome (`nacaome`) | Choluteca (`choluteca_province`) | Kuskatan (`kuskatan_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Papayeca (`papayeca`) | Pech (`pech_province`) | Kuskatan (`kuskatan_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Coctu (`coctu`) | Boruca (`boruca_province`) | Nekokiaw (`nekokiaw_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Chuchures (`chuchures`) | Panama (`panama_province`) | Panama (`panama_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Escoria (`escoria`) | Parita (`parita_province`) | Panama (`panama_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Tariaca (`tariaca`) | Tariaca (`tariaca_province`) | Panama (`panama_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Terbi (`terbi`) | Tariaca (`tariaca_province`) | Panama (`panama_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Seibal (`ceibal`) | Seibal (`ceibal_province`) | Peten (`peten_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |

### Central India (`central_india_region`) ? 1 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Akola (`akola`) | Lower Vidarbha (`lower_vidarbha`) | Vidarbha (`vidarbha_area`) | `hot_semi_arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |

### Chaco (`chaco_region`) ? 12 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Totobiegosode (`totobiegosode`) | Ayoreo (`ayoreo_province`) | Ayoreo (`ayoreo_area`) | `arid` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Tunupegosode (`tunupegosode`) | Ayoreo (`ayoreo_province`) | Ayoreo (`ayoreo_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Enxet (`enxet`) | Enlhet (`enlhet_province`) | Ayoreo (`ayoreo_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Nenlhet (`nenlhet`) | Enlhet (`enlhet_province`) | Ayoreo (`ayoreo_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Tapiete (`tapiete`) | Lumnanas (`lumnanas_province`) | Ayoreo (`ayoreo_area`) | `arid` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Qom Caia (`qom_caia`) | Chipion (`chipion_province`) | Moqoit (`moqoit_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Cuareim (`cuareim`) | Ibera (`ibera_province`) | Moqoit (`moqoit_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Pairindi (`pairindi`) | Ibera (`ibera_province`) | Moqoit (`moqoit_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Uruguay (`uruguay`) | Ibera (`ibera_province`) | Moqoit (`moqoit_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Qollaxalec (`qollaxalec`) | Moqoit (`moqoit_province`) | Moqoit (`moqoit_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Niyaj (`niyaj`) | Wichi (`wichi_province`) | Moqoit (`moqoit_area`) | `arid` | `forest` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Takuru Puku (`takuru_puku`) | Paraguay (`paraguay_province`) | Paraguay (`paraguay_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |

### Colombia (`colombia_region`) ? 11 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Iscuande (`iscuande`) | `tumaco_province` | `caly_area` | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Nirgua (`nirgua`) | `nirgua_province` | `caracas_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Demerara (`demerara`) | `essequibo_province` | `guayana_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Waini (`waini`) | `guayana_province` | `guayana_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Iaremappo (`iaremappo`) | `paramaribo_province` | `guayana_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Ndyuka (`ndyuka`) | `paramaribo_province` | `guayana_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Palikur (`palikur`) | `paramaribo_province` | `guayana_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Turuepano (`turuepano`) | `karu_pana_province` | `orinucu_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Chayrama (`chayrama`) | `magdalena_province` | `sinu_area` | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Necocli (`necocli`) | `sinu_province` | `sinu_area` | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Jauregui (`jauregui`) | `suchiimma_province` | `suchiimma_area` | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |

### Crescent (`crescent_region`) ? 14 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Abdas (`abdas`) | Basra (`basra_province`) | Irâk al-'Arabi (`iraq_arabi_area`) | `arid` | `desert` | `clay` | `fruit` | ? | `fruit` | `datepalm` |  |
| Akre (`akre`) | Garmian (`garmian_province`) | Irâk al-'Arabi (`iraq_arabi_area`) | `mediterranean` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Karbala (`karbala`) | Al-Kufa (`kufa_province`) | Irâk al-'Arabi (`iraq_arabi_area`) | `arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Kirkuk (`kirkuk`) | Safhat al-Jibal (`safhat_jibal_province`) | Irâk al-'Arabi (`iraq_arabi_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Ukbara (`ukbara`) | Samarra (`samarra_province`) | Irâk al-'Arabi (`iraq_arabi_area`) | `arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `anah` | Al-Furat (`furat_province`) | Jazira (`jazira_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Tal Afar (`tal_afar`) | Mosul (`mosul_province`) | Jazira (`jazira_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Raqqa (`raqqa`) | Ar-Raqqah (`raqqa_province`) | Jazira (`jazira_area`) | `hot_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `sukhnah` | Deir ez-Zor (`deir_province`) | Levant (`levant_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `wheat` | Swap the local fruit assignment to Deir ez-Zor (`deir_ez_zor`), replacing Deir ez-Zor's effective-start `wheat` with `citrus_orchard`. |
| Jaffa (`jaffa`) | Filastin (`filastin_province`) | Levant (`levant_area`) | `mediterranean` | `woods` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| `dara` | Al-Hawran (`hawran_province`) | Levant (`levant_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `masyaf` | Hims (`hims_province`) | Levant (`levant_area`) | `mediterranean` | `forest` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `baalbek` | Libnan (`lebanon_province`) | Levant (`levant_area`) | `mediterranean` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `qaryatayn` | Tadmur (`tadmur_province`) | Levant (`levant_area`) | `cold_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |

### Deccan (`deccan_region`) ? 13 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Visakhapatnam (`visakhapatnam`) | Kalingandhra (`kalingandhra`) | Andhra (`andhra_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| `kalahasti` | Kosta (`kosta`) | Andhra (`andhra_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Porumamilla (`porumamilla`) | Northern Rayalaseema (`northern_rayalaseema`) | Andhra (`andhra_area`) | `hot_semi_arid` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `millet` |  |
| Hanagal (`hanagal`) | Chitradurga (`chitradurga_province`) | Karnakassala (`karnakassala_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| `manyakheta` | Kalyana Karnakassala (`kalyana_karnakassala`) | Karnakassala (`karnakassala_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Srigangapatna (`srigangapatna`) | Mysore Plateau (`mysore_plateau`) | Karnakassala (`karnakassala_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| `madgaon` | Kanara (`kanara`) | Konkan (`konkan_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Kochi (`kochi`) | Kutta Nadu (`kutta_nadu`) | Malabar (`malabar_area`) | `tropical` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Sitavaka (`sitavaka`) | Dakhina Desa (`dakhina_desa`) | Sailan (`sailan_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Tirukoilur (`tirukoilur`) | Cola Nadu (`cola_nadu`) | Tamil Nadu (`tamil_land_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Tenkasi (`tenkasi`) | Pandya Nadu (`pandya_nadu`) | Tamil Nadu (`tamil_land_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Adilabad (`adilabad`) | Sirpur (`sirpur_province`) | Telingana (`telingana_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `rice` |  |
| `molangur` | Warangal (`warangal_province`) | Telingana (`telingana_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `millet` |  |

### East China (`east_china_region`) ? 9 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `pinghe` | `zhangzhou_province` | `fujian_area` | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| `zhaoxin` | `chuzhou_province` | `huaixi_area` | `subtropical` | `grasslands` | `wheat` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| `suxi` | `baoqing_province` | `hunan_area` | `subtropical` | `woods` | `livestock` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `liuyang` | `youzhou_province` | `hunan_area` | `subtropical` | `woods` | `rice` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `dangtu` | `taiping_province` | `jiangnan_area` | `subtropical` | `woods` | `wheat` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| `dongxiang` | `fuzhou_jiangxi_province` | `jiangxi_area` | `subtropical` | `grasslands` | `livestock` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `ruijin` | `ningdu_province` | `jiangxi_area` | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Kavalan (`kavalan`) | North Taiwan (`north_taiwan_province`) | `taiwan_area` | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| `huangyan` | `taizhou_province` | `zhejiang_area` | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |

### East Coast (`east_coast_region`) ? 34 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cassatees (`koasati`) | Cootcla (`cootcla_province`) | Alabama (`alabama_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Atahachi (`atahachi`) | Talisi (`talisi_province`) | Alabama (`alabama_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Casiste (`casiste`) | Talisi (`talisi_province`) | Alabama (`alabama_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Guazoco (`guazoco`) | Tampa (`tampa_province`) | Florida (`florida_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Capachequi (`capachequi`) | Chattahoochee (`capachequi_province`) | Georgia (`georgia_us_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Mikasuki (`mikasuki`) | Hitchiti (`hitchiti_province`) | Georgia (`georgia_us_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Kawenote (`kawenote`) | Adirondacks (`adirondacks_province`) | Haudenosaunee (`haudenosaunee_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Oronia (`oronia`) | Adirondacks (`adirondacks_province`) | Haudenosaunee (`haudenosaunee_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Tsikahiotsisto (`tsikahiotsisto`) | Onondagega (`onondagega_province`) | Haudenosaunee (`haudenosaunee_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Cattaraugus (`cattaraugus`) | Wenro (`wenro_province`) | Haudenosaunee (`haudenosaunee_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Esquatak (`esquatak`) | Mahicannituck (`mahicannituck_province`) | Hudson (`hudson_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Ambraw (`ambraw`) | Mengakonkia (`mengakonkia_province`) | Illinois (`illinois_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Micewehudehik (`micewehudehik`) | Atchakangouen (`atchakangouen_province`) | Indiana (`indiana_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Tywhapita (`tywhapita`) | Lewekomi (`lewekomi_province`) | Kentucky (`kentucky_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Capino (`capino`) | Oklafalaya (`oklafalaya_province`) | Mississippi (`mississippi_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Koroa (`koroa`) | Yazoo (`yazoo_province`) | Mississippi (`mississippi_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Nashua (`nashua`) | Merrimac (`merrimac_province`) | New Hampshire (`new_hampshire_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Nooherooka (`nooherooka`) | Gowtano (`gowtano_province`) | North Carolina (`north_carolina_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Pamticough (`pamticough`) | Gowtano (`gowtano_province`) | North Carolina (`north_carolina_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Joara (`joara`) | Joara (`joara_province`) | North Carolina (`north_carolina_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Waxhaw (`waxhaw`) | Waxhaw (`waxhaw_province`) | North Carolina (`north_carolina_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Mahoning (`mahoning_oh`) | Cuyahoga (`cuyahoga_province`) | Ohio (`ohio_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Mineami (`mineami`) | Mineami (`mineami_province`) | Ohio (`ohio_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Tohickon (`tohickon`) | Lehigh (`lehigh_province`) | Pennsylvania (`pennsylvania_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Attaock (`attaock`) | Tesinigh (`tesinigh_province`) | Pennsylvania (`pennsylvania_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Scatacook (`scatacook`) | Quinnipiac (`quinnipiac_province`) | Southern New England (`southern_new_england_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Hatchie (`hatchie`) | Cucalissa (`chucalissa_province`) | Tennessee (`tennessee_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Pelisipi (`pelisipi`) | Pelisipi (`pelisipi_province`) | Tennessee (`tennessee_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Satapo (`satapo`) | Tanasi (`tanasi_province`) | Tennessee (`tennessee_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Weyanock (`weyanock`) | Chesapeake (`chesapeake_province`) | Virginia (`virginia_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Mowhemencho (`mowhemencho`) | Monacan (`monacan_province`) | Virginia (`virginia_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Susquehannock (`susquehannock`) | Lycoming (`lycoming_province`) | Allegheny (`westsylvania_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Muahwaosipi (`muhwaosipi`) | Boojwiikwedong (`boojwiikwedong_province`) | Wisconsin (`wisconsin_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Mendota (`mendota`) | Mendota (`mendota_province`) | Wisconsin (`wisconsin_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |

### Egypt (`egypt_region`) ? 9 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `al_bayda` | Al-Bayda (`al_bayda_province`) | Cyrenaica (`cyrenaica_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Tmimi (`tmimi`) | Al-Bayda (`al_bayda_province`) | Cyrenaica (`cyrenaica_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| El Alamein (`el_alamein`) | Alexandria (`alexandria_province`) | Lower Egypt (`lower_egypt_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| `kharibta` | Buhayra (`buhayra_province`) | Lower Egypt (`lower_egypt_area`) | `arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `tarrana` | Buhayra (`buhayra_province`) | Lower Egypt (`lower_egypt_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `ushmum_tannah` | Dakahliyya (`dakahliyya_province`) | Lower Egypt (`lower_egypt_area`) | `arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `el_balyana` | Asyut (`asyut_province`) | Upper Egypt (`upper_egypt_area`) | `arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `ashmunayn` | Minya (`minya_province`) | Upper Egypt (`upper_egypt_area`) | `arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Siwa (`siwa`) | Western Oases (`oasis_province`) | Upper Egypt (`upper_egypt_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |

### Ethiopia (`ethiopia_region`) ? 2 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Manadeley (`manadeley`) | Dobe'a (`dobea_province`) | Central Ethiopia (`central_ethiopia_area`) | `hot_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Debarq (`debarq`) | Semien (`semien_province`) | Central Ethiopia (`central_ethiopia_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `millet` |  |

### France (`france_region`) ? 27 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baugé (`bauge`) | Anjou (`anjou_province`) | Anjou (`anjou_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Beaupréau (`beaupreau`) | Anjou (`anjou_province`) | Anjou (`anjou_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Mauriac (`mauriac`) | Upper-Auvergne (`upper_auvergne_province`) | Auvergne (`auvergne_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Chalon-sur-Saône (`chalon_sur_saone`) | Dijonais (`dijonnais_province`) | Burgundy (`burgundy_area`) | `oceanic` | `farmland` | `wine` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Château-Thierry (`chateau_thierry`) | Brie Champenoise (`brie_champenois_province`) | Champagne (`champagne_area`) | `oceanic` | `grasslands` | `dyes` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Brienne (`brienne`) | Champagne (`champagne_province`) | Champagne (`champagne_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Épernay (`epernay`) | Rémois (`remois_province`) | Champagne (`champagne_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Sens (`sens`) | Sénonais (`senonais_province`) | Champagne (`champagne_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Orthez (`orthez`) | Béarn and Bigorre (`bearn_bigorre_province`) | Gascony (`gascony_area`) | `oceanic` | `grasslands` | `wool` | `fruit` | ? | `fruit` | `grapes` |  |
| Bazas (`bazas`) | Bazadais (`bazadais_province`) | Guyenne (`guyenne_area`) | `oceanic` | `grasslands` | `wine` | `fruit` | ? | `fruit` | `grapes` |  |
| Ribérac (`riberac`) | Périgord (`perigord_province`) | Guyenne (`guyenne_area`) | `oceanic` | `grasslands` | `saffron` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Mantes (`mantes`) | Pays de France (`pays_france_province`) | Île-de-France (`ile_de_france_area`) | `oceanic` | `farmland` | `wine` | `fruit` | ? | `fruit` | `grapes` |  |
| Mirepoix (`mirepoix`) | Foix (`foix_province`) | Languedoc (`languedoc_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Béziers (`beziers`) | Narbonnais (`narbonnais_province`) | Languedoc (`languedoc_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Privas (`privas`) | Vivarais (`vivarais_province`) | Languedoc (`languedoc_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `villars` | Beaujolais (`beaujolais_province`) | Lyonnais (`lyonnais_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Gex (`gex`) | Bresse (`bresse_province`) | Lyonnais (`lyonnais_area`) | `continental` | `grasslands` | `fur` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Coutances (`coutances`) | Cotentin (`cotentin_province`) | Normandy (`normandy_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Blois (`blois`) | Blois (`blois_province`) | Orleanais (`orleanais_area`) | `oceanic` | `woods` | `iron` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Chartres (`chartres`) | Chartrain (`chartrain_province`) | Orleanais (`orleanais_area`) | `oceanic` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Issoudun (`issoudun`) | Lower-Berry (`lower_berry_province`) | Orleanais (`orleanais_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Amboise (`amboise`) | Touraine (`touraine_province`) | Orleanais (`orleanais_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Chinon (`chinon`) | Touraine (`touraine_province`) | Orleanais (`orleanais_area`) | `oceanic` | `grasslands` | `silk` | `fruit` | ? | `fruit` | `grapes` |  |
| Corbie (`corbie`) | Amienois (`amienois_province`) | Picardy (`picardy_area`) | `oceanic` | `farmland` | `wool` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Apt (`apt`) | Avignonnais (`avignonnais_province`) | Provence (`provence_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Brignoles (`brignoles`) | Dracenois (`dracenois_province`) | Provence (`provence_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Saint-Marcellin (`saint_marceilin`) | Viennois (`viennois_province`) | Savoy and Dauphiné (`savoy_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |

### Great Lakes (`great_lakes_region`) ? 2 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Isinguro (`isinguro`) | Lower Kagera (`lower_kagera_province`) | Lake Victoria (`victoria_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Moana Kassongo (`moana_kassongo`) | Ulindi (`ulindi_province`) | Lake Victoria (`victoria_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |

### Great Plains (`great_plains_region`) ? 11 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ayays (`ayays`) | Anilco (`anilco_province`) | Arkansas (`arkansas_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Palisema (`palisema`) | Coligua (`coligua_province`) | Arkansas (`arkansas_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Aguacay (`aguacay`) | Ouachita (`ouachita_province`) | Arkansas (`arkansas_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Owatonna (`owatonna`) | Hokah (`hokah_province`) | Iowa (`iowa_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Maanaagi'iisodagish (`maanaagi_iixodagish`) | Manatara (`manatara_province`) | Iowa (`iowa_area`) | `continental` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Ruhptare (`ruhptare`) | Manatara (`manatara_province`) | Iowa (`iowa_area`) | `continental` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Kisatchie (`kisatchie`) | Natchitoches (`natchitoches_province`) | Louisiana (`louisiana_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Sihabi (`sihabi`) | Sihabi (`sihabi_province`) | Red River (`red_river_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Tewaukon (`tewaukon`) | Tewaukon (`tewaukon_province`) | Red River (`red_river_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Kisiskaciwani Sipiy (`kisiskaciwani_sipiy`) | Notinito Sipiy (`notinito_sipiy_province`) | Saskatchewan (`saskatchewan_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Minichinas (`minichinas`) | Wazihe (`wazihe_province`) | Saskatchewan (`saskatchewan_area`) | `subpolar` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |

### Guinea (`guinea_region`) ? 5 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kaabu (`kaabu`) | Kaabu (`kaabu_province`) | Gambia (`gambia_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Fifinda (`fifinda`) | Cameroon (`cameroon_province`) | Gulf of Guinea (`gulf_of_guinea_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `taro` |  |
| Kaiama (`kaiama`) | Borgu (`borgu_province`) | Gur (`gur_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Nupeko (`nupeko`) | Nupe (`nupe_province`) | Lower Niger (`lower_niger_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Epe (`epe`) | Ijebu (`ijebu_province`) | Yoruba (`yoruba_area`) | `tropical` | `jungle` | `saffron` | `fruit` | ? | `fruit` | `banana` |  |

### Hindustan (`hindustan_region`) ? 9 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kishi (`kishi`) | Awadh (`awadh_province`) | Awadh (`awadh_area`) | `subtropical` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Firuzabad (`firuzabad_bahraich`) | Khairabad (`khairabad_province`) | Awadh (`awadh_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `cotton` |  |
| Bansi (`bansi`) | Gorakhpur (`gorakhpur_province`) | Bhojpur (`bhojpur_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Hapur (`hapur`) | Upper Doab (`upper_doab_province`) | Doab (`doab_area`) | `subtropical` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Rudrapur (`rudrapur_kumaon`) | Kumaon (`kumaon_province`) | Nepal (`nepal_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Pakpattan (`pakpattan`) | Bari Doab (`bari_doab_province`) | Punjab (`punjab_area`) | `arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Dunga Bunga (`dunga_bunga`) | Cholistan (`cholistan_province`) | Punjab (`punjab_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Nahil (`nahil`) | Bareilly (`bareilly_province`) | Rokhilkhand (`rokhilkhand_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Kalam Swati (`kalam_swat`) | Swat (`swat`) | Upper Indus (`upper_indus_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |

### Iberia (`iberia_region`) ? 14 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Osuna (`osuna`) | sevilla (`sevilla_province`) | Andalusia (`andalusia_area`) | `mediterranean` | `grasslands` | `olives` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Oropesa (`oropesa`) | avila (`avila_province`) | Castile (`castile_area`) | `cold_semi_arid` | `sparse` | `stone` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Medina del Campo (`medina_del_campo`) | valladolid (`valladolid_province`) | Castile (`castile_area`) | `cold_semi_arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Lleida (`lleida`) | New Catalonia (`new_catalonia_province`) | Catalonia (`catalonia_area`) | `cold_semi_arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Vélez-Rubio (`velez_rubio`) | almeria (`almeria_province`) | granada (`granada_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Albacete (`albacete`) | albacete (`albacete_province`) | Murcia (`murcia_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Vitoria (`vitoria`) | Álava (`alava_province`) | Navarra (`navarre_area`) | `oceanic` | `woods` | `wheat` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Sabugal (`sabugal`) | Beira Baixa (`beira_baixa_province`) | North Portugal (`north_portugal_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Silves (`silves`) | Algarve (`algarve_province`) | South Portugal (`south_portugal_area`) | `mediterranean` | `woods` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Los Yébenes (`los_yebenes`) | toledo (`toledo_province`) | toledo_province (`toledo_area`) | `cold_semi_arid` | `grasslands` | `fur` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Talavera de la Reina (`talavera_de_la_reina`) | toledo (`toledo_province`) | toledo_province (`toledo_area`) | `cold_semi_arid` | `sparse` | `livestock` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Calatrava (`calatrava`) | Western La Mancha (`west_mancha_province`) | toledo_province (`toledo_area`) | `cold_semi_arid` | `grasslands` | `wheat` | `fruit` | ? | `fruit` | `grapes` |  |
| Lucena (`llucena`) | castellon_de_la_plana (`castellon_province`) | valencia_province (`valencia_area`) | `mediterranean` | `woods` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Alicante (`alicante`) | orihuela (`orihuela_province`) | valencia_province (`valencia_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |

**Special adjustments outside this fruit inventory:**

- change Marbella (`marbella`) from its effective-start `fish` RGO to
  `mediterranean_orchard`;
- change Algeciras (`algeciras`) from its effective-start `fish` RGO to
  `citrus_orchard`.

### Indochina (`indochina_region`) ? 13 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kaptai (`kaptai`) | Chittagong (`chittagong_province`) | Arakhan (`arakhan_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Bang Keng (`bang_keng`) | Kauthara (`kauthara_province`) | Champa (`champa_area`) | `tropical` | `jungle` | `lumber` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Pinya (`pinya`) | Pinya (`pinya_province`) | Irrawady (`irrawady_area`) | `tropical` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Amyint (`amyint`) | Sagaing (`sagaing_province`) | Irrawady (`irrawady_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Thandaunggyi (`thandaunggyi`) | Taungoo (`taungoo_province`) | Irrawady (`irrawady_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Möngyang (`mongyang`) | Mongkawng (`mongkawng_province`) | Kachin (`kachin_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Phanom Rung (`phanom_rung`) | Phimai (`phimai_province`) | Khorat Plateau (`khorat_plateau_area`) | `tropical` | `forest` | `wool` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Krâchéh (`kracheh`) | Kracheh (`kracheh_province`) | Lower Mekong (`lower_mekong_area`) | `tropical` | `forest` | `rice` | `fruit` | ? | `fruit` | `coconut` |  |
| Angkor Borei (`angkor_borei`) | Vyadhapura (`vyadhapura_province`) | Lower Mekong (`lower_mekong_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Beruas (`beruas`) | Perak (`perak_province`) | Malay Peninsula (`malay_peninsula_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Prasong (`prasong`) | West Kra (`west_kra_province`) | Malay Peninsula (`malay_peninsula_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Hồng Châu (`hong_chau`) | Nam Sách (`nam_sach_province`) | Red River Delta (`red_river_delta_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Chi La (`chi_la`) | Nghệ An (`nghe_an_province`) | Red River Delta (`red_river_delta_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |

### Indonesia (`indonesia_region`) ? 24 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sindangkasih (`sindangkasih`) | Cirebon (`cirebon_province`) | Java (`java_area`) | `tropical` | `forest` | `lumber` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Bawean (`bawean`) | Surabaya (`surabaya_province`) | Java (`java_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Babar (`babar`) | Barat Daya (`barat_daya_province`) | Lesser Sunda (`lesser_sunda_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Damar (`damar`) | Barat Daya (`barat_daya_province`) | Lesser Sunda (`lesser_sunda_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Sangliat Dol (`sangliat_dol`) | Barat Daya (`barat_daya_province`) | Lesser Sunda (`lesser_sunda_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Kupang (`kupang`) | Timor (`timor_province`) | Lesser Sunda (`lesser_sunda_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Tutuala (`tutuala`) | Timor (`timor_province`) | Lesser Sunda (`lesser_sunda_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Casiguran (`casiguran`) | Upper Cagayan (`upper_cagayan_province`) | Luzon (`luzon_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Cateel (`cateel`) | Agusan (`agusan_province`) | Mindanao (`mindanao_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Caraga (`caraga`) | Tagloc (`tagloc_province`) | Mindanao (`mindanao_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Sarangani (`sarangani`) | Tagloc (`tagloc_province`) | Mindanao (`mindanao_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `tamarind` |  |
| Tagloc (`tagloc`) | Tagloc (`tagloc_province`) | Mindanao (`mindanao_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Panaon (`panaon`) | Zamboanga (`zamboanga_province`) | Mindanao (`mindanao_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Sanana (`sanana`) | Buru (`buru_province`) | Moluccas (`moluccas_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Lahad Datu (`lahad_datu`) | Kinabatangan (`kinabatangan_province`) | North Borneo (`north_borneo_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Padas (`padas`) | Brunei Bawah (`lower_brunei_province`) | North Borneo (`north_borneo_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Santubong (`santubong`) | Santubong (`santubong_province`) | North Borneo (`north_borneo_area`) | `tropical` | `jungle` | `mercury` | `fruit` | ? | `fruit` | `tamarind` |  |
| Bengkalis (`bengkalis`) | Riau Siak (`riau_siak_province`) | North Sumatra (`north_sumatra_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `tamarind` |  |
| Kuripan (`kuripan`) | Kuripan (`kuripan_province`) | South Borneo (`south_borneo_area`) | `tropical` | `jungle` | `lumber` | `fruit` | ? | `fruit` | `mango` |  |
| Hulu Jelai (`hulu_jelai`) | Lamandau (`lamandau_province`) | South Borneo (`south_borneo_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Tungkal (`tungkal`) | Lower Jambi (`lower_jambi_province`) | South Sumatra (`south_sumatra_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Prabumulih (`prabumulih`) | Ogan (`ogan_province`) | South Sumatra (`south_sumatra_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Simeulue (`simeulue`) | Sumatran Islands (`sumatran_islands_province`) | South Sumatra (`south_sumatra_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Sipura (`sipura`) | Sumatran Islands (`sumatran_islands_province`) | South Sumatra (`south_sumatra_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |

### Ireland (`ireland_region`) ? 5 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Athlone (`athlone`) | Roscommon (`roscommon_province`) | Connaught (`connaught_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Ardagh (`ardagh`) | Meath (`meath_province`) | Leinster (`leinster_area`) | `oceanic` | `grasslands` | `horses` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Longford (`longford`) | Meath (`meath_province`) | Leinster (`leinster_area`) | `oceanic` | `grasslands` | `horses` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Carrickfergus (`carrickfergus`) | Antrim (`antrim_province`) | Ulster (`ulster_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Armagh (`armagh`) | Oriel (`oriel_province`) | Ulster (`ulster_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |

### Italy (`italy_region`) ? 12 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ficarolo (`ficarolo`) | Ferrara (`ferrara_province`) | Emilia and Romagna (`emilia_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Fiorenzuola (`fiorenzuola`) | Piacenza (`piacenza_province`) | Emilia and Romagna (`emilia_area`) | `subtropical` | `grasslands` | `wine` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Modigliana (`modigliana`) | Romagna (`romagna_province`) | Emilia and Romagna (`emilia_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Sabina (`sabina`) | Campagna (`campagna_province`) | Lazio (`lazio_area`) | `mediterranean` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `olives` |  |
| Orte (`orte`) | San Pietro in Tuscia (`patrimonio_province`) | Lazio (`lazio_area`) | `mediterranean` | `woods` | `marble` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Palazzolo (`palazzolo`) | Brescia (`brescia_province`) | Lombardy (`lombardy_area`) | `subtropical` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Varese (`varese`) | Milan (`milano_province`) | Lombardy (`lombardy_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Camerino (`camerino`) | Marche (`marche_province`) | Marche and Umbria (`marche_area`) | `oceanic` | `woods` | `wool` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Assisi (`assisi`) | Spoleto (`spoleto_province`) | Marche and Umbria (`marche_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `olives` |  |
| Acqui (`acqui`) | Monferrato (`monferrato_province`) | Piedmont (`piemonte_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Saluzzo (`saluzzo`) | Saluzzo (`saluzzo_province`) | Piedmont (`piemonte_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Mistretta (`mistretta`) | Val di Demena (`demena_province`) | Sicily (`sicily_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |

### Japan (`japan_region`) ? 8 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `takaichi` | `yamato_province` | `kinai_area` | `subtropical` | `grasslands` | `rice` | `fruit` | ? | `fruit` | `grapes` |  |
| `ochi` | `iyo_province` | `nankaidou_area` | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `hiyama` | `ugo_province` | `ou_area` | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `yatsushiro_higo` | `higo_province` | `saikaidou_area` | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| `tsudaka` | `bizen_province` | `sanyoudou_area` | `subtropical` | `grasslands` | `legumes` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `kuga` | `suou_province` | `sanyoudou_area` | `subtropical` | `woods` | `fish` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `tama` | `musashi_province` | `toukaidou_area` | `subtropical` | `grasslands` | `rice` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `kawachi` | `shimotsuke_province` | `tousandou_area` | `subtropical` | `forest` | `pepper` | `fruit` | ? | `fruit` | `citrus_orchard` |  |

### Khorasan (`khorasan_region`) ? 14 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Zadian (`zadian`) | Balkh (`balkh_province`) | Eastern Ḫorāsān (`eastern_khorasan_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Pushang (`pushang`) | Herāt (`herat_province`) | Eastern Ḫorāsān (`eastern_khorasan_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Sheberghān (`sheberghan`) | Maymana (`maymana_province`) | Eastern Ḫorāsān (`eastern_khorasan_area`) | `cold_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Barkdiz (`barkdiz`) | Merv (`merv_province`) | Eastern Ḫorāsān (`eastern_khorasan_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `urgench` | Khiva (`khiva_province`) | Khwarazm (`khwarazm_area`) | `cold_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Bukhara (`bukhara`) | Bukhara (`bukhara_province`) | Transoxiana (`transoxiana_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Firabr (`firabr`) | Bukhara (`bukhara_province`) | Transoxiana (`transoxiana_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Qūchān (`quchan`) | Bojnūrd (`bojnurd_province`) | Western Ḫorāsān (`western_khorasan_area`) | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Bam (`bam_esfarayen`) | Esfarāyen (`esfarayen_province`) | Western Ḫorāsān (`western_khorasan_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Anew (`anew`) | Konjikala (`konjikala_province`) | Western Ḫorāsān (`western_khorasan_area`) | `cold_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Durun (`durun`) | Konjikala (`konjikala_province`) | Western Ḫorāsān (`western_khorasan_area`) | `cold_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Mašhad (`mashhad`) | Mašhad (`mashhad_province`) | Western Ḫorāsān (`western_khorasan_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Meyāmī (`meyami`) | Sabzevār (`sabzevar_province`) | Western Ḫorāsān (`western_khorasan_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Mashhad Rīzeh (`mashhad_rizeh`) | Torbat-e Jām (`torbat_e_jam_province`) | Western Ḫorāsān (`western_khorasan_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |

### Kongo (`kongo_region`) ? 10 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chibango (`chibango`) | Bena (`bena_province`) | East Kongo (`east_kongo_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Kilemba (`kilemba`) | Kilemba (`kilemba_province`) | East Lunda (`east_lunda_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Lubudi (`lubudi`) | Lualaba (`lualaba_province`) | East Lunda (`east_lunda_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Popocabaca (`popocabaca`) | Kwango (`kwango_province`) | Kongo (`kongo_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Bacuma (`bacuma`) | South Moxico (`south_moxico_province`) | Viye (`viye_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Cabinda (`cabinda_kongo`) | Kabinda (`kabinda_province`) | West Kongo (`west_kongo_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Luquemba (`luquemba`) | Malanji (`malanji_province`) | West Kongo (`west_kongo_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Mussul (`mussul`) | `mbamba_province` | West Kongo (`west_kongo_area`) | `arid` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `tamarind` |  |
| Soyo (`soyo`) | Nzere (`nzere_province`) | West Kongo (`west_kongo_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `tamarind` |  |
| Karia (`karia`) | Seles (`seles_province`) | West Kongo (`west_kongo_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |

### Korea (`korea_region`) ? 1 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Gongju (`gongju`) | Gongju (`gongju_province`) | Hoseo (`hoseo_area`) | `continental` | `woods` | `pepper` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |

### La Plata (`la_plata_region`) ? 4 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Patos (`patos`) | Jacui (`jacui_province`) | Pampa (`pampa_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Yaros (`yaros`) | La Plata (`la_plata_province`) | Pampa (`pampa_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Chivilco (`chivilco`) | Rangkullmapu (`rangkullmapu_province`) | Pampa (`pampa_area`) | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Gaiman (`gaiman`) | Chadimapu (`chadimapu_province`) | Puelmapu (`puelmapu_area`) | `cold_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |

### Madagascar (`madagascar_region`) ? 12 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Andranosoa (`andranosoa`) | Antandroy (`antandroy_province`) | East Madagascar (`east_madagascar_area`) | `arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Manabondro (`manabondro`) | Antemoro (`antemoro_province`) | East Madagascar (`east_madagascar_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Antalaha (`antalaha`) | North Betsimisaraka (`north_betsimisaraka_province`) | East Madagascar (`east_madagascar_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Fenoarivo Atsinanana (`fenoarivo_east`) | North Betsimisaraka (`north_betsimisaraka_province`) | East Madagascar (`east_madagascar_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `tamarind` |  |
| Manahoro (`manahoro`) | South Betsimisaraka (`south_betsimisaraka_province`) | East Madagascar (`east_madagascar_area`) | `subtropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Ihosy (`ihosy`) | Ibara (`ibara_province`) | Malagasy Highlands (`malagasy_highlands_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Kavitaha (`kavitaha`) | Merina (`merina_province`) | Malagasy Highlands (`malagasy_highlands_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Rodrigues (`rodrigues`) | Mascarene Islands (`mascarene_islands_province`) | Mascarene Islands (`mascarene_islands_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Antsohihy (`antsohihy`) | Iboina (`iboina_province`) | North Madagascar (`north_madagascar_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `tamarind` |  |
| Beanka (`beanka`) | Mailaka (`mailaka_province`) | West Madagascar (`west_madagascar_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Soalara (`soalara`) | Maroserana (`maroserana_province`) | West Madagascar (`west_madagascar_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Mahabo (`mahabo`) | Menabe (`menabe_province`) | West Madagascar (`west_madagascar_area`) | `hot_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |

### Maghreb (`maghreb_region`) ? 30 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ksar Ibn Senane (`ksar_ibn_senane`) | Oran (`oran_province`) | Al-Maġrib al-Awsat (`algiers_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Mazouna (`mazouna`) | Ouarsenis (`ouarsenis_province`) | Al-Maġrib al-Awsat (`algiers_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Tolga (`tolga`) | Aures (`aures_province`) | Atlas High Plateau (`atlas_high_plateau`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| El Bayadh (`el_bayadh`) | Ksour (`ksour_province`) | Atlas High Plateau (`atlas_high_plateau`) | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Djanet (`djanet`) | Central Sahara (`central_sahara`) | Sahara Oases (`desert_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Ghadames (`ghadames`) | Central Sahara (`central_sahara`) | Sahara Oases (`desert_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Jawf (`al_jawf`) | East Fezzan (`east_fezzan_province`) | Sahara Oases (`desert_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Maradah (`maradah`) | East Fezzan (`east_fezzan_province`) | Sahara Oases (`desert_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Brak (`brak`) | Fezzan (`fezzan_province`) | Sahara Oases (`desert_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Murzuk (`murzuk`) | Fezzan (`fezzan_province`) | Sahara Oases (`desert_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Adrar (`adrar`) | Gourara (`gourara_province`) | Sahara Oases (`desert_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| El Guerrara (`el_guerrara`) | M'zab (`mzab_province`) | Sahara Oases (`desert_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| El Golèa (`el_golea`) | Ouargla (`ouargla_province`) | Sahara Oases (`desert_area`) | `arid` | `desert` | `wheat` | `fruit` | ? | `fruit` | `datepalm` |  |
| Béchar (`bechar`) | Saoura (`saoura_province`) | Sahara Oases (`desert_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Igli (`igli`) | Saoura (`saoura_province`) | Sahara Oases (`desert_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Tabelbala (`tabelbala`) | Saoura (`saoura_province`) | Sahara Oases (`desert_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Echemmaia (`echemmaia`) | Dukkālâ (`dukkala_province`) | Al-Maġrib al-Aqṣā (`morocco_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Volubilis (`volubilis`) | Fez (`fez_province`) | Al-Maġrib al-Aqṣā (`morocco_area`) | `mediterranean` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| `tednest` | Ḥāḥā (`haha_province`) | Al-Maġrib al-Aqṣā (`morocco_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Thagia (`thagia`) | Tamasna (`tamasna_province`) | Al-Maġrib al-Aqṣā (`morocco_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Tiznit (`tiznit`) | Sūs (`sus_province`) | $sus_province$ (`sus_area`) | `arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Ajim (`ajim`) | Al-Ǧifāra (`djafara_province`) | Tripoli (`tripolitania_area`) | `arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Zuwarah (`zuwarah`) | Al-Ǧifāra (`djafara_province`) | Tripoli (`tripolitania_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `tawurgha` | Misratah (`misratah_province`) | Tripoli (`tripolitania_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Khums (`al_khums`) | Tripolitania (`tripolitania_province`) | Tripoli (`tripolitania_area`) | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `olives` |  |
| N'Gaous (`ngaous`) | Constantine (`constantine_province`) | Al-Maġrib al-Adna (`tunis_area`) | `cold_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Gafsa (`gafsa`) | Djerid (`djerid_province`) | Al-Maġrib al-Adna (`tunis_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Nefta (`nefta`) | Djerid (`djerid_province`) | Al-Maġrib al-Adna (`tunis_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Sbikha (`sbikha`) | Kairouan (`kairouan_province`) | Al-Maġrib al-Adna (`tunis_area`) | `cold_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `olives` |  |
| Laayoune (`laayoune`) | Oued Edhahab (`oued_edhahab_province`) | Western Sahara (`western_sahara_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |

### Manchuria (`manchuria_region`) ? 1 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Zhuānghé (`zhuanghe`) | Gaizhou (`gaizhou_province`) | `liaodong_area` | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |

### Melanesia (`melanesia_region`) ? 41 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kamoro (`kamoro`) | Asmat (`asmat_province`) | Anim Ha (`anim_ha_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Kaweinag (`kaweinag`) | Asmat (`asmat_province`) | Anim Ha (`anim_ha_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Yaqay (`yaqay`) | Asmat (`asmat_province`) | Anim Ha (`anim_ha_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Kanum (`kanum`) | Marind (`marind_province`) | Anim Ha (`anim_ha_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Kaulong (`kaulong`) | Lamogai (`lamogai_province`) | Bismarck (`bismarck_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Mussau (`mussau`) | Manus (`manus_province`) | Bismarck (`bismarck_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Patpatar (`patpatar`) | Patpatar (`patpatar_province`) | Bismarck (`bismarck_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Siar (`siar`) | Patpatar (`patpatar_province`) | Bismarck (`bismarck_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Carteret Atoll (`carteret_atoll`) | Bougainville (`bougainville_province`) | Bougainville (`bougainville_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Kabara Atoll (`kabara_atoll`) | Vanua Levu (`vanua_levu_province`) | Fiji (`fiji_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Taveuni (`taveuni`) | Vanua Levu (`vanua_levu_province`) | Fiji (`fiji_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Beqa Lagoon (`beqa_lagoon`) | Viti Levu (`viti_levu_province`) | Fiji (`fiji_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Kandavu (`kandavu`) | Viti Levu (`viti_levu_province`) | Fiji (`fiji_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Cemuhi (`cemuhi`) | Kanaky (`kanaky_province`) | Kanaky (`kanaky_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Nengone (`nengone`) | Tavuavua (`tavuavua_province`) | Kanaky (`kanaky_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Ouvea Atoll (`ouvea_atoll`) | Tavuavua (`tavuavua_province`) | Kanaky (`kanaky_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Gogodala (`gogodala`) | Gogodala (`gogodala_province`) | Kerema (`kerema_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Binandere (`binandere`) | Baruga (`baruga_province`) | Milne (`milne_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Nidula (`nidula`) | Daga (`daga_province`) | Milne (`milne_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Suau (`suau`) | Daga (`daga_province`) | Milne (`milne_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Muyua (`muyua`) | Kilivila (`kilivila_province`) | Milne (`milne_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Koiali (`koiali`) | Manubara (`manubara_province`) | Milne (`milne_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Angoram (`angoram`) | Banaro (`banaro_province`) | Momase (`momase_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Rawa (`rawa_papua`) | Kate (`kate_province`) | Momase (`momase_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Umboi (`umboi`) | Kate (`kate_province`) | Momase (`momase_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Biak (`biak`) | Biak (`biak_province`) | Papua (`papua_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` |  | Taro proposal recorded in the provisional tuber review. |
| Awyi (`awyi`) | Maia (`maia_province`) | Papua (`papua_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Nisa (`nisa`) | Waropen (`waropen_province`) | Papua (`papua_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Ghari (`ghari`) | Isatabu (`isatabu_province`) | Tinputz (`tinputz_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` |  | Taro proposal recorded in the provisional tuber review. |
| Makira (`makira`) | Makira (`makira_province`) | Tinputz (`tinputz_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Saa (`saa`) | Malaita (`malaita_province`) | Tinputz (`tinputz_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Roviana (`roviana`) | Roviana (`roviana_province`) | Tinputz (`tinputz_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Vangunu (`vangunu`) | Roviana (`roviana_province`) | Tinputz (`tinputz_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Bannoni (`bannoni`) | Tinputz (`tinputz_province`) | Tinputz (`tinputz_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Ambae (`ambae`) | Ambae (`ambae_province`) | Vanuatu (`vanuatu_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Ambrym (`ambrym`) | Ambae (`ambae_province`) | Vanuatu (`vanuatu_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Gaua (`gaua`) | Mwotlap (`mwotlap_province`) | Vanuatu (`vanuatu_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Akei (`akei`) | Valpei (`valpei_province`) | Vanuatu (`vanuatu_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Baham (`baham`) | Bomberai (`bomberai_province`) | Wanin (`wanin_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Abun (`abun`) | Doberai (`doberai_province`) | Wanin (`wanin_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Moskona (`moskona`) | Wamesa (`wamesa_province`) | Wanin (`wanin_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |

### Mesoamerica (`mesoamerica_region`) ? 7 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tatahuitalpan (`tatahuitalpan`) | Otolum (`otolum_province`) | Chilapan (`chilapan_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Tututepec (`tututepec`) | Tututepec (`tututepec_province`) | Huāxyacac (`huaxyacac_area`) | `hot_semi_arid` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Cihuatlan (`cihuatlan`) | Cihuatlan (`cihuatlan_province`) | Mexihko (`mexihko_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Tlapacoya (`tlapacoya`) | Tlapacoya (`tlapacoya_province`) | Mexihko (`mexihko_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_tropical_orchard` |  |
| Cutzamala (`cutzamala`) | Tepecoacuilco (`tepecoacuilco_province`) | Michoacan (`michoacan_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Calkiní (`calkini`) | Pu'uk (`puuk_province`) | Pu'uk (`puuk_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |
| Puctlan (`puctlan`) | Cuetlaxtlan (`cuetlaxtlan_province`) | Tochtepec (`tochtepec_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `pineapple` |  |

### Micronesia (`micronesia_region`) ? 11 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chuuk (`chuuk`) | Chuuk (`chuuk_province`) | Chuuk (`chuuk_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Satawan Atoll (`satawan_atoll`) | Chuuk (`chuuk_province`) | Chuuk (`chuuk_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Pulusuk Atoll (`pulusuk_atoll`) | Pattiw (`pattiw_province`) | Chuuk (`chuuk_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Guahan (`guahan`) | Guahan (`guahan_province`) | Marianas (`marianas_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Ailinglaplap Atoll (`ailinglaplap_atoll`) | Ralik (`ralik_province`) | Ralik (`ralik_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Bikini Atoll (`bikini_atoll`) | Ralik (`ralik_province`) | Ralik (`ralik_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Arno Atoll (`arno_atoll`) | Ratak (`ratak_province`) | Ratak (`ratak_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Taka Atoll (`taka_atoll`) | Ratak (`ratak_province`) | Ratak (`ratak_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Wotje Atoll (`wotje_atoll`) | Ratak (`ratak_province`) | Ratak (`ratak_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Maiana Atoll (`maiana_atoll`) | Tungaru (`tungaru_province`) | Tungaru (`tungaru_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Tabiteuea Atoll (`tabiteuea_atoll`) | Tungaru (`tungaru_province`) | Tungaru (`tungaru_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |

### Mongolia (`mongolia_region`) ? 1 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Manzushir (`manzushir`) | Tuul (`tuul_province`) | Upper Selenga (`upper_selenga_area`) | `cold_arid` | `grasslands` | `wild_game` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |

### New Zealand (`new_zealand_region`) ? 3 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Whangārei (`whangarei`) | Northland (`northland_province`) | `north_island_area` | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Patea (`patea`) | Waikato (`waikato_province`) | `north_island_area` | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Kaiapoi (`kaiapoi`) | Waitaha (`waitaha_province`) | `south_island_area` | `oceanic` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |

### North China (`north_china_region`) ? 21 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `pinggu` | `jizhou_province` | `beiping_area` | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `laoting` | `luanzhou_province` | `beiping_area` | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `luxian` | `tongzhou_beizhili_province` | `beiping_area` | `continental` | `grasslands` | `wheat` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `jimo` | `jiaozhou_province` | `haiyou_area` | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `neihuang` | `daming_province` | `hebei_area` | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `xinxiang` | `weihui_province` | `hebei_area` | `cold_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `fugou` | `kaifeng_province` | `henan_area` | `subtropical` | `grasslands` | `livestock` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `yexian` | `yuzhou_province` | `henan_area` | `subtropical` | `grasslands` | `livestock` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `wudi` | `binzhou_province` | `shandong_area` | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `zhanhua` | `binzhou_province` | `shandong_area` | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `laoling` | `wuding_shandong_province` | `shandong_area` | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `yangxin` | `wuding_shandong_province` | `shandong_area` | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `baode` | `baode_province` | `shanxi_area` | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `linxian` | `shizhou_shanxi_province` | `shanxi_area` | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `pinglu` | `xiezhou_province` | `shanxi_area` | `cold_semi_arid` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `ruicheng` | `xiezhou_province` | `shanxi_area` | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `shilou` | `xizhou_province` | `shanxi_area` | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `gaoping` | `zezhou_province` | `shanxi_area` | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `qingchi` | `qingchi` | `yannan_area` | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `anping` | `shenzhou_province` | `yannan_area` | `cold_arid` | `grasslands` | `wheat` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `pingji` | `zhaozhou_province` | `yannan_area` | `cold_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |

### Northern Germany (`north_german_region`) ? 14 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Stendal (`stendal`) | Altmark (`altmark_province`) | Brandenburg (`brandenburg_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Marburg (`marburg`) | Hesse Highlands (`hessen_bergland_province`) | Hesse (`hesse_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Melsungen (`melsungen`) | Hesse Highlands (`hessen_bergland_province`) | Hesse (`hesse_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Oppenheim (`oppenheim`) | Lower Main (`untermain_province`) | Hesse (`hesse_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Lauterbach (`lauterbach`) | Vogelsberg (`vogelsberg_province`) | Hesse (`hesse_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Amersfoort (`amersfoort`) | North Holland (`north_holland_province`) | Holland (`holland_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Gifhorn (`gifhorn`) | Braunschweig (`brunswick_province`) | Lower Saxony (`lower_saxony_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Stade (`stade`) | Elbe Marshes (`elbmarch_province`) | Lower Saxony (`lower_saxony_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Bückeburg (`buckeburg`) | Hanover (`hanover_province`) | Lower Saxony (`lower_saxony_area`) | `oceanic` | `grasslands` | `wool` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Ebstorf (`ebstorf`) | Lüneburg Heath (`luneburger_heide_province`) | Lower Saxony (`lower_saxony_area`) | `oceanic` | `grasslands` | `wool` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Mayen (`mayen`) | Eifel (`eifel_province`) | Rhineland (`rhineland_area`) | `oceanic` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Saarburg (`saarburg`) | Hunsrück (`hunsruck_province`) | Rhineland (`rhineland_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Liebenwerda (`liebenwerda`) | Elbtal (`elbtal_province`) | Upper Saxony (`upper_saxony_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Merseburg (`merseburg`) | Lower Saale (`saale_province`) | Upper Saxony (`upper_saxony_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |

### Nubia (`nubia_region`) ? 4 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| El Metemma (`el_metemma`) | Bayuda (`bayuda_province`) | Nubia (`nubia_proper_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Selima (`selima`) | Erg Selima (`erg_selima_province`) | Nubia (`nubia_proper_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| `berber` | Makuria (`makuria_province`) | Nubia (`nubia_proper_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Dongola (`dongola`) | Makuria (`makuria_province`) | Nubia (`nubia_proper_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |

### Persia (`persia_region`) ? 38 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mardānāqom (`mardanaqom`) | Ardabīl (`ardabil_province`) | Āzarbāijān (`azerbaijan_area`) | `mediterranean` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Qarah Ẕīā od Dīn (`qarahziaoddin`) | Ḫōy (`khoy_province`) | Āzarbāijān (`azerbaijan_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Mahābād (`mahabad`) | Orūmīyeh (`urmia_province`) | Āzarbāijān (`azerbaijan_area`) | `continental` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Mūrt (`murt`) | Bannajbur (`bannajbur_province`) | Baluchistan (`baluchistan_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Paroom (`paroom`) | Bannajbur (`bannajbur_province`) | Baluchistan (`baluchistan_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Hinglaj (`hinglaj`) | Bela (`bela_province`) | Baluchistan (`baluchistan_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Wāshuk (`washuk`) | Kharan (`kharan_province`) | Baluchistan (`baluchistan_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Bint (`bent`) | Al Tiz (`tiz_province`) | Baluchistan (`baluchistan_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Eqlīd (`eqlid`) | Abarkūh (`abarkuh_province`) | Fârs (`fars_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Marvast (`marvast`) | Abarkūh (`abarkuh_province`) | Fârs (`fars_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Gamrūn (`gamrun`) | Gamrūn (`gamrun_province`) | Fârs (`fars_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Beyzā (`beyza`) | Istakhr (`istakhr_province`) | Fârs (`fars_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Jahrūm (`jahrom`) | Jahrūm (`jahrom_province`) | Fârs (`fars_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Širâz (`shiraz`) | Širâz (`shiraz_province`) | Fârs (`fars_area`) | `cold_semi_arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Ahel (`ahel`) | Sīraf (`siraf_province`) | Fârs (`fars_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Karaj Abi Dulaf (`karaj_abi_dulaf`) | Hamedān (`hamadan_province`) | Erāq-e Ajam (`iraq_ajam_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Qorveh-e Darjazīn (`qorveh_darjazin`) | Hamedān (`hamadan_province`) | Erāq-e Ajam (`iraq_ajam_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Abhar (`abhar`) | Qazvīn (`qazvin_province`) | Erāq-e Ajam (`iraq_ajam_area`) | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Savājbolāgh (`savojbolagh`) | Qazvīn (`qazvin_province`) | Erāq-e Ajam (`iraq_ajam_area`) | `mediterranean` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Rāmsheh (`ramsheh`) | Qumisha (`qumisha_province`) | Erāq-e Ajam (`iraq_ajam_area`) | `cold_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Narmāshīr (`narmashir`) | Bam (`bam_province`) | Kermân  (`kerman_area`) | `hot_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Shāhābād (`shahabad_kerman`) | Kahnūj (`kahnuj_province`) | Kermân  (`kerman_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Kermân (`kerman`) | Kermân (`kerman_province`) | Kermân  (`kerman_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Manūjān (`manujan`) | Mīnāb (`minab_province`) | Kermân  (`kerman_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Bāghīn (`baghin`) | Rafsanjān (`rafsanjan_province`) | Kermân  (`kerman_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Masjed-e Soleymān (`masjed_soleyman`) | Dezfūl (`dezful_province`) | Xūzestān and Luristān (`khuzestan_area`) | `mediterranean` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Quban (`quban`) | Rāmhormoz (`ramhormoz_province`) | Xūzestān and Luristān (`khuzestan_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `datepalm` |  |
| Nahāvand (`nahavand`) | Nahāvand (`nahavand_province`) | Kordestān (`kordestan_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Astarābād (`astarabad`) | Gorgān (`gorgan_province`) | Mâzandarân (`mazandaran_area`) | `cold_arid` | `forest` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Mazhan (`mazhan`) | Bīrjand (`birjand_province`) | Kuhistān (`quhestan_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Ābīz (`abiz`) | Qaen (`qaen_province`) | Kuhistān (`quhestan_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Bost (`bost`) | Bost (`bost_province`) | Sistān (`sistan_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Lāsh-e Juwayn (`lash_joveyn`) | Farah (`farah_province`) | Sistān (`sistan_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Ġaznī (`ghazni`) | Ġaznī (`ghazni_province`) | Sistān (`sistan_area`) | `cold_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Kābul (`kabul`) | Kābul (`kabul_province`) | Sistān (`sistan_area`) | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Kandahār (`kandahar`) | Kandahār (`kandahar_province`) | Sistān (`sistan_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |
| Shūsef (`shusef`) | Zābol (`zabol_province`) | Sistān (`sistan_area`) | `cold_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Zābol (`zabol`) | Zābol (`zabol_province`) | Sistān (`sistan_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `mediterranean_orchard` |  |

### Polynesia (`polynesia_region`) ? 17 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Uvea Atoll (`uvea_atoll`) | Futuna (`futuna_province`) | Futuna (`futuna_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` |  |  |
| Kohala (`kohala`) | Hawai'i (`hawaii_province`) | Hawaii (`hawaii_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Kaua'i (`kaua_i`) | Maui (`maui_province`) | Hawaii (`hawaii_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| Aratika Atoll (`aratika_atoll`) | Fakarava (`fakarava_province`) | Palliser (`palliser_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Toau Atoll (`toau_atoll`) | Fakarava (`fakarava_province`) | Palliser (`palliser_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Tikehau Atoll (`tikehau_atoll`) | Rangiroa (`rangiroa_province`) | Palliser (`palliser_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Motutunga Atoll (`motutunga_atoll`) | Nganaa-Nui (`nganaa_nui_province`) | Raeffsky (`raeffsky_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Nganaa-Nui Atoll (`nganaa_nui_atoll`) | Nganaa-Nui (`nganaa_nui_province`) | Raeffsky (`raeffsky_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Raroia Atoll (`raroia_atoll`) | Raeffsky (`raeffsky_province`) | Raeffsky (`raeffsky_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Taenga Atoll (`taenga_atoll`) | Raeffsky (`raeffsky_province`) | Raeffsky (`raeffsky_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Savaii (`savaii`) | Samoa (`samoa_province`) | Samoa (`samoa_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` |  |  |
| Nukunonu Atoll (`nukunonu_atoll`) | Tokelau (`tokelau_province`) | Tokelau (`tokelau_area`) | `tropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Haapai (`haapai`) | Haapai (`haapai_province`) | Tonga (`tonga_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Vauvau (`vauvau`) | Vauvau (`vauvau_province`) | Tonga (`tonga_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` |  |  |
| Manua'e Atoll (`manuae_atoll`) | Raro Matai Ma (`raro_matai_ma_province`) | Totaiete Ma (`totaiete_ma_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Manihi Atoll (`manihi_atoll`) | King George (`king_george_province`) | Tuamotu (`tuamotu_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Acteon (`acteon`) | Tuamotu (`tuamotu_province`) | Tuamotu (`tuamotu_area`) | `tropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |

### Pontic Steppe (`steppes_region`) ? 5 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ikryanoye (`ikryanoye`) | Zamyany (`zamyany_province`) | Astrakhan (`astrakhan_area`) | `cold_arid` | `grasslands` | `fish` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Vosporo (`vosporo`) | Cafa (`cafa_province`) | Crimea (`crimea_area`) | `cold_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Lusta (`lusta`) | Gothia (`gothia_province`) | Crimea (`crimea_area`) | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Ryn (`ryn`) | Ryn (`ryn_province`) | Lower Yaik (`lower_yik_area`) | `cold_arid` | `sparse` | `camels` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Argamakli Sarai (`argamakli_sarai`) | Boh (`boh_province`) | Yedisan (`yedisan_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `livestock` |  |

### Russia (`russian_region`) ? 5 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Skopin (`skopin`) | Pronsk (`pronsk_province`) | Ryazan (`ryazan_area`) | `continental` | `woods` | `livestock` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Shilovo (`shilovo`) | Ryazan (`ryazan_province`) | Ryazan (`ryazan_area`) | `continental` | `woods` | `livestock` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Khvorostyanka (`khvorostyanka`) | Samara (`samara_province`) | Samara (`samara_area`) | `continental` | `grasslands` | `livestock` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Izyaslavl (`izyaslavl`) | Roslavl (`roslavl_province`) | Smolensk (`smolensk_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Izdeshkovo (`izdeshkovo`) | Vyazma (`vyazma_province`) | Smolensk (`smolensk_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |

### Ruthenia (`ruthenia_region`) ? 9 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kalinkavichy (`kalinkavichy`) | Mazyr (`mazyr_province`) | Black Ruthenia (`black_ruthenia_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Włodawa (`wlodawa`) | Bresta (`bresta_province`) | Polesia (`polesia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Davyd-Haradok (`davyd_haradok`) | Turov (`turov_province`) | Polesia (`polesia_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Przemyśl (`przemysl`) | Nadsania (`przemysl_province`) | Red Ruthenia (`red_ruthenia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `zdvizhen` | Kyiv (`kyiv_province`) | Right Bank Ukraine (`right_bank_ukraine_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| `ropsk` | Starodub Siverskyi (`starodub_siverskyi_province`) | Severia (`severia_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Krasnystaw (`krasnystaw`) | Western Volhynia (`chelm_province`) | Volhynia (`volhynia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Peremyl (`peremyl`) | Lutsk (`lutsk_province`) | Volhynia (`volhynia_area`) | `continental` | `forest` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Usvyaty (`usvyaty`) | Vitebsk (`vitebsk_province`) | White Ruthenia (`white_ruthenia_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |

### Sahel (`sahel_region`) ? 4 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Yo (`yo`) | Bornu (`bornu_province`) | Bornu (`bornu_area`) | `arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Dia (`dia`) | Macina (`macina_province`) | Timbuktu (`timbuktu_area`) | `hot_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Korientzé (`korientze`) | Safaré (`safare_province`) | Timbuktu (`timbuktu_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `tamarind` |  |
| Sanzana (`sanzana`) | Gwiriko (`gwiriko_province`) | West Mossi (`west_mossi_area`) | `tropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |

### Scandinavia (`scandinavian_region`) ? 3 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Grindsted (`grindsted`) | Østjylland (`eastern_jutland_province`) | Danmark (`denmark_area`) | `continental` | `grasslands` | `sand` | `fruit` | ? | `fruit` | `millet` |  |
| Sevede (`sevede`) | Östra Småland (`ostra_smaland_province`) | Götaland (`gotaland_area`) | `continental` | `woods` | `lumber` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Ullensvang (`ullensvang`) | Bergenhus (`bergenhus_province`) | Syd-Norge (`syd_norge_area`) | `subpolar` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |

### Somalia (`somalia_region`) ? 5 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dire Dawa (`dire_dawa`) | Adal (`adal_province`) | Inner Somalia (`inner_somalia_area`) | `hot_semi_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `livestock` |  |
| Haylan (`haylan`) | Ciid (`ciid_province`) | Northern Somalia (`northern_somalia_area`) | `arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `wheat` |  |
| Mareeg (`mareeg`) | Ajan (`ajan_province`) | Southern Somalia (`southern_somalia_area`) | `hot_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Jilib (`jilib`) | Jubaland (`jubaland_province`) | Southern Somalia (`southern_somalia_area`) | `hot_semi_arid` | `woods` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Galkayo (`galkayo`) | Mudugh (`mudugh_province`) | Southern Somalia (`southern_somalia_area`) | `arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |

### South China (`south_china_region`) ? 10 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `duanxi` | `deqing_province` | `guangdong_area` | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| `zhengcheng` | `panyu_province` | `guangdong_area` | `subtropical` | `forest` | `rice` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| `yangshuo` | `luorong_province` | `guangxi_area` | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| `dingnan_anshun` | `anshun_province` | `guizhou_area` | `subtropical` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `longli` | `guizhou_province` | `guizhou_area` | `subtropical` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `lehui` | `qiongzhou_province` | `haibei_hainan_area` | `tropical` | `jungle` | `rice` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| `baise` | `tianzhou_province` | `liangjiang_area` | `subtropical` | `jungle` | `lumber` | `fruit` | ? | `fruit` | `mango` |  |
| Yot Ou (`yot_ou`) | `cheli_province` | `yunnan_area` | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `asia_tropical_orchard` |  |
| `shizong` | `guanxi_province` | `yunnan_area` | `continental` | `woods` | `legumes` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `xisha` | `linan_province` | `yunnan_area` | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |

### Southern Africa (`southern_africa_region`) ? 10 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Agulhas (`agulhas`) | Chainouqua (`chainouqua_province`) | Goringhaikona (`goringhaikona_area`) | `cold_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Chariguriqua (`chariguriqua`) | Cochoqua (`cochoqua_province`) | Goringhaikona (`goringhaikona_area`) | `cold_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Cochoqua (`cochoqua`) | Cochoqua (`cochoqua_province`) | Goringhaikona (`goringhaikona_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Damasonqua (`damasonqua`) | Gonaqua (`gonaqua_province`) | Goringhaikona (`goringhaikona_area`) | `cold_arid` | `woods` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Goringhaikona (`goringhaikona`) | Goringhaikona (`goringhaikona_province`) | Goringhaikona (`goringhaikona_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Paarl (`paarl`) | Goringhaikona (`goringhaikona_province`) | Goringhaikona (`goringhaikona_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Gydo (`gydo`) | Ubiqua (`ubiqua_province`) | Goringhaikona (`goringhaikona_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Kaditshwene (`kaditshwene`) | Em Dinaneni (`em_dinaneni_province`) | Tzaneen (`tzaneen_area`) | `arid` | `woods` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Umhlanga (`umhlanga`) | Umhlanga (`umhlanga_province`) | Umgungundlovu (`umgungundlovu_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |
| Umngazi (`umngazi`) | Umngazi (`umngazi_province`) | Umgungundlovu (`umgungundlovu_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `africa_orchard` |  |

### Southern Germany (`south_german_region`) ? 18 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ferrette (`ferrette`) | Upper Alsace (`upper_alsace_province`) | Alsace (`alsace_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Mulhouse (`mulhouse`) | Upper Alsace (`upper_alsace_province`) | Alsace (`alsace_area`) | `oceanic` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Amstetten (`amstetten`) | Ober dem Wienerwald (`ober_dem_wienerwald_province`) | Lower Austria (`austria_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Mistelbach (`mistelbach`) | Unter dem Manhartsberg (`unter_dem_manhartsberg_province`) | Lower Austria (`austria_area`) | `continental` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Passau (`passau`) | Bavarian Forest (`bayerischer_wald_province`) | Bavaria (`bavaria_area`) | `continental` | `woods` | `fur` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Griesbach (`griesbach`) | Gäuboden (`gauboden_province`) | Bavaria (`bavaria_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Erding (`erding`) | Münchener Schotterebene (`munchner_schotterebene_province`) | Bavaria (`bavaria_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Wolhusen (`wolhusen`) | Aargau (`aargau_province`) | Switzerland (`central_switzerland_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Schesslitz (`schesslitz`) | Franconian Schweiz (`frankische_schweiz_province`) | Franconia (`franconia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Karlstadt (`karlstadt`) | Main Franconia (`main_franconia_province`) | Franconia (`franconia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Kitzingen (`kitzingen`) | Main Franconia (`main_franconia_province`) | Franconia (`franconia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| Backnang (`backnang`) | Tauber Franconia (`tauberfranken_province`) | Franconia (`franconia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Ptuj (`ptuj`) | Lower Styria (`lower_styria_province`) | Styria (`styria_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Horb (`horb`) | Neckar Basin (`neckar_province`) | Swabia (`swabia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Ravensburg (`ravensburg`) | Western Upper Swabia (`western_upper_swabia_province`) | Swabia (`swabia_area`) | `continental` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Heilbronn (`heilbronn`) | Kraichgau (`kraichgau_province`) | Upper Rhine (`upper_rhine_area`) | `oceanic` | `farmland` | `wine` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Germersheim (`germersheim`) | Palatinate (`palatinate_province`) | Upper Rhine (`upper_rhine_area`) | `oceanic` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Offenburg (`offenburg`) | Upper Rhine Graben (`rhine_valley_province`) | Upper Rhine (`upper_rhine_area`) | `oceanic` | `woods` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |

### Swahili Coast (`swahili_coast_region`) ? 6 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Moma (`moma`) | Liganha (`liganha_province`) | Mozambique (`mozambique_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Nacala (`nacala`) | Lower Lurio (`lower_lurio_province`) | Ruvuma-Lurio (`ruvuma_lurio_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
| Ibo (`ibo`) | Messalo (`messalo_province`) | Ruvuma-Lurio (`ruvuma_lurio_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Somana (`somana`) | Messalo (`messalo_province`) | Ruvuma-Lurio (`ruvuma_lurio_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `tamarind` |  |
| Mzizima (`dar_es_salaam`) | Zanzibar (`zanzibar_province`) | Wami (`wami_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Zanzibar (`zanzibar`) | Zanzibar (`zanzibar_province`) | Wami (`wami_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |

### West China (`west_china_region`) ? 2 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anyue` | `suining_province` | `chuanxi_area` | `subtropical` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| `qingjian` | `suide_province` | `hexi_area` | `cold_semi_arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |

### West Coast (`west_coast_region`) ? 5 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| River Nomlaki (`river_nomlaki`) | Nomlaki (`nomlaki_province`) | Upper California (`california_area`) | `mediterranean` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Suisin (`suisin`) | Nomlaki (`nomlaki_province`) | Upper California (`california_area`) | `oceanic` | `grasslands` | `clay` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Chawchila (`chawchila`) | Northern Valley Yokuts (`northern_yokut_province`) | Upper California (`california_area`) | `cold_arid` | `grasslands` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Ukomno Om (`ukomno_om`) | Pomo (`pomo_province`) | Upper California (`california_area`) | `oceanic` | `forest` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |
| Umatilla (`umatilla`) | Sahaptin (`sahaptin_province`) | Cascadia (`cascadia_area`) | `cold_semi_arid` | `woods` | `fruit` | `fruit` | ? | `fruit` | `america_temperate_orchard` |  |

### Western India (`western_india_region`) ? 4 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Kurki (`kurki`) | Marwar (`marwar`) | Rajputana (`rajputana_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Muhammad Tur (`muhammad_tur`) | Lower Sindh (`lower_sindh_province`) | Sindh (`sindh_area`) | `arid` | `sparse` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Naserpur (`naserpur`) | Lower Sindh (`lower_sindh_province`) | Sindh (`sindh_area`) | `arid` | `farmland` | `fruit` | `fruit` | ? | `fruit` | `mango` |  |
| Sukkur (`sukkur`) | Upper Sindh (`upper_sindh_province`) | Sindh (`sindh_area`) | `arid` | `farmland` | `cotton` | `fruit` | ? | `fruit` | `datepalm` |  |

### Xinjiang (`xinjiang_region`) ? 4 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `hami` | `hami_province` | Dzungaria (`dzungaria_area`) | `cold_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `eurasia_temperate_orchard` |  |
| Turpan (`turpan`) | Turpan (`turpan_province`) | Dzungaria (`dzungaria_area`) | `cold_semi_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |
| Maralbexi (`maralbexi`) | Kashgar (`kashgar_province`) | Tarim (`tarim_area`) | `cold_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `grapes` |  |
| `dashahai` | Lop Nur (`lop_nur_province`) | Tarim (`tarim_area`) | `cold_arid` | `desert` | `fruit` | `fruit` | ? | `fruit` | `eurasia_stonefruit_orchard` |  |

### Zimbabwe (`zimbabwe_region`) ? 3 locations

| Location | Province | Area | Climate | Vegetation | Vanilla RGO | Global Historical RGO | Just Goods startup | Effective start | Proposed RGO | Review notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chibuene (`chibuene`) | Inhambane (`inhambane_province`) | Limpopo (`limpopo_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `coconut` |  |
| Chikwanda (`chikwanda`) | Pungwe (`pungwe_province`) | Save (`save_area`) | `subtropical` | `forest` | `fruit` | `fruit` | ? | `fruit` | `citrus_orchard` |  |
| Chiluane (`chiluane`) | Pungwe (`pungwe_province`) | Save (`save_area`) | `tropical` | `jungle` | `fruit` | `fruit` | ? | `fruit` | `banana` |  |
