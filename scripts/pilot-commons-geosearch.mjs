import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const COMMONS_API = 'https://commons.wikimedia.org/w/api.php'
const DEFAULT_INPUT = resolve('public/data/pois.geojson')
const DEFAULT_OUTPUT = resolve('.cache/poi-images/commons-geosearch-pilot.json')
const DEFAULT_CACHE = resolve('.cache/poi-images/commons-geosearch-cache.json')
const USER_AGENT =
  'Digimongo/0.1 (https://github.com/sarakborges/digimongo; Commons geosearch pilot)'
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000
const REQUEST_DELAY_MS = 400
const MAX_RESULTS_PER_POI = 25
const MAX_METADATA_CANDIDATES = 5
const MAX_REQUEST_ATTEMPTS = 3
const STOP_WORDS = new Set([
  'a',
  'as',
  'ao',
  'aos',
  'com',
  'da',
  'das',
  'de',
  'do',
  'dos',
  'e',
  'em',
  'na',
  'nas',
  'no',
  'nos',
  'o',
  'os',
  'para',
  'por',
  'the',
  'and',
  'of',
  'at',
  'in',
  'on',
  'to',
  'street',
  'road',
  'avenida',
  'av',
  'rua',
  'travessa',
  'alameda',
  'praca',
  'praça',
  'parque',
  'bairro',
  'cidade',
  'centro',
  'municipal',
  'municipio',
  'municipalidade',
  'porto',
  'alegre'
])
const ALIAS_TAG_KEYS = [
  'official_name',
  'alt_name',
  'short_name',
  'old_name',
  'loc_name',
  'brand',
  'operator',
  'network',
  'name:pt',
  'name:en'
]
const CATEGORY_HINTS = {
  restaurant: ['restaurant', 'restaurante', 'lanchonete', 'food'],
  cafe: ['cafe', 'coffee shop', 'cafeteria'],
  bar: ['bar', 'pub', 'brewery', 'cervejaria'],
  bank: ['bank', 'banco', 'caixa economica'],
  atm: ['atm', 'cash machine', 'caixa eletronico'],
  museum: ['museum', 'museu'],
  gallery: ['gallery', 'galeria'],
  arts_centre: ['arts centre', 'art center', 'centro cultural', 'galeria'],
  park: ['park', 'parque'],
  pitch: [
    'sports court',
    'quadra',
    'campo',
    'basketball',
    'football',
    'soccer'
  ],
  bicycle_rental: [
    'bicycle rental',
    'bike rental',
    'bike station',
    'bike share',
    'bike poa',
    'bicicletario',
    'estacao de bicicletas'
  ],
  bed: ['mattress shop', 'bed store', 'loja de colchao', 'cama e colchao'],
  school: ['school', 'escola', 'colegio'],
  university: ['university', 'universidade', 'faculdade'],
  hospital: ['hospital'],
  clinic: ['clinic', 'clinica'],
  pharmacy: ['pharmacy', 'farmacia'],
  hotel: ['hotel', 'hostel', 'pousada'],
  library: ['library', 'biblioteca'],
  city_gate: ['city gate', 'portico', 'portao', 'gateway', 'arch'],
  college: ['college', 'school', 'escola', 'instituto', 'university', 'faculdade'],
  cinema: ['cinema', 'movie theater', 'movie theatre'],
  books: ['bookstore', 'bookshop', 'livraria', 'book store'],
  clinic: ['clinic', 'clinica', 'hospital', 'medical center'],
  place_of_worship: [
    'church',
    'igreja',
    'temple',
    'templo',
    'cathedral',
    'catedral'
  ]
}

