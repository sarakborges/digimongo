export const DUNGEON_COVERAGE_RADIUS_METERS = 200

const EARTH_RADIUS_METERS = 6371008.8
const GRID_CELL_SIZE_METERS = 100
const GRID_SEARCH_RANGE = 3
const RADIANS = Math.PI / 180

function hash32(value) {
  let hash = 2166136261

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }

  return hash >>> 0
}

function getDistanceInMeters(first, second) {
  const latitudeDelta = (second.latitude - first.latitude) * RADIANS
  const longitudeDelta = (second.longitude - first.longitude) * RADIANS
  const firstLatitude = first.latitude * RADIANS
  const secondLatitude = second.latitude * RADIANS
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(firstLatitude) *
      Math.cos(secondLatitude) *
      Math.sin(longitudeDelta / 2) ** 2

  return (
    2 *
    EARTH_RADIUS_METERS *
    Math.asin(Math.min(1, Math.sqrt(haversine)))
  )
}

function getBucketKey(x, y) {
  return (
    Math.floor(x / GRID_CELL_SIZE_METERS) +
    ':' +
    Math.floor(y / GRID_CELL_SIZE_METERS)
  )
}

function comparePoiIds(first, second) {
  if (first < second) return -1
  if (first > second) return 1
  return 0
}

function getCandidateCoverage(pois) {
  const count = pois.length
  const centerLatitude =
    pois.reduce((total, poi) => total + poi.latitude, 0) / count
  const longitudeScale = Math.cos(centerLatitude * RADIANS)
  const projected = pois.map((poi) => ({
    x: EARTH_RADIUS_METERS * poi.longitude * RADIANS * longitudeScale,
    y: EARTH_RADIUS_METERS * poi.latitude * RADIANS
  }))
  const buckets = new Map()

  projected.forEach((point, index) => {
    const key = getBucketKey(point.x, point.y)
    const bucket = buckets.get(key) ?? []
    bucket.push(index)
    buckets.set(key, bucket)
  })

  const coverageByCandidate = Array.from({ length: count }, () => [])
  const candidatesByPoi = Array.from({ length: count }, () => [])

  projected.forEach((point, candidateIndex) => {
    const bucketX = Math.floor(point.x / GRID_CELL_SIZE_METERS)
    const bucketY = Math.floor(point.y / GRID_CELL_SIZE_METERS)

    for (
      let offsetX = -GRID_SEARCH_RANGE;
      offsetX <= GRID_SEARCH_RANGE;
      offsetX += 1
    ) {
      for (
        let offsetY = -GRID_SEARCH_RANGE;
        offsetY <= GRID_SEARCH_RANGE;
        offsetY += 1
      ) {
        const nearby =
          buckets.get(
            (bucketX + offsetX) + ':' + (bucketY + offsetY)
          ) ?? []

        for (const poiIndex of nearby) {
          const nearbyPoint = projected[poiIndex]
          const deltaX = nearbyPoint.x - point.x
          const deltaY = nearbyPoint.y - point.y

          if (
            deltaX * deltaX + deltaY * deltaY >
            (DUNGEON_COVERAGE_RADIUS_METERS + 1) ** 2
          ) {
            continue
          }

          const distanceMeters = getDistanceInMeters(
            pois[candidateIndex],
            pois[poiIndex]
          )

          if (distanceMeters > DUNGEON_COVERAGE_RADIUS_METERS) {
            continue
          }

          coverageByCandidate[candidateIndex].push({
            poiIndex,
            distanceMeters
          })
          candidatesByPoi[poiIndex].push(candidateIndex)
        }
      }
    }
  })

  return { coverageByCandidate, candidatesByPoi }
}

export function selectDungeonPois(pois, existingDungeons = []) {
  if (pois.length === 0) {
    return {
      dungeons: [],
      coveredPoiCount: 0,
      uncoveredPoiCount: 0,
      maxAssignedDistanceMeters: 0,
      existingAnchorCount: 0
    }
  }

  const { coverageByCandidate, candidatesByPoi } =
    getCandidateCoverage(pois)
  const remainingCoverageCounts = coverageByCandidate.map(
    (coverage) => coverage.length
  )
  const uncovered = new Uint8Array(pois.length)
  uncovered.fill(1)
  const selected = new Uint8Array(pois.length)
  const existingIds = new Set(
    existingDungeons.map((feature) =>
      String(feature.properties?.poiId ?? '')
    )
  )
  const hashes = pois.map((poi) => hash32('dungeon-200m:' + poi.id))
  let uncoveredCount = pois.length
  let maxAssignedDistanceMeters = 0
  let existingAnchorCount = 0
  const dungeons = []

  while (uncoveredCount > 0) {
    let bestIndex = -1
    let bestCount = -1
    let bestIsExisting = false
    let bestHash = Number.POSITIVE_INFINITY

    for (let index = 0; index < pois.length; index += 1) {
      if (selected[index]) continue
      const score = remainingCoverageCounts[index]
      if (score === 0) continue

      const isExisting = existingIds.has(pois[index].id)
      const betterScore = score > bestCount
      const betterTie =
        score === bestCount &&
        ((isExisting && !bestIsExisting) ||
          (isExisting === bestIsExisting &&
            (hashes[index] < bestHash ||
              (hashes[index] === bestHash &&
                (bestIndex < 0 ||
                  comparePoiIds(pois[index].id, pois[bestIndex].id) < 0)))))

      if (betterScore || betterTie) {
        bestIndex = index
        bestCount = score
        bestIsExisting = isExisting
        bestHash = hashes[index]
      }
    }

    if (bestIndex < 0) {
      throw new Error(
        'Dungeon coverage failed: an Access Point has no eligible anchor.'
      )
    }

    selected[bestIndex] = 1
    if (bestIsExisting) existingAnchorCount += 1
    dungeons.push(pois[bestIndex])

    for (const { poiIndex, distanceMeters } of coverageByCandidate[bestIndex]) {
      if (!uncovered[poiIndex]) continue
      uncovered[poiIndex] = 0
      uncoveredCount -= 1
      maxAssignedDistanceMeters = Math.max(
        maxAssignedDistanceMeters,
        distanceMeters
      )

      for (const candidateIndex of candidatesByPoi[poiIndex]) {
        remainingCoverageCounts[candidateIndex] -= 1
      }
    }
  }

  dungeons.sort((first, second) => comparePoiIds(first.id, second.id))

  return {
    dungeons,
    coveredPoiCount: pois.length - uncoveredCount,
    uncoveredPoiCount: uncoveredCount,
    maxAssignedDistanceMeters,
    existingAnchorCount
  }
}
