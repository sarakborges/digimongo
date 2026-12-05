# Porto Alegre POI dataset

The map loads this static GeoJSON file locally. The game does not query Overpass or any other POI service at runtime.

- Source: OpenStreetMap contributors
- Area: Porto Alegre, Rio Grande do Sul, Brazil (OSM relation 242397)
- License: Open Database License (ODbL)
- Attribution: © OpenStreetMap contributors — https://www.openstreetmap.org/copyright
- Refresh command: `npm run import:pokestops`

The committed snapshot contains 5,728 named POIs from amenity, tourism, historic, leisure, man_made, public_transport, natural, sport, railway and shop tags. The amenity extraction reached the source provider's 2,000-result response cap, so that category is incomplete in this snapshot. The importer uses spatial tiles to retrieve the full named-POI set directly from Overpass when run in a network-enabled development environment.

Availability is initialized to true for imported points; gameplay cooldown state is stored separately from this source dataset.
