import type {
  SpawnAreaFeatureCollection,
  SpawnAreaGeometry,
  SpawnDataManifest,
  SpawnDataset,
  SpawnModifier,
  SpawnPoint,
  SpawnPool,
  SpawnProfile
} from '../../../Types'

const SPAWN_DATA_DIRECTORY = '/data/spawns/'
const SPAWN_DATA_SCHEMA_VERSION = 1

type JsonRecord = Record<string, unknown>

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function requireRecord(value: unknown, label: string): JsonRecord {
  if (!isRecord(value)) {
    throw new Error(`Invalid spawn data: ${label} must be an object.`)
  }

  return value
}

function requireString(value: unknown, label: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`Invalid spawn data: ${label} must be a non-empty string.`)
  }

  return value
}

function requireArray(value: unknown, label: string): unknown[] {
  if (!Array.isArray(value)) {
    throw new Error(`Invalid spawn data: ${label} must be an array.`)
  }

  return value
}

async function fetchJson(fileName: string): Promise<unknown> {
  if (!/^[a-z0-9-]+\.(json|geojson)$/i.test(fileName)) {
    throw new Error(`Invalid spawn data filename: ${fileName}`)
  }

  const response = await fetch(`${SPAWN_DATA_DIRECTORY}${fileName}`)

  if (!response.ok) {
    throw new Error(
      `Could not load spawn data file "${fileName}" (HTTP ${response.status}).`
    )
  }

  return response.json() as Promise<unknown>
}

