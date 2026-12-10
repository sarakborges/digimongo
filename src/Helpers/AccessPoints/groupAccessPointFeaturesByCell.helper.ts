import { getAccessPointFeatureCellId } from './getAccessPointFeatureCellId.helper'

import type { AccessPointFeature } from '../../Types/AccessPointFeature.type'

export function groupAccessPointFeaturesByCell(
  features: AccessPointFeature[],
  cellIds: string[]
) {
  const groups = new Map(
    cellIds.map((cellId) => [cellId, [] as AccessPointFeature[]])
  )

  features.forEach((feature) => {
    const cellId = getAccessPointFeatureCellId(feature)
    const cellFeatures = cellId ? groups.get(cellId) : null

    cellFeatures?.push(feature)
  })

  return [...groups].map(([cellId, cellFeatures]) => ({
    cellId,
    features: cellFeatures
  }))
}
