import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const COMMONS_API = 'https://commons.wikimedia.org/w/api.php'
const DEFAULT_INPUT = resolve('public/data/pois.geojson')
const DEFAULT_OUTPUT = resolve(
  '.cache/poi-images/commons-geosearch-pilot.json'
)
const DEFAULT_CACHE = resolve(
  '.cache/poi-images/commons-geosearch-cache.json'
)
const USER_AGENT =
  'Digimongo/0.1 (https://github.com/sarakborges/digimongo; Commons geosearch pilot)'
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000
const REQUEST_DELAY_MS = 400
const MAX_RESULTS_PER_POI = 25
const MAX_METADATA_CANDIDATES = 5
const MAX_REQUEST_ATTEMPTS = 3
const STOP_WORDS = new Set([
  'a', 'as', 'ao', 'aos', 'com', 'da', 'das', 'de', 'do', 'dos', 'e', 'em',
  'na', 'nas', 'no', 'nos', 'o', 'os', 'para', 'por', 'the', 'and', 'of',
  'at', 'in', 'on', 'to', 'street', 'road', 'avenida', 'av', 'rua',
  'travessa', 'alameda', 'praca', 'praça', 'parque', 'bairro', 'cidade',
  'centro', 'municipal', 'municipio', 'municipalidade', 'porto', 'alegre'
])

function parseArguments(argumentsList) {
  const options = {
    input: DEFAULT_INPUT,
    output: DEFAULT_OUTPUT,
    cache: DEFAULT_CACHE,
    limit: 20,
    radius: 100,
    refresh: false,
    help: false
  }

  for (let index = 0; index < argumentsList.length; index += 1) {
    const argument = argumentsList[index]

    if (argument === '--help' || argument === '-h') {
      options.help = true
      continue
    }

    if (argument === '--refresh') {
      options.refresh = true
      continue
    }

    const [rawName, inlineValue] = argument.split('=', 2)
    const name = rawName.slice(2)
    const accepted = ['input', 'output', 'cache', 'limit', 'radius']

    if (!argument.startsWith('--') || !accepted.includes(name)) {
      throw new Error('Unknown argument: ' + argument)
    }

    const value =
      inlineValue ?? argumentsList[++index]

    if (!value) {
      throw new Error(argument + ' requires a value.')
    }

    if (['input', 'output', 'cache'].includes(name)) {
      options[name] = resolve(value)
    } else {
      const number = Number(value)

      if (!Number.isInteger(number) || number <= 0) {
        throw new Error('--' + name + ' must be a positive integer.')
      }

      options[name] = number
    }
  }

  if (options.radius < 10 || options.radius > 10000) {
    throw new Error('--radius must be between 10 and 10000 meters.')
  }

  return options
}

function getCoordinates(feature) {
  const coordinates =
    feature.properties?.originalCoordinates ??
    feature.geometry?.coordinates

  if (!Array.isArray(coordinates) || coordinates.length < 2) {
    return null
  }

  const longitude = Number(coordinates[0])
  const latitude = Number(coordinates[1])

  if (
    !Number.isFinite(longitude) ||
    !Number.isFinite(latitude) ||
    longitude < -180 ||
    longitude > 180 ||
    latitude < -90 ||
    latitude > 90
  ) {
    return null
  }

  return { latitude, longitude }
}

function stableHash(value) {
  let hash = 2166136261

  for (const character of String(value)) {
    hash ^= character.charCodeAt(0)
    hash = Math.imul(hash, 16777619)
  }

  return hash >>> 0
}

function selectSample(features, limit) {
  const buckets = new Map()

  for (const feature of features) {
    const properties = feature.properties ?? {}
    const id = String(properties.id ?? feature.id ?? '')

    if (!id || properties.imageUrl || !getCoordinates(feature)) {
      continue
    }

    const category = String(
      properties.categoryValue ?? properties.category ?? 'other'
    )
    const bucket = buckets.get(category) ?? []
    bucket.push(feature)
    buckets.set(category, bucket)
  }

  const orderedBuckets = [...buckets.entries()]
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([, bucket]) =>
      bucket.sort((first, second) => {
        const firstId = first.properties?.id ?? first.id
        const secondId = second.properties?.id ?? second.id
        return stableHash(firstId) - stableHash(secondId)
      })
    )

  const selected = []
  let offset = 0

  while (selected.length < limit) {
    let added = false

    for (const bucket of orderedBuckets) {
      if (bucket[offset]) {
        selected.push(bucket[offset])
        added = true

        if (selected.length === limit) {
          break
        }
      }
    }

    if (!added) {
      break
    }

    offset += 1
  }

  return selected
}

