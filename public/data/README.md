# Worldwide POI dataset

The map consumes `/data/pois.geojson` locally. It does not query an OSM service at runtime.

## Source and coverage

- Source: OpenStreetMap contributors, distributed through Geofabrik regional extracts.
- Catalogue: https://download.geofabrik.de/index-v1-nogeom.json
- Coverage: every leaf extract with a PBF download URL in the Geofabrik catalogue. Regions with subregions are represented by their leaf extracts to avoid downloading parent extracts and duplicating their coverage.
- License: Open Database License (ODbL).
- Attribution: © OpenStreetMap contributors — https://www.openstreetmap.org/copyright

Geofabrik's catalogue is a worldwide regional extract catalogue, not a guarantee that every city has its own extract. Where no city/state extract exists, its containing country or larger available region is imported.

## Requirements

- Node.js 20 or newer.
- Project dependencies installed with `npm install`.

PBF processing is handled by `@tilemaker-rs/node`, installed locally with the project. No Anaconda, Python, WSL, or globally installed Osmium Tool is required. The package provides prebuilt binaries for supported Windows, Linux, and macOS platforms.

## Commands

```bash
# Import every pending worldwide region, in sequence
npm run import:pois

# Generate the dungeon distribution from the completed POI dataset
npm run generate:dungeons

# List available regions
npm run import:pois:list

# Process only one batch of regions, then stop
npm run import:pois -- --max-regions 1

# Process a region and all its descendant extracts
npm run import:pois -- --region south-america

# Refresh the Geofabrik catalogue
npm run import:pois -- --refresh-index
```

## Progress and deduplication

The importer stores its catalogue, progress and per-region results under `.cache/pois-import/`.

- Completed region IDs are persisted in `state.json` and removed from the pending queue.
- A region is marked complete only after its extracted GeoJSON has been written.
- Interrupted PBF downloads are resumed when the server supports HTTP Range requests.
- A failed region remains pending; rerunning the command continues with it instead of restarting completed regions.
- OSM object IDs (`node/id`, `way/id`, `relation/id`) are the global deduplication key. Overlapping objects at regional boundaries are written once to the consolidated GeoJSON.
- Temporary PBF files are deleted after a region is processed. The compact per-region GeoJSON files remain in the cache so the consolidated file can be rebuilt without downloading the PBFs again.

The importer rebuilds `public/data/pois.geojson` after each execution/batch, using the cached regional files. Imported points start as available; gameplay cooldown state remains separate from this source dataset.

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
