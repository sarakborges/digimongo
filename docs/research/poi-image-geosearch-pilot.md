# Access Point image geosearch pilot

## Purpose

Measure whether geotagged images on Wikimedia Commons can safely improve Access Point image coverage when OSM and Wikidata do not identify an image directly.

The pilot is read-only. It writes a review report under \`.cache/poi-images/\` and never changes \`pois.geojson\` or \`dungeons.geojson\`.

## Run

\`\`\`bash
npm run pilot:poi-images:commons
npm run pilot:poi-images:commons -- --limit 30 --radius 100
npm run pilot:poi-images:commons -- --limit 20 --offset 20 --radius 100
npm run pilot:poi-images:commons -- --refresh
\`\`\`

The default run samples 20 Access Points without an image, distributed across Access Point categories, and searches Commons within 100 meters. Use \`--offset\` to continue through the same deterministic stratified sample. Geosearch results and their image metadata are cached for 30 days. Use \`--refresh\` to bypass the cache.

The report is written to:

\`.cache/poi-images/commons-geosearch-pilot.json\`

## Matching evidence

Geosearch is a candidate-discovery mechanism, not proof that an image depicts an Access Point. The evaluator combines independent evidence:

- Access Point names and OSM aliases: \`official_name\`, \`alt_name\`, \`short_name\`, \`old_name\`, \`loc_name\`, \`brand\`, \`operator\`, \`network\`, and localized name tags.
- Commons metadata: file title, image description, object name, and Commons categories.
- Address: street and house number. A house number is only considered when it appears immediately next to the street name in the image metadata; dates and photo sequence numbers elsewhere in the title do not count as address evidence.
- Category: OSM Access Point category compared with descriptive terms in the Commons metadata and categories.

### Classification

- \`likely-match\`: a complete multi-word name/alias appears in image metadata within 100 meters; or at least two distinctive name tokens match within 50 meters; or the exact street and house number match within 35 meters (within 60 meters when category evidence also matches). A one-word name is not enough by itself: it also needs category evidence and a distance of 25 meters or less.
- \`manual-review\`: partial name evidence, a one-word match without category corroboration, or street-level evidence without an explicit matching house number.
- \`address-mismatch\`: the same street is identified and a different house number is explicitly written next to the street name.
- \`no-name-match\`: the file is nearby, but its metadata does not identify the Access Point.

A \`likely-match\` is still a review candidate. The pilot never assigns a photo automatically.

## Updated pilot results

A deterministic stratified sample of 80 Access Points without existing images was checked against the complete Porto Alegre snapshot (5,728 Access Points, generated 2026-12-05), with a 100-meter search radius.

| Result                                        | Access Points |
| --------------------------------------------- | ------------: |
| At least one nearby geotagged image candidate | 43            |
| No nearby candidates                          | 37            |
| Access Points with a likely match             | 2             |
| Access Points requiring manual review         | 7             |
| Explicit address mismatches                   | 0             |
| Request errors                                | 0             |

The two likely matches were:

- **Usina do Gasômetro** — the file title and description identify the landmark; the nearest candidates were 6.7 meters away.
- **Pórtico da Tristeza** — the image description identifies the portico; the candidate was 18.5 meters away.

The review-only group included cases where a nearby image shared a brand or place-name token but did not clearly depict the specific Access Point, and cases where the file identified a broader building or neighboring location rather than the business itself.

The address rule was tightened after the pilot exposed a false mismatch: dates and image sequence numbers had been mistaken for house numbers. The corrected rule only accepts a number written next to the matching street name. Single-token name matches were also downgraded unless the image category independently supports the Access Point category.

The results show that proximity finds many nearby images, but strong identification remains uncommon. The sample is not a city-wide coverage estimate. Do not promote these candidates to production without a separate approval/review step and complete image attribution and license metadata.

## API

The pilot uses the Wikimedia Commons MediaWiki Action API:

- GeoData \`list=geosearch\` with namespace 6 to find geotagged files.
- \`prop=imageinfo|categories\` with \`extmetadata\` to retrieve thumbnails, descriptions, object names, authors, credits, license information, and Commons categories.

References:

- https://commons.wikimedia.org/wiki/Commons:Search_by_location
- https://www.mediawiki.org/wiki/Extension:GeoData
- https://www.mediawiki.org/wiki/API:Imageinfo