function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

function getTokens(value) {
  return [
    ...new Set(
      normalizeText(value)
        .match(/[\p{L}\p{N}]+/gu)
        ?.filter(
          (token) =>
            token.length >= 3 &&
            !STOP_WORDS.has(token) &&
            !/^\d+$/.test(token)
        ) ?? []
    )
  ]
}

function getMetadataValue(metadata, key) {
  const value = metadata?.[key]?.value ?? metadata?.[key]
  return normalizeText(value).trim()
}

function getMetadataLink(metadata, key) {
  const value = String(metadata?.[key]?.value ?? metadata?.[key] ?? '')
  return value.match(/href=["']([^"']+)["']/i)?.[1] ?? ''
}

function getPageList(response) {
  const pages = response.query?.pages

  if (Array.isArray(pages)) {
    return pages
  }

  return Object.values(pages ?? {})
}

function sleep(milliseconds) {
  return new Promise((resolvePromise) =>
    setTimeout(resolvePromise, milliseconds)
  )
}

async function requestJson(url, label) {
  let lastError

  for (let attempt = 1; attempt <= MAX_REQUEST_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          Accept: 'application/json',
          'User-Agent': USER_AGENT
        },
        signal: AbortSignal.timeout(20000)
      })

      if (!response.ok) {
        const retryable = response.status === 429 || response.status >= 500

        if (!retryable || attempt === MAX_REQUEST_ATTEMPTS) {
          throw new Error(label + ': HTTP ' + response.status)
        }

        const retryAfter = Number(response.headers.get('retry-after'))
        await sleep(
          Math.max(
            Number.isFinite(retryAfter) ? retryAfter * 1000 : 0,
            1000 * 2 ** (attempt - 1)
          )
        )
        continue
      }

      const data = await response.json()

      if (data.error) {
        const error = new Error(
          label + ': ' + data.error.code + ' — ' + data.error.info
        )
        error.retryable =
          data.error.code === 'cirrussearch-too-busy-error' ||
          data.error.code === 'maxlag'
        throw error
      }

      return data
    } catch (error) {
      lastError = error

      if (
        error.retryable === false ||
        (error.message.startsWith(label + ': HTTP 4') &&
          !error.message.includes('429')) ||
        attempt === MAX_REQUEST_ATTEMPTS
      ) {
        break
      }

      await sleep(1000 * 2 ** (attempt - 1))
    }
  }

  throw lastError ?? new Error(label + ': request failed.')
}

function createApiUrl(parameters) {
  const url = new URL(COMMONS_API)

  for (const [key, value] of Object.entries(parameters)) {
    url.searchParams.set(key, String(value))
  }

  return url
}

async function getGeosearchCandidates(latitude, longitude, radius) {
  const url = createApiUrl({
    action: 'query',
    format: 'json',
    list: 'geosearch',
    gscoord: latitude + '|' + longitude,
    gsradius: radius,
    gsnamespace: 6,
    gsprimary: 'all',
    gslimit: 50
  })

  const response = await requestJson(url, 'Wikimedia Commons geosearch')

  return (response.query?.geosearch ?? [])
    .slice(0, MAX_RESULTS_PER_POI)
    .map((item) => ({
      title: item.title,
      distanceMeters: Number(item.dist),
      latitude: Number(item.lat),
      longitude: Number(item.lon)
    }))
    .filter(
      (item) =>
        item.title &&
        Number.isFinite(item.distanceMeters) &&
        Number.isFinite(item.latitude) &&
        Number.isFinite(item.longitude)
    )
}

async function enrichCandidateMetadata(candidates) {
  const selected = candidates
    .slice()
    .sort((first, second) => first.distanceMeters - second.distanceMeters)
    .slice(0, MAX_METADATA_CANDIDATES)

  if (selected.length === 0) {
    return candidates
  }

  const url = createApiUrl({
    action: 'query',
    format: 'json',
    prop: 'imageinfo',
    titles: selected.map((item) => item.title).join('|'),
    iiprop: 'url|extmetadata',
    iiurlwidth: 640,
    iiextmetadatafilter:
      'Artist|Credit|LicenseShortName|LicenseUrl|ObjectName|ImageDescription|AttributionRequired'
  })

  const response = await requestJson(url, 'Wikimedia Commons image metadata')
  const metadataByTitle = new Map()

  for (const page of getPageList(response)) {
    const image = page.imageinfo?.[0]

    if (!image) {
      continue
    }

    const metadata = image.extmetadata ?? {}

    metadataByTitle.set(page.title, {
      imageUrl: image.thumburl ?? image.url ?? '',
      sourceUrl: image.descriptionurl ?? '',
      description: getMetadataValue(metadata, 'ImageDescription'),
      objectName: getMetadataValue(metadata, 'ObjectName'),
      artist: getMetadataValue(metadata, 'Artist'),
      credit: getMetadataValue(metadata, 'Credit'),
      license: getMetadataValue(metadata, 'LicenseShortName'),
      licenseUrl:
        getMetadataLink(metadata, 'LicenseUrl') ||
        getMetadataValue(metadata, 'LicenseUrl')
    })
  }

  return candidates.map((candidate) => ({
    ...candidate,
    ...(metadataByTitle.get(candidate.title) ?? {})
  }))
}

