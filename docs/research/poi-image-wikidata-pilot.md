# POI image metadata audit: Wikidata and Wikipedia

## Purpose

Measure how much image coverage can be recovered from Wikidata and Wikipedia references already stored in the OpenStreetMap tags for the Porto Alegre POI dataset.

This is a read-only audit. It writes a report under .cache/poi-images/ and does not modify pois.geojson or dungeons.geojson.

## Run

Run npm run pilot:poi-images:wikidata to use the defaults.
Run npm run pilot:poi-images:wikidata -- --refresh to bypass the 30-day API cache.
Run npm run pilot:poi-images:wikidata -- --input public/data/pois.geojson --output .cache/poi-images/custom-audit.json to override paths.

The default report is written to .cache/poi-images/wikidata-audit.json. The audit reads wikidata and wikipedia from each POI's nested OSM properties.tags.

## Sources and matching

- Wikidata entity data: labels, descriptions, sitelinks, image (P18), and Wikimedia Commons category (P373).
- Wikipedia article data: lead image (pageimages) and the article's Wikidata item (pageprops.wikibase_item).
- Wikimedia Commons: image URL, thumbnail, description page, license short name, license URL, artist, and credit for P18 files and sampled category files.

For each P373 category, the pilot retrieves up to eight files. This is a small sample, not a complete inventory of the category.

The report groups image candidates under the POI that references the Wikidata item or Wikipedia article. It does not infer a POI relationship from geographic proximity.

##¶»§q«^