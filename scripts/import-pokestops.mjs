import {
  access,
  mkdir,
  readFile,
  rename,
  rm,
  stat,
  writeFile
} from 'node:fs/promises'
import { createWriteStream, createReadStream } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'

const INDEX_URL = 'https://download.geofabrik.de/index-v1-nogeom.json'
const CACHE_DIR = resolve('.cache/pokestops-import')
const DOWNLOAD_DIR = join(CACHE_DIR, 'downloads')
const REGION_DIR = join(CACHE_DIR, 'regions')
const INDEX_PATH = join(CACHE_DIR, 'index-v1-nogeom.json')
const STATE_PATH = join(CACHE_DIR, 'state.json')
const OUTPUT_PATH = resolve('public/data/pokestops.geojson')
const USER_AGENT =
  'Digimongo-POI-Importer/2.0 (+https://github.com/sarakborges/digimongo)'
const CATEGORY_KEYS = [
  'amenity', 'tourism', 'historic', 'leisure', 'man_made',
  'public_transport', 'natural', 'sport', 'railway', 'shop',
  'healthcare', 'office', 'craft', 'emergency', 'education',
  'club', 'government', 'military', 'waterway', 'aeroway'
]
const sleep = (milliseconds) =>
  new Promise((resolvePromise) => setTimeout(resolvePromise, milliseconds))

function parseArguments() {
  const options = {
    maxRegions: Number.POSITIVE_INFINITY,
    region: null,
    refreshIndex: false,
    listRegions: false
  }

  for (let index = 2; index < process.argv.length; index += 1) {
    const argument = process.argv[index]

    if (argument === '--refresh-index') options.refreshIndex = true
    else if (argument === '--list-regions') options.listRegions = true
    else if (argument === '--region') options.region = process.argv[++index]
    else if (argument.startsWith('--region=')) options.region = argument.slice(9)
    else if (argument === '--max-regions') {
      options.maxRegions = Number(process.argv[++index])
    } else if (argument.startsWith('--max-regions=')) {
      options.maxRegions = Number(argument.slice(14))
    } else {
      throw new Error(`Argumento desconhecido: ${argument}`)
    }
  }

  if (
    (!Number.isInteger(options.maxRegions) &&
      options.maxRegions !== Number.POSITIVE_INFINITY) ||
    options.maxRegions <= 0
  ) {
    throw new Error('--max-regions precisa ser um número inteiro positivo.')
  }

  return options
}