function parseManifest(value: unknown): SpawnDataManifest {
  const manifest = requireRecord(value, 'manifest')
  const files = requireRecord(manifest.files, 'manifest.files')
  const schemaVersion = manifest.schemaVersion
  const datasetVersion = manifest.datasetVersion

  if (schemaVersion !== SPAWN_DATA_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported spawn data schema version: ${String(schemaVersion)}.`
    )
  }

  if (!Number.isInteger(datasetVersion) || Number(datasetVersion) < 1) {
    throw new Error(
      'Invalid spawn data: datasetVersion must be a positive integer.'
    )
  }

  return {
    schemaVersion,
    datasetVersion: Number(datasetVersion),
    files: {
      spawnPoints: requireString(files.spawnPoints, 'files.spawnPoints'),
      habitats: requireString(files.habitats, 'files.habitats'),
      nests: requireString(files.nests, 'files.nests'),
      profiles: requireString(files.profiles, 'files.profiles'),
      pools: requireString(files.pools, 'files.pools'),
      modifiers: requireString(files.modifiers, 'files.modifiers'),
      nestPools: requireString(files.nestPools, 'files.nestPools')
    }
  }
}

function parseSpawnPoints(value: unknown): SpawnPoint[] {
  const collection = requireRecord(value, 'spawn-points')
  const features = requireArray(collection.features, 'spawn-points.features')

  if (collection.type !== 'FeatureCollection') {
    throw new Error(
      'Invalid spawn data: spawn-points must be a FeatureCollection.'
    )
  }

  const pointIds = new Set<string>()

  return features.map((feature, index) => {
    const item = requireRecord(feature, `spawn-points.features[${index}]`)
    const properties = requireRecord(
      item.properties,
      `spawn-points.features[${index}].properties`
    )
    const geometry = requireRecord(
      item.geometry,
      `spawn-points.features[${index}].geometry`
    )
    const coordinates = requireArray(
      geometry.coordinates,
      `spawn-points.features[${index}].geometry.coordinates`
    )
    const [longitude, latitude] = coordinates

    if (
      item.type !== 'Feature' ||
      geometry.type !== 'Point' ||
      coordinates.length !== 2 ||
      typeof longitude !== 'number' ||
      !Number.isFinite(longitude) ||
      longitude < -180 ||
      longitude > 180 ||
      typeof latitude !== 'number' ||
      !Number.isFinite(latitude) ||
      latitude < -90 ||
      latitude > 90
    ) {
      throw new Error(`Invalid spawn point feature at index ${index}.`)
    }

    const id = requireString(
      properties.id,
      `spawn-points.features[${index}].properties.id`
    )
    const profileId = requireString(
      properties.profileId,
      `spawn-points.features[${index}].properties.profileId`
    )
    const scheduleOffsetSeconds = properties.scheduleOffsetSeconds

    if (pointIds.has(id)) {
      throw new Error(`Duplicate spawn point ID: "${id}".`)
    }

    pointIds.add(id)

    if (
      typeof scheduleOffsetSeconds !== 'number' ||
      !Number.isFinite(scheduleOffsetSeconds) ||
      scheduleOffsetSeconds < 0
    ) {
      throw new Error(`Spawn point "${id}" has an invalid schedule offset.`)
    }

    if (typeof properties.enabled !== 'boolean') {
      throw new Error(`Spawn point "${id}" must define enabled as a boolean.`)
    }

    if (
      properties.habitatId !== undefined &&
      typeof properties.habitatId !== 'string'
    ) {
      throw new Error(`Spawn point "${id}" has an invalid habitatId.`)
    }

    return {
      id,
      latitude,
      longitude,
      profileId,
      scheduleOffsetSeconds,
      enabled: properties.enabled,
      ...(typeof properties.habitatId === 'string'
        ? { habitatId: properties.habitatId }
        : {})
    }
  })
}

function parseAreaCollection(
  value: unknown,
  label: string
): SpawnAreaFeatureCollection {
  const collection = requireRecord(value, label)
  const features = requireArray(collection.features, `${label}.features`)

  if (collection.type !== 'FeatureCollection') {
    throw new Error(`Invalid spawn data: ${label} must be a FeatureCollection.`)
  }

  const areaIds = new Set<string>()
  const parsedFeatures = features.map((feature, index) => {
    const item = requireRecord(feature, `${label}.features[${index}]`)
    const properties = requireRecord(
      item.properties,
      `${label}.features[${index}].properties`
    )
    const geometry = requireRecord(
      item.geometry,
      `${label}.features[${index}].geometry`
    )
    const id = requireString(
      properties.id,
      `${label}.features[${index}].properties.id`
    )
    const geometryType = geometry.type
    const coordinates = geometry.coordinates

    if (
      item.type !== 'Feature' ||
      (geometryType !== 'Polygon' && geometryType !== 'MultiPolygon') ||
      !Array.isArray(coordinates)
    ) {
      throw new Error(`Invalid polygon feature in ${label} at index ${index}.`)
    }

    if (areaIds.has(id)) {
      throw new Error(`Duplicate feature ID "${id}" in ${label}.`)
    }

    areaIds.add(id)

    return {
      type: 'Feature' as const,
      properties: {
        id,
        ...(typeof properties.name === 'string'
          ? { name: properties.name }
          : {}),
        ...(typeof properties.habitatId === 'string'
          ? { habitatId: properties.habitatId }
          : {}),
        ...(typeof properties.sourceType === 'string'
          ? { sourceType: properties.sourceType }
          : {}),
        ...(typeof properties.sourceId === 'number'
          ? { sourceId: properties.sourceId }
          : {}),
        ...(typeof properties.migrationPoolId === 'string'
          ? { migrationPoolId: properties.migrationPoolId }
          : {}),
        ...(isRecord(properties.tags)
          ? { tags: properties.tags as Record<string, string> }
          : {})
      },
      geometry: {
        type: geometryType,
        coordinates
      } as unknown as SpawnAreaGeometry
    }
  })

  return { type: 'FeatureCollection', features: parsedFeatures }
}

export async function loadSpawnDataset(): Promise<SpawnDataset> {
  const manifest = parseManifest(await fetchJson('manifest.json'))
  const [
    spawnPointsData,
    habitatsData,
    nestsData,
    profilesData,
    poolsData,
    modifiersData,
    nestPoolsData
  ] = await Promise.all([
    fetchJson(manifest.files.spawnPoints),
    fetchJson(manifest.files.habitats),
    fetchJson(manifest.files.nests),
    fetchJson(manifest.files.profiles),
    fetchJson(manifest.files.pools),
    fetchJson(manifest.files.modifiers),
    fetchJson(manifest.files.nestPools)
  ])

  return {
    version: manifest.datasetVersion,
    spawnPoints: parseSpawnPoints(spawnPointsData),
    habitats: parseAreaCollection(habitatsData, 'habitats'),
    nests: parseAreaCollection(nestsData, 'nests'),
    profiles: requireArray(profilesData, 'profiles') as SpawnProfile[],
    pools: requireArray(poolsData, 'pools') as SpawnPool[],
    modifiers: requireArray(modifiersData, 'modifiers') as SpawnModifier[],
    nestPools: requireArray(nestPoolsData, 'nestPools') as SpawnPool[]
  }
}