function parseArguments(argumentsList) {
  const options = {
    input: DEFAULT_INPUT,
    output: DEFAULT_OUTPUT,
    cache: DEFAULT_CACHE,
    limit: 20,
    offset: 0,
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
    const accepted = ['input', 'output', 'cache', 'limit', 'offset', 'radius']

    if (!argument.startsWith('--') || !accepted.includes(name)) {
      throw new Error('Unknown argument: ' + argument)
    }

    const value = inlineValue ?? argumentsList[++index]

    if (!value) {
      throw new Error(argument + ' requires a value.')
    }

    if (['input', 'output', 'cache'].includes(name)) {
      options[name] = resolve(value)
    } else {
      const number = Number(value)

      if (
        !Number.isInteger(number) ||
        number < (name === 'offset' ? 0 : 1)
      ) {
        throw new Error(
          '--' +
            name +
            ' must be ' +
            (name === 'offset' ? 'a non-negative' : 'a positive') +
            ' integer.'
        )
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
    feature.properties?.originalCoordinates ?? feature.geometry?.coordinates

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

function selectSample(features, limit, sampleOffset = 0) {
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

  while (selected.length < sampleOffset + limit) {
    let added = false

    for (const bucket of orderedBuckets) {
      if (bucket[offset]) {
        selected.push(bucket[offset])
        added = true

        if (selected.length === sampleOffset + limit) {
          break
        }
      }
    }

    if (!added) {
      break
    }

    offset += 1
  }

  return selected.slice(sampleOffset, sampleOffset + limit)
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
            token.length >= 3 && !STOP_WORDS.has(token) && !/^\d+$/.test(token)
        ) ?? []
    )
  ]
}

function getPoiAliases(properties) {
  const tags = properties.tags ?? {}
  const aliases = [
    { value: properties.name, source: 'name' },
    ...ALIAS_TAG_KEYS.map((key) => ({
      value: tags[key],
      source: key
    }))
  ]
  const unique = new Map()

  for (const alias of aliases) {
    if (typeof alias.value !== 'string') {
      continue
    }

    for (const value of alias.value.split(/[;|]/)) {
      const normalized = normalizeText(value).replace(/\s+/g, ' ').trim()

      if (normalized.length < 3 || getTokens(normalized).length === 0) {
        continue
      }

      if (!unique.has(normalized)) {
        unique.set(normalized, {
          value: value.trim(),
          normalized,
          source: alias.source,
          tokens: getTokens(normalized)
        })
      }
    }
  }

  return [...unique.values()]
}

function getNameEvidence(properties, candidateText) {
  const normalizedCandidate = normalizeText(candidateText).replace(/\s+/g, ' ')
  const candidateTokens = new Set(getTokens(candidateText))
  const aliases = getPoiAliases(properties)
  const matches = aliases.map((alias) => {
    const matchedTokens = alias.tokens.filter((token) =>
      candidateTokens.has(token)
    )
    const coverage = matchedTokens.length / alias.tokens.length
    const exactPhrase =
      alias.tokens.length > 1 && normalizedCandidate.includes(alias.normalized)
    const distinctiveSingle =
      alias.tokens.length === 1 &&
      alias.tokens[0].length >= 8 &&
      matchedTokens.length === 1

    return {
      alias: alias.value,
      source: alias.source,
      matchedTokens,
      coverage,
      exactPhrase,
      distinctiveSingle,
      strong:
        exactPhrase ||
        (alias.tokens.length >= 2 &&
          matchedTokens.length >= 2 &&
          coverage >= 0.67)
    }
  })

  matches.sort(
    (first, second) =>
      Number(second.exactPhrase) - Number(first.exactPhrase) ||
      Number(second.strong) - Number(first.strong) ||
      second.coverage - first.coverage ||
      second.matchedTokens.length - first.matchedTokens.length
  )

  const best = matches[0] ?? {
    alias: '',
    source: '',
    matchedTokens: [],
    coverage: 0,
    exactPhrase: false,
    distinctiveSingle: false,
    strong: false
  }

  return {
    matchedAlias: best.alias,
    aliasSource: best.source,
    matchedTokens: best.matchedTokens,
    coverage: best.coverage,
    exactPhrase: best.exactPhrase,
    strong: best.strong,
    partial: matches.some((match) => match.matchedTokens.length > 0),
    candidates: matches.filter((match) => match.matchedTokens.length > 0)
  }
}

function getAddressEvidence(properties, candidateText) {
  const tags = properties.tags ?? {}
  const street = String(tags['addr:street'] ?? '')
  const streetTokens = getTokens(street)
  const candidateTokens = new Set(getTokens(candidateText))
  const matchedStreetTokens = streetTokens.filter((token) =>
    candidateTokens.has(token)
  )
  const streetCoverage =
    streetTokens.length > 0
      ? matchedStreetTokens.length / streetTokens.length
      : 0
  const hasStreetMatch = streetTokens.length > 0 && streetCoverage >= 0.75
  const houseNumber = normalizeText(tags['addr:housenumber']).replace(
    /\s+/g,
    ''
  )
  const normalizedCandidate = normalizeText(candidateText)
  const normalizedStreet = normalizeText(street).replace(/\s+/g, ' ')
  const streetIndex = normalizedStreet
    ? normalizedCandidate.indexOf(normalizedStreet)
    : -1
  let localHouseNumber = ''

  if (streetIndex >= 0) {
    const beforeStreet = normalizedCandidate.slice(
      Math.max(0, streetIndex - 16),
      streetIndex
    )
    const afterStreet = normalizedCandidate.slice(
      streetIndex + normalizedStreet.length,
      streetIndex + normalizedStreet.length + 24
    )
    const numberBefore = beforeStreet.match(
      /(?:^|[,#]\s*|\s)(\d+[a-z]?)\s*[, ]*$/i
    )?.[1]
    const numberAfter = afterStreet.match(
      /^\s*[,#]\s*(\d+[a-z]?)(?=\b|[,; )])/i
    )?.[1]

    localHouseNumber = normalizeText(numberAfter ?? numberBefore ?? '')
  }

  const hasHouseNumber = Boolean(
    houseNumber && localHouseNumber === houseNumber
  )
  const hasDifferentHouseNumber = Boolean(
    hasStreetMatch &&
      houseNumber &&
      localHouseNumber &&
      localHouseNumber !== houseNumber
  )
  const postcode = String(tags['addr:postcode'] ?? '').replace(/\D/g, '')
  const candidateDigits = normalizedCandidate.replace(/\D/g, '')
  const hasPostcode = Boolean(
    postcode && postcode.length >= 5 && candidateDigits.includes(postcode)
  )

  return {
    street,
    houseNumber: String(tags['addr:housenumber'] ?? ''),
    streetCoverage,
    matchedStreetTokens,
    candidateHouseNumber: localHouseNumber || undefined,
    hasStreetMatch,
    hasHouseNumber,
    hasPostcode,
    hasExactAddress: hasStreetMatch && hasHouseNumber,
    hasDifferentHouseNumber
  }
}

function getCategoryEvidence(properties, candidateText) {
  const category = String(properties.categoryValue ?? '')
  const hints = CATEGORY_HINTS[category] ?? [category.replaceAll('_', ' ')]
  const normalizedCandidate = normalizeText(candidateText)
  const matchedHints = hints.filter((hint) =>
    normalizedCandidate.includes(normalizeText(hint))
  )

  return {
    category,
    matchedHints,
    matches: matchedHints.length > 0
  }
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
    prop: 'imageinfo|categories',
    titles: selected.map((item) => item.title).join('|'),
    iiprop: 'url|extmetadata',
    iiurlwidth: 640,
    cllimit: 20,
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
        getMetadataValue(metadata, 'LicenseUrl'),
      categories: (page.categories ?? []).map((category) =>
        String(category.title ?? '').replace(/^Category:/i, '')
      )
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

function evaluateCandidate(feature, candidate) {
  const properties = feature.properties ?? {}
  const candidateText = [
    candidate.title,
    candidate.description,
    candidate.objectName,
    ...(candidate.categories ?? [])
  ].join(' ')
  const nameEvidence = getNameEvidence(properties, candidateText)
  const addressEvidence = getAddressEvidence(properties, candidateText)
  const categoryEvidence = getCategoryEvidence(properties, candidateText)
  const distance = candidate.distanceMeters
  const addressMismatch = addressEvidence.hasDifferentHouseNumber
  const exactNameAtCloseRange = nameEvidence.exactPhrase && distance <= 100
  const strongNameAtCloseRange = nameEvidence.strong && distance <= 50
  const distinctiveSingleWithCategory =
    nameEvidence.distinctiveSingle &&
    categoryEvidence.matches &&
    distance <= 25
  const exactAddressAtCloseRange =
    addressEvidence.hasExactAddress && distance <= 35
  const exactAddressWithCategory =
    addressEvidence.hasExactAddress &&
    categoryEvidence.matches &&
    distance <= 60

  let status = 'no-name-match'
  let reason =
    'The image is nearby but its metadata does not identify this POI.'
  let confidenceScore = 0

  if (nameEvidence.exactPhrase) confidenceScore += 50
  else if (nameEvidence.strong) confidenceScore += 38
  else if (nameEvidence.partial) confidenceScore += 18

  if (addressEvidence.hasExactAddress) confidenceScore += 35
  else if (addressEvidence.hasStreetMatch) confidenceScore += 12

  if (addressEvidence.hasPostcode) confidenceScore += 8
  if (categoryEvidence.matches) confidenceScore += 7
  if (distance <= 25) confidenceScore += 10
  else if (distance <= 50) confidenceScore += 7
  else if (distance <= 100) confidenceScore += 3

  confidenceScore = Math.min(confidenceScore, 100)

  if (addressMismatch) {
    status = 'address-mismatch'
    reason =
      'The image identifies the same street but an explicit different house number.'
  } else if (
    exactNameAtCloseRange ||
    strongNameAtCloseRange ||
    distinctiveSingleWithCategory ||
    exactAddressWithCategory ||
    exactAddressAtCloseRange
  ) {
    status = 'likely-match'
    reason =
      exactNameAtCloseRange || strongNameAtCloseRange
        ? 'Distinctive multi-word POI name or alias matches the image metadata within the accepted distance.'
        : 'Street and house number match the POI address; category and/or distance provide additional support.'
  } else if (
    nameEvidence.partial ||
    (addressEvidence.hasStreetMatch && !addressMismatch) ||
    (addressEvidence.hasExactAddress && distance <= 100)
  ) {
    status = 'manual-review'
    reason =
      'The image has partial name or address evidence, but not enough independent evidence for a likely match.'
  }

  return {
    status,
    reason,
    confidenceScore,
    matchedNameTokens: nameEvidence.matchedTokens,
    matchedAlias: nameEvidence.matchedAlias || undefined,
    aliasSource: nameEvidence.aliasSource || undefined,
    addressEvidence,
    categoryEvidence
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
    noNameMatchOnly: 0,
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
    if (statuses.size === 1 && statuses.has('no-name-match')) {
      summary.noNameMatchOnly += 1
    }
  }

  return summary
}

async function runPilot(options) {
  const source = JSON.parse(await readFile(options.input, 'utf8'))

  if (source.type !== 'FeatureCollection' || !Array.isArray(source.features)) {
    throw new Error('The POI input must be a GeoJSON FeatureCollection.')
  }

  const sample = selectSample(source.features, options.limit, options.offset)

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
      '[' + (index + 1) + '/' + sample.length + '] ' + name + ' (' + id + ')\n'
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
      sampleOffset: options.offset,
      metadataCandidatesPerPoi: MAX_METADATA_CANDIDATES,
      matchingVersion: 2,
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
        'npm run pilot:poi-images:commons -- --limit 20 --offset 20\n' +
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
