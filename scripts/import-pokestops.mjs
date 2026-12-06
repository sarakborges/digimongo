import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const OVERPASS_URL =
  process.env.OVERPASS_URL ?? 'https://overpass-api.de/api/interpreter'
const AREA_ID = 3600242397
const BOUNDS = {
  south: -30.2694499,
  north: -29.9324744,
  west: -51.3034404,
  east: -51.0188522
}
const TILE_ROWS = 5
const TILE_COLUMNS = 5
const REQUEST_DELAY_MS = 1200
const MAX_REQUEST_ATTEMPTS = 7
const MAX_BACKOFF_MS = 120_000
const OUTPUT_PATH = resolve('public/data/pokestops.geojson')
const CATEGORY_KEYS = [
  'amenity',
  'tourism',
  'historic',
  'leisure',
  'man_made',
  'public_transport',
  'natural',
  'sport',
  'railway',
  'shop',
  'healthcare',
  'office',
  'craft',
  'emergency',
  'education',
  'club',
  'government',
  'military',
  'waterway',
  'aeroway'
]
const sleep = (milliseconds) =>
  new Promise((resolvePromise) => setTimeout(resolvePromise, milliseconds))

async function fetchTile(south, west, north, east) {
  const categoryPattern = CATEGORY_KEYS.join('|')
  const query = `[out:json][timeout:90];
area(${AREA_ID})->.city;
nwr["name"][~"^(${categoryPattern})$"~"."](area.city)(${south},${west},${north},${east});
out center tags;`

  for (let attempt = 1; attempt <= MAX_REQUEST_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(OVERPASS_URL, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          'User-Agent':
            'Digimongo-POI-Importer/1.0 (+https://github.com/sarakborges/digimongo)'
        },
        body: new URLSearchParams({ data: query })
      })

      if (!response.ok) {
        const details = (await response.text()).slice(0, 300)
        const error = new Error(
          `Overpass returned HTTP ${response.status}${details ? `: ${details}` : ''}`
        )
        error.status = response.status
        error.retryAfter = response.headers.get('retry-after')
        throw error
      }

      const result = await response.json()
      return {
        elements: result.elements ?? [],
        timestamp: result.osm3s?.timestamp_osm_base ?? null
      }
    } catch (error) {
      if (error.status === 406) {
        error.message +=
          '\nOverpass recusou a identificação do cliente. O script já envia um User-Agent próprio; não continue repetindo a execução.'
        throw error
      }

      const retryableStatus = [429, 502, 503, 504].includes(error.status)
      const hasAttemptsLeft = attempt < MAX_REQUEST_ATTEMPTS

      if (!hasAttemptsLeft || (error.status && !retryableStatus)) {
        throw error
      }

      const retryAfterSeconds = Number(error.retryAfter)
      const retryAfterMs = Number.isFinite(retryAfterSeconds)
        ? retryAfterSeconds * 1000
        : 0
      const backoffMs = Math.min(5_000 * 2 ** (attempt - 1), MAX_BACKOFF_MS)
      const waitMs = Math.max(backoffMs, retryAfterMs)

      process.stderr.write(
        `Overpass respondeu ${error.status ?? 'com erro de rede'}. Tentativa ${attempt}/${MAX_REQUEST_ATTEMPTS}; nova tentativa em ${Math.ceil(waitMs / 1000)}s...\\n`
      )
      await sleep(waitMs)
    }
  }

  return { elements: [], timestamp: null }
}

function toFeature(element) {
  const tags = element.tags ?? {}
  const name = tags.name?.trim()
  const longitude = element.lon ?? element.center?.lon
  const latitude = element.lat ?? element.center?.lat

  if (!name || !Number.isFinite(longitude) || !Number.isFinite(latitude)) {
    return null
  }

  const categories = CATEGORY_KEYS.filter((key) => tags[key] !== undefined).map(
    (key) => ({ key, value: tags[key] })
  )

  if (categories.length === 0) {
    return null
  }

  const [primaryCategory] = categories
  const id = `${element.type}/${element.id}`

  return {
    type: 'Feature',
    id,
    properties: {
      id,
      osmId: element.id,
      osmType: element.type,
      name,
      category: primaryCategory.key,
      categoryValue: primaryCategory.value,
      categories,
      available: true,
      osmUrl: `https://www.openstreetmap.org/${element.type}/${element.id}`,
      tags
    },
    geometry: {
      type: 'Point',
      coordinates: [longitude, latitude]
    }
  }
}

async function main() {
  const features = new Map()
  const timestamps = new Set()
  const latitudeStep = (BOUNDS.north - BOUNDS.south) / TILE_ROWS
  const longitudeStep = (BOUNDS.east - BOUNDS.west) / TILE_COLUMNS
  let completedTiles = 0

  for (let row = 0; row < TILE_ROWS; row += 1) {
    for (let column = 0; column < TILE_COLUMNS; column += 1) {
      const south = BOUNDS.south + row * latitudeStep
      const north = south + latitudeStep
      const west = BOUNDS.west + column * longitudeStep
      const east = west + longitudeStep
      const result = await fetchTile(south, west, north, east)

      if (result.timestamp) {
        timestamps.add(result.timestamp)
      }

      for (const element of result.elements) {
        const feature = toFeature(element)

        if (feature) {
          features.set(feature.id, feature)
        }
      }

      completedTiles += 1
      process.stdout.write(
        `Imported tile ${completedTiles}/${TILE_ROWS * TILE_COLUMNS} — ${features.size} POIs\n`
      )
      await sleep(REQUEST_DELAY_MS)
    }
  }

  const collection = {
    type: 'FeatureCollection',
    name: 'Digimongo POIs — Porto Alegre',
    source: 'OpenStreetMap',
    generatedAt: new Date().toISOString(),
    metadata: {
      area: 'Porto Alegre, Rio Grande do Sul, Brazil',
      osmRelationId: 242397,
      sourceTimestamps: [...timestamps]
    },
    features: [...features.values()].sort((a, b) =>
      a.properties.name.localeCompare(b.properties.name)
    )
  }

  await mkdir(dirname(OUTPUT_PATH), { recursive: true })
  await writeFile(OUTPUT_PATH, `${JSON.stringify(collection)}\n`)
  process.stdout.write(`Saved ${collection.features.length} POIs to ${OUTPUT_PATH}\n`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
