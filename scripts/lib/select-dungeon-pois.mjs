const DUNGEON_THRESHOLDS = [
  { minimumPois: 20, dungeons: 3 },
  { minimumPois: 6, dungeons: 2 },
  { minimumPois: 2, dungeons: 1 }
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

function getDungeonCount(poiCount) {
  return (
    DUNGEON_THRESHOLDS.find(
      ({ minimumPois }) => poiCount >= minimumPois
    )?.dungeons ?? 0
  )
}

export function selectDungeonPois(pois) {
  const representativesByPoiCell = new Map()

  for (const poi of pois) {
    const current = representativesByPoiCell.get(poi.poiCellId)
    const seed = 'poi-representative:' + poi.poiCellId

    if (!current || compareByStableHash(seed, poi, current) < 0) {
      representativesByPoiCell.set(poi.poiCellId, poi)
    }
  }

  const poisByDungeonCell = new Map()

  for (const poi of representativesByPoiCell.values()) {
    const cellPois = poisByDungeonCell.get(poi.dungeonCellId) ?? []
    cellPois.push(poi)
    poisByDungeonCell.set(poi.dungeonCellId, cellPois)
  }

  const dungeons = []
  const cellSummaries = []

  for (const [dungeonCellId, cellPois] of poisByDungeonCell) {
    const dungeonCount = getDungeonCount(cellPois.length)
    const dungeonAnchorSeed = 'dungeon-anchor:' + dungeonCellId
    const selectedPois = [...cellPois]
      .sort((first, second) =>
        compareByStableHash(dungeonAnchorSeed, first, second)
      )
      .slice(0, dungeonCount)

    dungeons.push(...selectedPois)
    cellSummaries.push({
      dungeonCellId,
      eligiblePoiCount: cellPois.length,
      dungeonCount
    })
  }

  dungeons.sort(
    (first, second) =>
      compareStrings(first.dungeonCellId, second.dungeonCellId) ||
      compareStrings(first.id, second.id)
  )
  cellSummaries.sort((first, second) =>
    compareStrings(first.dungeonCellId, second.dungeonCellId)
  )

  return {
    dungeons,
    eligiblePoiCount: representativesByPoiCell.size,
    l14CellCount: poisByDungeonCell.size,
    cellSummaries
  }
}
