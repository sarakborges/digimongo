# POI image geosearch pilot

## Purpose

Measure whether geotagged images on Wikimedia Commons can safely improve POI image coverage when OSM and Wikidata do not identify an image directly.

The pilot is deliberately read-only. It writes a review report under `.cache/poi-images/` and never changes `pois.geojson` or `dungeons.geojson`.

## Run

```bash
npm run pilot:poi-images:commons
npm run pilot:poi-images:commons -- --limit 30 --radius 100
npm run pilot:poi-images:commons -- --refresh
```

The default run samples 20 POIs without an image, distributed across POI categories, and searches Commons within 100 meters. Geosearch results are cached for 30 days. Use `--refresh` to bypass the cache.

The report is written to:

`.cache/poi-images/commons-geosearch-pilot.json`

## Matching policy

Geosearch is a candidate-discovery mechanism, not proof that an image depicts a POI.

- `likely-match`: distinctive POI-name terms occur in the file title or image metadata and the file is within 50 meters. This is still a review candidate, not an automatic assignment.
- `manual-review`: there is partial name evidence, but the distance or name match is not strong enough.
- `address-mismatch`: the image identifies the same street but explicitly names a different house number.
- `no-name-match`: proximity exists without a distinctive POI-name match.

The script retrieves image metadata for only the five closest results per POI to limit API load. The report includes image URLs, Commons source pages, authors/credits and license metadata when available.

No result is ever written into the production GeoJSON by this pilot. Any future integration must require review or stricter evidence than geographic proximity alone, and must preserve the attribution and license fields already used by the image-enrichment flow.

## Initial live observations

A small exploratory check against the current Porto Alegre snapshot demonstrated why the distance gate matters:

- `@bodegon.poa` (OSM `node/11575155250`, Travessa dos Venezianos, 44): Commons returned nearby geotagged building photographs at approximately 9–10 meters, but the file titles identified different street numbers (19–37). These are address mismatches, not verified photos of the restaurant.
- `01 Poliesportiva` (OSM `way/1103586218`): no geotagged files were returned within 100 meters. At 250 meters, the closest results were Parque Marinha do Brasil photographs roughly 176 meters away; they do not identify the sports court.

These observations are examples, not a coverage estimate. The 20-POI report is needed before deciding whether geosearch should become a production enrichment source.

## API

The pilot uses the Wikimedia Commons MediaWiki Action API:

- GeoData `list=geosearch` with namespace 6 to find geotagged files.
- `prop=imageinfo` with `extmetadata` to retrieve thumbnails, descriptions, authors, credits and license information.

References:

- https://commons.wikimedia.org/wiki/Commons:Search_by_location
- https://www.mediawiki.org/wiki/Extension:GeoData
- https://www.mediawiki.org/wiki/API:Imageinfo