async function writeJsonAtomically(path, value) {
  await mkdir(dirname(path), { recursive: true })
  const temporaryPath = path + '.tmp'

  await writeFile(temporaryPath, JSON.stringify(value, null, 2) + '\n')
  await rename(temporaryPath, path)
}

async function loadJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') {
      return fallback
    }

    throw error
  }
}

function getCacheKey(coordinates, radius) {
  return [
    coordinates.latitude.toFixed(6),
    coordinates.longitude.toFixed(6),
    radius
  ].join(':')
}

async function getCandidates(feature, options, cache) {
  const coordinates = getCoordinates(feature)
  const key = getCacheKey(coordinates, options.radius)
  const cached = cache[key]

  if (
    !options.refresh &&
    cached &&
    Date.now() - cached.cachedAt < CACHE_TTL_MS
  ) {
    return cached.candidates
  }

  const geosearch = await getGeosearchCandidates(
    coordinates.latitude,
    coordinates.longitude,
    options.radius
  )

  await sleep(REQUEST_DELAY_MS)

  let candidates = geosearch

  if (candidates.length > 0) {
    try {
      candidates = await enrichCandidateMetadata(candidates)
    } catch (error) {
      process.stderr.write(
        'Image metadata unavailable for ' +
          (feature.properties?.id ?? feature.id) +
          ': ' +
          error.message +
          '\n'
      )
    }
  }

  cache[key] = {
    cachedAt: Date.now(),
    candidates
  }

  await writeJsonAtomically(options.cache, cache)

  return candidates
}

function hasAddressMismatch(feature, candidateText) {
  const tags = feature.properties?.tags ?? {}
  const street = getTokens(tags['addr:street'])
  const houseNumber = String(tags['addr:housenumber'] ?? '').trim()

  if (street.length === 0 || !houseNumber) {
    return false
  }

  const candidateTokens = new Set(getTokens(candidateText))
  const mentionsStreet = street.some((token) => candidateTokens.has(token))
  const candidateNumbers =
    normalizeText(candidateText).match(/\b\d+[a-z]?\b/g) ?? []

  return (
    mentionsStreet &&
    candidateNumbers.length > 0 &&
    !candidateNumbers.includes(normalizeText(houseNumber))
  )
}

function evaluateCandidate(feature, candidate) {
  const properties = feature.properties ?? {}
  const candidateText = [
    candidate.title,
    candidate.description,
    candidate.objectName
  ].join(' ')
  const nameTokens = getTokens(properties.name)
  const candidateTokens = new Set(getTokens(candidateText))
  const matchedTokens = nameTokens.filter((token) =>
    candidateTokens.has(token)
  )
  const addressMismatch = hasAddressMismatch(feature, candidateText)
  const distance = candidate.distanceMeters
  const hasStrongNameMatch =
    (nameTokens.length >= 2 &&
      matchedTokens.length >= 2 &&
      matchedTokens.length / nameTokens.length >= 0.5) ||
    (nameTokens.length === 1 &&
      nameTokens[0].length >= 9 &&
      matchedTokens.length === 1)

  let status = 'no-name-match'
  let reason = 'No distinctive POI-name term appears in the image metadata.'

  if (addressMismatch) {
    status = 'address-mismatch'
    reason =
      'The image mentions the same street but not the POI house number.'
  } else if (hasStrongNameMatch && distance <= 50) {
    status = 'likely-match'
    reason =
      'The image metadata matches distinctive POI-name terms and is within 50 meters; manual approval is still required.'
  } else if (matchedTokens.length > 0) {
    status = 'manual-review'
    reason =
      'Some POI-name terms match, but name or distance evidence is insufficient for automatic acceptance.'
  }

  return {
    status,
    reason,
    matchedNameTokens: matchedTokens,
    distanceMeters: distance
  }
}

