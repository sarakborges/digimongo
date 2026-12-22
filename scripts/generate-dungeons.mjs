import { S2_LEVELS, getS2CellTokens } from './lib/get-s2-cell-tokens.mjs'
import { selectDungeonPois } from './lib/select-dungeon-pois.mjs'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const DISTRIBUTION_VERSION = 2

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
      if (!value) {
        throw new Error('--input requires a file path.')
      }
      options.input = resolve(value)
    } else if (argument.startsWith('--input=')) {
      const value = argument.slice(8)
      if (!value) {
        throw new Error('--input requires a file path.')
      }
      options.input = resolve(value)
    } else if (argument === '--output') {
      const value = argumentsList[++index]
      if (!value) {
        throw new Error('--output requires a file path.')
      }
      options.output = resolve(value)
    } else if (argument.startsWith('--output=')) {
      const value = argument.slice(9)
      if (!value) {
        throw new Error('--output requires a file path.')
      }
      options.output = resolve(value)
    } else {
      throw new Error('Unknown argument: ' + argument)
    }
  }

  if (options.input === options.output) {
    throw new Error(
      'The dungeon output must not overwrite the POI input dataset.'
    )
  }

  return options
}

function getPointCoordinates(feature) {
  if (feature.geometry?.type !== 'Point') {
    return null
  }

  const coordinates =
    feature.properties?.originalCoordinates ?? feature.geometry.coordinates

  if (!Array.isArray(coordinates) || coordinates.length < 2) {
    return null
  }

  const [longitude, latitude] = coordinates

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return null
  }

  return { latitude, longitude }
}

function toPoiRecord(feature) {
  const id = String(feature.properties?.id ?? feature.id ?? '')
  const coordinates = getPointCoordinates(feature)

  if (!id || !coordinates) {
    return null
  }

  const cells = getS2CellTokens(coordinates.latitude, coordinates.longitude)

  return {
    id,
    feature,
    ...coordinates,
    ...cells
  }
}

function createDungeonFeature(poi) {
  const properties = poi.feature.properties ?? {}
  const dungeonId = 'dungeon:' + poi.id
  const coordinates = [poi.longitude, poi.latitude]

  return {
    type: 'Feature',
    id: dungeonId,
    properties: {
      dungeonId,
      poiId: poi.id,
      poiName: properties.name ?? poi.id,
      poiCategory: properties.category ?? null,
      poiCategoryValue: properties.categoryValue ?? null,
      poiCellId: poi.poiCellId,
      dungeonCellId: poi.dungeonCellId,
      distributionVersion: DISTRIBUTION_VERSION,
      ...(properties.imageUrl ? { imageUrl: properties.imageUrl } : {})
    },
    geometry: {
      type: 'Point',
      coordinates
    }
  }
}

function summarizeCellCounts(cellSummaries) {
  return cellSummaries.reduce((counts, cell) => {
    const range =
      cell.eligiblePoiCount >= 20
        ? '20+'
        : cell.eligiblePoiCount >= 6
          ? '6-19'
          : cell.eligiblePoiCount >= 2
            ? '2-5'
            : '1'

    counts[range] = (counts[range] ?? 0) + 1
    return counts
  }, {})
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
    if (error.code === 'ENOENT') {
      return []
    }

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
  const existingDungeons = await readExistingDungeons(options.output)
  const distribution = selectDungeonPois(pois, existingDungeons)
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
      s2Levels: {
        poiEligibility: S2_LEVELS.poi,
        dungeonDistribution: S2_LEVELS.dungeon
      },
      dungeonThresholds: [
        { minimumPois: 1, dungeons: 1 },
        { minimumPois: 6, dungeons: 2 },
        { minimumPois: 20, dungeons: 3 }
      ],
      coverageRule: 'at-least-one-dungeon-per-occupied-s2-l14-cell',
      selectionStrategy: 'stable-fnv1a-hash-preserving-valid-anchors',
      inputPoiCount: source.features.length,
      validPoiCount: pois.length,
      invalidPoiCount: source.features.length - pois.length,
      eligiblePoiCellCount: distribution.eligiblePoiCount,
      eligibleL14CellCount: distribution.l14CellCount,
      l14CellsWithDungeons: distribution.cellSummaries.filter(
        ({ dungeonCount }) => dungeonCount > 0
      ).length,
      dungeonCount: features.length,
      dungeonCellsByPoiCount: summarizeCellCounts(distribution.cellSummaries)
    },
    features
  }

  await writeJsonAtomically(options.output, collection)

  process.stdout.write(
    'Generated ' +
      features.length.toLocaleString('en-US') +
      ' dungeons from ' +
      pois.length.toLocaleString('en-US') +
      ' valid POIs.\n'
  )
  process.stdout.write(
    'Eligible L17 cells: ' +
      distribution.eligiblePoiCount.toLocaleString('en-US') +
      '; L14 cells: ' +
      distribution.l14CellCount.toLocaleString('en-US') +
      '.\n'
  )
  process.stdout.write('Output: ' + options.output + '\n')
}

async function main() {
  const options = parseArguments(process.argv.slice(2))

  if (options.help) {
    process.stdout.write(
      'Generate a deterministic dungeon dataset ' +
        'from the local POI GeoJSON.\n\n' +
        'npm run generate:dungeons\n' +
        'npm run generate:dungeons -- --input public/data/pois.geojson ' +
        '--output public/data/dungeons.geojson\n'
    )
    return
  }

  await generateDungeons(options)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
