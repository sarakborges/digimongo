# POI image geosearch pilot

## Purpose

Measure whether geotagged images on Wikimedia Commons can safely improve POI image coverage when OSM and Wikidata do not identify an image directly.

The pilot is read-only. It writes a review report under `.cache/poi-images/` and never changes `pois.geojson` or `dungeons.geojson`.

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
- `address-mismatch`: the image mentions the same street but explicitly names a different house number.
- `no-name-match`: proximity exists without a distinctive POI-name match.

The script retrieves image metadata for only the five closest results per POI to limit API load. The report includes image URLs, Commons source pages, authors/credits and license metadata when available.

No result is ever written into the production GeoJSON by this pilot. Any future integration must require review or stronger evidence than geographic proximity alone, and must preserve the attribution and license fields for each image.

## Initial pilot results

A live sample of 20 POIs without an existing image was run against the complete Porto Alegre snapshot (5,728 POIs, generated 2026-12-05), with a 100-meter search radius.

| Result                                        | POIs |
| --------------------------------------------- | ---: |
| At least one nearby geotagged image candidate |   11 |
| No nearby candidates                          |    9 |
| POIs with a likely name match                 |    1 |
| POIs with candidates requiring manual review  |    1 |
| POIs with an explicit address mismatch        |    1 |
| Request errors                                |    0 |

The one strong name match was Usina do Gasômetro: Commons returned files whose titles and descriptions identify the landmark, at approximately 6.7 meters. A second candidate for the same POI only partially matched the name and was kept for manual review. Another POI, Rainha das Noivas, received nearby photos whose metadata identified a different address; these were rejected as mismatches.

The result shows that geosearch can discover useful candidates, but most nearby files do not identify the POI itself. The pilot is not a coverage expansion yet and must not automatically assign images. Next, evaluate a larger stratified sample and refine matching for address-based POIs and landmarks before considering production integration.

## API

The pilot uses the Wikimedia Commons MediaWiki Action API:

- GeoData `list=geosearch` with namespace 6 to find geotagged files.
- `prop=imageinfo` with `extmetadata` to retrieve thumbnails, descriptions, authors, credits and license information.

References:

- https://commons.wikimedia.org/wiki/Commons:Search_by_location
- https://www.mediawiki.org/wiki/Extension:GeoData
- https://www.mediawiki.org/wiki/API:Imageinfo
