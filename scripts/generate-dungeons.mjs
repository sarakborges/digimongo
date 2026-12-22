import { DUNGEON_COVERAGE_RADIUS_METERS, selectDungeonPois } from './lib/select-dungeon-pois.mjs'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const DISTRIBUTION_VERSION = 3

function parseArguments(argumentsList) {
  const options = {
    input: resolve('public/data/pois.geojson'),
    output: resolve('public/data/dungeons.geojson'),
    help: false
  }

  for (let index = 0; index < argumentsList.length; index += 1) {
    const argument = argumentsList[index]

    if (argument === '--help' || argument === '-h') {
      options.help = true
    } else if (argument === '--input') {
      const value = argumentsList[++index]
      if (!value) throw new Error('--input requires a file path.')
      options.input = resolve(value)
    } else if (argument.startsWith('--input=')) {
      const value = argument.slice(8)
      if (!value) throw new Error('--input requires a file path.')
      options.input = resolve(value)
    } else if (argument === '--output') {
      const value = argumentsList[++index]
      if (!value) throw new Error('--output requires a file path.')
      options.output = resolve(value)
    } else if (argument.startsWith('--output=')) {
      const value = argument.slice(9)
      if (!value) throw new Error('--output requires a file path.')
      options.output = resolve(value)
    } else {
      throw new Error('Unknown argument: ' + argument)
    }
  }

  if (options.input === options.output) {
    throw new Error('The dungeon output must not overwrite the POI input dataset.')
  }

  return options
}

function getPointCoordinates(feature) {
  if (feature.geometry?.type !== 'Point') return null
  const coordinates = Array.isArray(feature.properties?.originalCoordinates)
    ? feature.properties.originalCoordinates
    : feature.geometry.coordinates

  if (!Array.isArray(coordinates) || coordinates.length < 2) return null
  const [longitude, latitude] = coordinates

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) return null

  return { latitude, longitude }
}

function toPoiRecord(feature) {
  const id = String(feature.properties?.id ?? feature.id ?? '')
  const coordinates = getPointCoordinates(feature)
  return id && coordinates ? { id, feature, ...coordinates } : null
}

function createDungeonFeature(poi) {
  const properties = poi.feature.properties ?? {}
  const dungeonId = 'dungeon:' + poi.id

  return {
    type: 'Feature',
    id: dungeonId,
    properties: {
      dungeonId,
      poiId: poi.id,
      poiName: properties.name ?? poi.id,
      poiCategory: properties.category ?? null,
      poiCategoryValue: properties.categoryValue ?? null,
      distributionVersion: DISTRIBUTION_VERSION,
      ...(properties.imageUrl ? { imageUrl: properties.imageUrl } : {})
    },
    geometry: {
      type: 'Point',
      coordinates: [poi.longitude, poi.latitude]
    }
  }
}

async function writeJsonAtomically(path, value) {
  await mkdir(dirname(path), { recursive: true })
  const temporaryPath = path + '.tmp'

  try {
    await writeFile(temporaryPath, JSON.stringify(value) + '\n')
    await rename(temporaryPath, path)
  } catch (error) {
    await rm(temporaryPath, { force: true })
    throw error
  }
}

async function readExistingDungeons(path) {
  try {
    const existing = JSON.parse(await readFile(path, 'utf8'))
    return Array.isArray(existing.features) ? existing.features : []
  } catch (error) {
    if (error.code === 'ENOENT') return []
    throw error
  }
}

async function generateDungeons(options) {
  const source = JSON.parse(await readFile(options.input, 'utf8'))

  if (source.type !== 'FeatureCollection' || !Array.isArray(source.features)) {
    throw new Error('The POI input must be a GeoJSON FeatureCollection.')
  }

  const pois = source.features.flatMap((feature) => {
    const poi = toPoiRecord(feature)
    return poi ? [poi] : []
  })
  const existing = await readExistingDungeons(options.output)
  const distribution = selectDungeonPois(pois, existing)
  const features = distribution.dungeons.map(createDungeonFeature)
  const collection = {
    type: 'FeatureCollection',
    name: 'Digimon GO dungeons',
    source: 'Digimon GO POI distribution',
    license: source.license ?? 'ODbL',
    attribution: source.attribution ?? '© OpenStreetMap contributors',
    generatedAt: new Date().toISOString(),
    metadata: {
      schemaVersion: 1,
      distributionVersion: DISTRIBUTION_VERSION,
      sourceDataset: options.input.split(/[\\/]/).pop(),
      sourceArea: source.metadata?.area ?? null,
      sourceTimestamp: source.metadata?.sourceTimestamp ?? null,
      sourceNote: source.metadata?.note ?? null,
      coverageRadiusMeters: DUNGEON_COVERAGE_RADIUS_METERS,
      coverageRule: 'every-valid-access-point-within-200m-of-a-selected-real-access-point',
      selectionStrategy: 'deterministic-greedy-maximum-coverage-fnv1a',
      inputPoiCount: source.features.length,
      validPoiCount: pois.length,
      invalidPoiCount: source.features.length - pois.length,
      coveredPoiCount: distribution.coveredPoiCount,
      uncoveredPoiCount: distribution.uncoveredPoiCount,
      maxAssignedDistanceMeters:
        Math.round(distribution.maxAssignedDistanceMeters * 100) / 100,
      previousDungeonCount: existing.length,
      existingAnchorsRetained: distribution.existingAnchorCount,
      newlySelectedDungeons: features.length - distribution.existingAnchorCount,
      dungeonCount: features.length
    },
    features
  }

  await writeJsonAtomically(options.output, collection)
  process.stdout.write(
    'Generated ' + features.length.toLocaleString('en-US') +
    ' dungeons from ' + pois.length.toLocaleString('en-US') +
    ' valid Access Points.\\n'
  )
  process.stdout.write(
    'Coverage: ' + distribution.coveredPoiCount.toLocaleString('en-US') +
    '/' + pois.length.toLocaleString('en-US') +
    ' Access Points within ' + DUNGEON_COVERAGE_RADIUS_METERS +
    ' m; maximum assigned distance ' +
    distribution.maxAssignedDistanceMeters.toFixed(2) + ' m.\\n'
  )
  process.stdout.write('Output: ' + options.output + '\\n')
}

async function main() {
  const options = parseArguments(process.argv.slice(2))

  if (options.help) {
    process.stdout.write(
      'Generate a deterministic dungeon dataset with 200 m coverage.\\n\\n' +
      'npm run generate:dungeons\\n' +
      'npm run generate:dungeons -- --input public/data/pois.geojson ' +
      '--output public/data/dungeons.geojson\\n'
    )
    return
  }

  await generateDungeons(options)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
