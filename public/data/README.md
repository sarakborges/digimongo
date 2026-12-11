# Worldwide POI dataset

The map consumes `/data/pois.geojson` locally. It does not query an OSM service at runtime.

## Source and coverage

- Source: OpenStreetMap contributors, distributed through Geofabrik regional extracts.
- Catalogue: https://download.geofabrik.de/index-v1-nogeom.json
- Coverage: every leaf extract with a PBF download URL in the Geofabrik catalogue. Regions with subregions are represented by their leaf extracts to avoid downloading parent extracts and duplicating their coverage.
- License: Open Database License (ODbL).
- Attribution: © OpenStreetMap contributors — https://www.openstreetmap.org/copyright

Geofabrik's catalogue is a worldwide regional extract catalogue, not a guarantee that every city has its own extract. Where no city/state extract exists, its containing country or larger available region is imported.

## Generation and database synchronization

The Geofabrik importer now lives in the `digimongo-backend` repository. Run
`npm run db:sync:access-points` there to download regional PBF extracts, build
the local cache and import Access Points into PostgreSQL. The frontend no longer
contains an Access Point import script. The checked-in `pois.geojson` remains as
a local fallback snapshot for offline map rendering.

## Dungeon distribution

The dungeon dataset is generated locally from `pois.geojson` and written to
`dungeons.geojson`. Run `npm run generate:dungeons` after importing or updating POIs.
The command does not call external services and does not modify the source POI
dataset.

The generator uses S2 level 17 to select one stable representative POI per
cell, then groups those representatives into S2 level 14 cells. Each level 14
cell receives zero, one, two or three dungeons at the adopted thresholds of 2, 6
and 20 eligible POIs. Dungeon anchors retain the selected POI's original
coordinates. Selection uses a deterministic hash of the cell and POI IDs, so
the same dataset produces the same assignments regardless of feature order.

The full POI catalogue remains unchanged. The level 17 representative rule is
used only for dungeon eligibility and does not hide or remove other POIs from the
map.

The checked-in Porto Alegre snapshot currently contains 5,728 valid POIs and
produces 753 dungeons across 770 eligible L14 cells, of which 511 contain at
least one dungeon. The source metadata flags the amenity category as incomplete
because the previous import reached a 2,000-result provider cap. These counts
are provisional, not a complete city-wide total. Re-run the current
Geofabrik-based POI importer and regenerate the dungeon dataset after refreshing
or expanding POI coverage.
