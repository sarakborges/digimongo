const GYM_THRESHOLDS = [
  { minimumPois: 20, gyms: 3 },
  { minimumPois: 6, gyms: 2 },
  { minimumPois: 2, gyms: 1 }
]

function hash32(value) {
  let hash = 2166136261

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }

  return hash >>> 0
}

function compareStrings(first, second) {
  if (first < second) return -1
  if (first > second) return 1
  return 0
}

function compareByStableHash(seed, first, second) {
  const firstHash = hash32(seed + ':' + first.id)
  const secondHash = hash32(seed + ':' + second.id)

  if (firstHash !== secondHash) {
    return firstHash - secondHash
  }

  return compareStrings(first.id, second.id)
}

function getGymCount(poiCount) {
  return (
    GYM_THRESHOLDS.find(({ minimumPois }) => poiCount >= minimumPois)?.gyms ?? 0
  )
}

export function selectGymPois(pois) {
  const representativesByPoiCell = new Map()

  for (const poi of pois) {
    const current = representativesByPoiCell.get(poi.poiCellId)
    const seed = 'poi-representative:' + poi.poiCellId

    if (!current || compareByStableHash(seed, poi, current) < 0) {
      representativesByPoiCell.set(poi.poiCellId, poi)
    }
  }

  const poisByGymCell = new Map()

  for (const poi of representativesByPoiCell.values()) {
    const cellPois = poisByGymCell.get(poi.gymCellId) ?? []
    cellPois.push(poi)
    poisByGymCell.set(poi.gymCellId, cellPois)
  }

  const gyms = []
  const cellSummaries = []

  for (const [gymCellId, cellPois] of poisByGymCell) {
    const gymCount = getGymCount(cellPois.length)
    const selectedPois = [...cellPois]
      .sort((first, second) =>
        compareByStableHash('gym-anchor:' + gymCellId, first, second)
      )
      .slice(0, gymCount)

    gyms.push(...selectedPois)
    cellSummaries.push({
      gymCellId,
      eligiblePoiCount: cellPois.length,
      gymCount
    })
  }

  gyms.sort(
    (first, second) =>
      compareStrings(first.gymCellId, second.gymCellId) ||
      compareStrings(first.id, second.id)
  )
  cellSummaries.sort((first, second) =>
    compareStrings(first.gymCellId, second.gymCellId)
  )

  return {
    gyms,
    eligiblePoiCount: representativesByPoiCell.size,
    l14CellCount: poisByGymCell.size,
    cellSummaries
  }
}