function toPoiResult(feature, candidates) {
  const properties = feature.properties ?? {}
  const id = String(properties.id ?? feature.id ?? '')
  const evaluatedCandidates = candidates
    .map((candidate) => ({
      ...candidate,
      match: evaluateCandidate(feature, candidate)
    }))
    .sort((first, second) => {
      const statusOrder = {
        'likely-match': 0,
        'manual-review': 1,
        'address-mismatch': 2,
        'no-name-match': 3
      }

      return (
        statusOrder[first.match.status] - statusOrder[second.match.status] ||
        first.distanceMeters - second.distanceMeters
      )
    })

  return {
    id,
    name: properties.name ?? id,
    category: properties.categoryValue ?? properties.category ?? 'other',
    osmUrl: properties.osmUrl ?? '',
    coordinates: getCoordinates(feature),
    candidates: evaluatedCandidates
  }
}

function summarize(results) {
  const summary = {
    sampledPois: results.length,
    withNearbyImages: 0,
    withoutNearbyImages: 0,
    likelyMatches: 0,
    manualReviewCandidates: 0,
    addressMismatches: 0,
    errors: 0
  }

  for (const result of results) {
    if (result.error) {
      summary.errors += 1
      continue
    }

    if (result.candidates.length > 0) {
      summary.withNearbyImages += 1
    } else {
      summary.withoutNearbyImages += 1
    }

    const statuses = new Set(
      result.candidates.map((candidate) => candidate.match.status)
    )

    if (statuses.has('likely-match')) summary.likelyMatches += 1
    if (statuses.has('manual-review')) summary.manualReviewCandidates += 1
    if (statuses.has('address-mismatch')) summary.addressMismatches += 1
  }

  return summary
}

async function runPilot(options) {
  const source = JSON.parse(await readFile(options.input, 'utf8'))

  if (
    source.type !== 'FeatureCollection' ||
    !Array.isArray(source.features)
  ) {
    throw new Error('The POI input must be a GeoJSON FeatureCollection.')
  }

  const sample = selectSample(source.features, options.limit)

  if (sample.length === 0) {
    throw new Error('No POIs without images and valid coordinates were found.')
  }

  const cache = await loadJson(options.cache, {})
  const results = []

  process.stdout.write(
    'Running Commons geosearch for ' +
      sample.length +
      ' POIs within ' +
      options.radius +
      ' meters.\n'
  )

  for (const [index, feature] of sample.entries()) {
    const id = feature.properties?.id ?? feature.id
    const name = feature.properties?.name ?? id

    process.stdout.write(
      '[' +
        (index + 1) +
        '/' +
        sample.length +
        '] ' +
        name +
        ' (' +
        id +
        ')\n'
    )

    try {
      const candidates = await getCandidates(feature, options, cache)
      results.push(toPoiResult(feature, candidates))
    } catch (error) {
      results.push({
        id: String(id),
        name,
        category:
          feature.properties?.categoryValue ??
          feature.properties?.category ??
          'other',
        coordinates: getCoordinates(feature),
        candidates: [],
        error: error.message
      })
      process.stderr.write(error.message + '\n')
    }

    await sleep(REQUEST_DELAY_MS)
  }

  const report = {
    generatedAt: new Date().toISOString(),
    source: options.input,
    search: {
      provider: 'Wikimedia Commons GeoData',
      radiusMeters: options.radius,
      sampleLimit: options.limit,
      metadataCandidatesPerPoi: MAX_METADATA_CANDIDATES,
      cacheTtlDays: CACHE_TTL_MS / (24 * 60 * 60 * 1000)
    },
    summary: summarize(results),
    results
  }

  await writeJsonAtomically(options.output, report)

  process.stdout.write(
    'Pilot summary: ' + JSON.stringify(report.summary) + '\n'
  )
  process.stdout.write('Report: ' + options.output + '\n')
  process.stdout.write(
    'This command is read-only: it does not modify pois.geojson or dungeons.geojson.\n'
  )
}

async function main() {
  const options = parseArguments(process.argv.slice(2))

  if (options.help) {
    process.stdout.write(
      'Read-only pilot for geotagged Wikimedia Commons images.\n\n' +
        'npm run pilot:poi-images:commons\n' +
        'npm run pilot:poi-images:commons -- --limit 30 --radius 100\n' +
        'npm run pilot:poi-images:commons -- --refresh\n'
    )
    return
  }

  await runPilot(options)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
