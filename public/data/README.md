# Worldwide POI dataset

The map consumes `/data/pois.geojson` locally. It does not query an OSM service at runtime.

## Source and coverage

- Source: OpenStreetMap contributors, distributed through Geofabrik regional extracts.
- Catalogue: https://download.geofabrik.de/index-v1-nogeom.json
- Coverage: every leaf extract with a PBF download URL in the Geofabrik catalogue. Regions with subregions are represented by their leaf extracts to avoid downloading parent extracts and duplicating their coverage.
- License: Open Database License (ODbL).
- Attribution: Â© OpenStreetMap contributors â€” https://www.openstreetmap.org/copyright

Geofabrik's catalogue is a worldwide regional extract catalogue, not a guarantee that every city has its own extract. Where no city/state extract exists, its containing country or larger available region is imported.

## Requirements

- Node.js 20 or newer.
- Project dependencies installed with `npm install`.

PBF processing is handled by `@tilemaker-rs/node`, installed locally with the project. No Anaconda, Python, WSL, or globally installed Osmium Tool is required. The package provides prebuilt binaries for supported Windows, Linux, and macOS platforms.

## Commands

```bash
# Import every pending worldwide region, in sequence
npm run import:pois

# Enrich POIs with Wikidata/Wikimedia Commons images and attribution
npm run enrich:poi-images

# Generate the dungeon distribution from the enriched POI dataset
npm run generate:dungeons

# List availab¶»§q«^