async function pathExists(path) {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

async function run(command, args) {
  await new Promise((resolvePromise, reject) => {
    const child = spawn(command, args, { stdio: 'inherit' })
    child.once('error', reject)
    child.once('exit', (code, signal) => {
      if (code === 0) resolvePromise()
      else reject(new Error(`${command} encerrou com código ${code ?? signal}.`))
    })
  })
}

async function ensureOsmium() {
  try {
    await run('osmium', ['--version'])
  } catch {
    throw new Error(
      'O importador global precisa do Osmium Tool instalado e disponível no PATH. Consulte https://osmcode.org/osmium-tool/ e execute novamente.'
    )
  }
}

async function fetchWithRetry(url, options, label) {
  const retryableStatuses = [429, 500, 502, 503, 504]

  for (let attempt = 1; attempt <= 6; attempt += 1) {
    try {
      const response = await fetch(url, options)
      if (response.ok || response.status === 206) return response

      if (!retryableStatuses.includes(response.status) || attempt === 6) {
        throw new Error(`${label}: HTTP ${response.status}`)
      }

      const retryAfter = Number(response.headers.get('retry-after'))
      const waitMs = Math.max(
        Number.isFinite(retryAfter) ? retryAfter * 1000 : 0,
        Math.min(5000 * 2 ** (attempt - 1), 60000)
      )
      await response.body?.cancel()
      process.stderr.write(
        `${label}: HTTP ${response.status}; nova tentativa em ${Math.ceil(waitMs / 1000)}s (${attempt}/6).\n`
      )
      await sleep(waitMs)
    } catch (error) {
      if (attempt === 6 || /HTTP 4\d\d/.test(error.message)) throw error
      const waitMs = Math.min(5000 * 2 ** (attempt - 1), 60000)
      process.stderr.write(
        `${label}: erro de rede; nova tentativa em ${Math.ceil(waitMs / 1000)}s (${attempt}/6).\n`
      )
      await sleep(waitMs)
    }
  }

  throw new Error(`${label}: número máximo de tentativas excedido.`)
}

async function loadIndex(refresh) {
  await mkdir(CACHE_DIR, { recursive: true })
  if (!refresh && (await pathExists(INDEX_PATH))) {
    return JSON.parse(await readFile(INDEX_PATH, 'utf8'))
  }

  process.stdout.write('Atualizando catálogo mundial de regiões Geofabrik...\n')
  const response = await fetchWithRetry(
    INDEX_URL,
    { headers: { Accept: 'application/json', 'User-Agent': USER_AGENT } },
    'Índice Geofabrik'
  )

  const index = await response.json()
  await writeFile(INDEX_PATH, `${JSON.stringify(index)}\n`)
  return index
}

function getRegions(index) {
  const features = index.features ?? []
  const parentIds = new Set(
    features.map((feature) => feature.properties?.parent).filter(Boolean)
  )

  return features
    .filter((feature) => {
      const properties = feature.properties ?? {}
      return properties.id && properties.urls?.pbf && !parentIds.has(properties.id)
    })
    .map((feature) => ({
      id: feature.properties.id,
      name: feature.properties.name ?? feature.properties.id,
      parent: feature.properties.parent ?? null,
      url: feature.properties.urls.pbf
    }))
    .sort((first, second) => first.id.localeCompare(second.id))
}

function selectRegions(regions, indexFeatures, requestedRegion) {
  if (!requestedRegion) return regions

  const allRegions = indexFeatures.map((feature) => ({
    id: feature.properties?.id,
    parent: feature.properties?.parent
  }))
  const known = allRegions.find((region) => region.id === requestedRegion)
  if (!known) {
    throw new Error(`Região "${requestedRegion}" não existe no índice Geofabrik.`)
  }

  const descendants = new Set([known.id])
  let changed = true
  while (changed) {
    changed = false
    for (const region of allRegions) {
      if (region.parent && descendants.has(region.parent) && !descendants.has(region.id)) {
        descendants.add(region.id)
        changed = true
      }
    }
  }

  const selected = regions.filter((region) => descendants.has(region.id))
  if (selected.length === 0) {
    throw new Error(`A região "${requestedRegion}" não possui extratos PBF disponíveis.`)
  }
  return selected
}

async function loadState() {
  if (!(await pathExists(STATE_PATH))) {
    return { version: 1, completedRegions: [], updatedAt: null }
  }
  return JSON.parse(await readFile(STATE_PATH, 'utf8'))
}

async function saveState(state) {
  state.updatedAt = new Date().toISOString()
  const temporaryPath = `${STATE_PATH}.tmp`
  await writeFile(temporaryPath, `${JSON.stringify(state, null, 2)}\n`)
  await rename(temporaryPath, STATE_PATH)
}

async function downloadFile(url, destination) {
  const partialPath = `${destination}.part`
  const currentSize = (await pathExists(partialPath))
    ? (await stat(partialPath)).size
    : 0
  const headers = { 'User-Agent': USER_AGENT }
  if (currentSize > 0) headers.Range = `bytes=${currentSize}-`

  const response = await fetchWithRetry(
    url,
    { headers, redirect: 'follow' },
    `Download de ${url}`
  )

  const append = currentSize > 0 && response.status === 206
  if (!append && currentSize > 0) await rm(partialPath, { force: true })

  await pipeline(
    Readable.fromWeb(response.body),
    createWriteStream(partialPath, { flags: append ? 'a' : 'w' })
  )
  await rename(partialPath, destination)
}

function geometryCenter(geometry) {
  if (!geometry?.coordinates) return null
  if (geometry.type === 'Point') return geometry.coordinates

  let minLongitude = Number.POSITIVE_INFINITY
  let maxLongitude = Number.NEGATIVE_INFINITY
  let minLatitude = Number.POSITIVE_INFINITY
  let maxLatitude = Number.NEGATIVE_INFINITY
  let found = false

  const collect = (value) => {
    if (
      Array.isArray(value) &&
      value.length >= 2 &&
      Number.isFinite(value[0]) &&
      Number.isFinite(value[1])
    ) {
      minLongitude = Math.min(minLongitude, value[0])
      maxLongitude = Math.max(maxLongitude, value[0])
      minLatitude = Math.min(minLatitude, value[1])
      maxLatitude = Math.max(maxLatitude, value[1])
      found = true
      return
    }
    if (Array.isArray(value)) value.forEach(collect)
  }

  collect(geometry.coordinates)
  return found
    ? [(minLongitude + maxLongitude) / 2, (minLatitude + maxLatitude) / 2]
    : null
}

function toFeature(feature) {
  const tags = feature.properties ?? {}
  const name = tags.name?.trim()
  const coordinates = geometryCenter(feature.geometry)
  if (!name || !coordinates) return null

  const categories = CATEGORY_KEYS.filter((key) => tags[key] !== undefined).map(
    (key) => ({ key, value: tags[key] })
  )
  if (categories.length === 0) return null

  const osmType = tags['@type']
  const osmId = Number(tags['@id'])
  if (!['node', 'way', 'relation'].includes(osmType) || !Number.isSafeInteger(osmId)) {
    return null
  }
  const id = `${osmType}/${osmId}`
  const [primaryCategory] = categories

  return {
    type: 'Feature',
    id,
    properties: {
      id, osmId, osmType, name,
      category: primaryCategory.key,
      categoryValue: primaryCategory.value,
      categories,
      available: true,
      osmUrl: `https://www.openstreetmap.org/${osmType}/${osmId}`,
      tags
    },
    geometry: { type: 'Point', coordinates }
  }
}

async function extractRegion(region) {
  const safeId = region.id.replaceAll('/', '__')
  const pbfPath = join(DOWNLOAD_DIR, `${safeId}.osm.pbf`)
  const filteredPath = join(DOWNLOAD_DIR, `${safeId}.filtered.osm.pbf`)
  const exportPath = join(DOWNLOAD_DIR, `${safeId}.geojsonseq`)
  const indexPath = join(DOWNLOAD_DIR, `${safeId}.index`)
  const regionPath = join(REGION_DIR, `${safeId}.geojson`)

  await mkdir(DOWNLOAD_DIR, { recursive: true })
  await mkdir(REGION_DIR, { recursive: true })
  if (!(await pathExists(pbfPath))) {
    process.stdout.write(`Baixando ${region.name}...\n`)
    await downloadFile(region.url, pbfPath)
  }

  await Promise.all(
    [filteredPath, exportPath, indexPath].map((path) =>
      rm(path, { force: true })
    )
  )
  process.stdout.write(`Filtrando POIs de ${region.name}...\n`)
  await run('osmium', [
    'tags-filter', '-o', filteredPath, pbfPath,
    ...CATEGORY_KEYS.map((key) => `nwr/${key}`)
  ])

  process.stdout.write(`Convertendo geometrias de ${region.name}...\n`)
  await run('osmium', [
    'export', filteredPath,
    '-o', exportPath,
    '--output-format=geojsonseq',
    '--attributes=type,id',
    `--index-type=sparse_file_array,${indexPath}`
  ])

  const features = new Map()
  const input = createInterface({
    input: createReadStream(exportPath),
    crlfDelay: Infinity
  })
  for await (const line of input) {
    const record = line.replace(/^\u001e/, '').trim()
    if (!record) continue
    const parsed = toFeature(JSON.parse(record))
    if (parsed) features.set(parsed.properties.id, parsed)
  }

  const collection = {
    type: 'FeatureCollection',
    name: region.name,
    source: 'OpenStreetMap',
    regionId: region.id,
    features: [...features.values()]
  }
  await writeFile(regionPath, `${JSON.stringify(collection)}\n`)
  await Promise.all(
    [pbfPath, filteredPath, exportPath, indexPath].map((path) =>
      rm(path, { force: true })
    )
  )
  return { count: features.size }
}

async function rebuildOutput(regions, state) {
  const features = new Map()
  if (await pathExists(OUTPUT_PATH)) {
    const existing = JSON.parse(await readFile(OUTPUT_PATH, 'utf8'))
    for (const feature of existing.features ?? []) {
      const id = feature.properties?.id ?? feature.id
      if (id) features.set(id, feature)
    }
  }

  for (const region of regions) {
    if (!state.completedRegions.includes(region.id)) continue
    const safeId = region.id.replaceAll('/', '__')
    const regionPath = join(REGION_DIR, `${safeId}.geojson`)
    if (!(await pathExists(regionPath))) continue
    const collection = JSON.parse(await readFile(regionPath, 'utf8'))
    for (const feature of collection.features ?? []) {
      const id = feature.properties?.id ?? feature.id
      if (id) features.set(id, feature)
    }
  }

  const collection = {
    type: 'FeatureCollection',
    name: 'Digimongo worldwide POIs',
    source: 'OpenStreetMap',
    generatedAt: new Date().toISOString(),
    metadata: {
      coverage: 'Geofabrik leaf extracts worldwide',
      completedRegions: state.completedRegions.length,
      totalRegions: regions.length,
      license: 'ODbL',
      attribution: '© OpenStreetMap contributors'
    },
    features: [...features.values()].sort((first, second) =>
      first.properties.name.localeCompare(second.properties.name)
    )
  }

  await mkdir(dirname(OUTPUT_PATH), { recursive: true })
  const temporaryPath = `${OUTPUT_PATH}.tmp`
  await writeFile(temporaryPath, `${JSON.stringify(collection)}\n`)
  await rename(temporaryPath, OUTPUT_PATH)
  process.stdout.write(
    `GeoJSON atualizado: ${collection.features.length.toLocaleString('pt-BR')} POIs.\n`
  )
}

async function main() {
  const options = parseArguments()
  const index = await loadIndex(options.refreshIndex)
  const allRegions = getRegions(index)
  const regions = selectRegions(allRegions, index.features ?? [], options.region)

  if (options.listRegions) {
    process.stdout.write(
      `${regions.map((region) => `${region.id} — ${region.name}`).join('\n')}\n`
    )
    return
  }

  await ensureOsmium()
  const state = await loadState()
  const pending = regions.filter(
    (region) => !state.completedRegions.includes(region.id)
  )
  const batch = pending.slice(0, options.maxRegions)

  process.stdout.write(
    `Regiões disponíveis: ${regions.length}. Concluídas: ${regions.length - pending.length}. Pendentes: ${pending.length}.\n`
  )

  for (const [indexInBatch, region] of batch.entries()) {
    process.stdout.write(
      `[Lote ${indexInBatch + 1}/${batch.length}] ${region.name} (${region.id})\n`
    )
    const result = await extractRegion(region)
    state.completedRegions.push(region.id)
    await saveState(state)
    process.stdout.write(
      `Concluída: ${region.name} — ${result.count.toLocaleString('pt-BR')} POIs.\n`
    )
    await sleep(1500)
  }

  if (batch.length === 0) {
    process.stdout.write('Todas as regiões selecionadas já foram importadas.\n')
  }

  await rebuildOutput(regions, state)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
